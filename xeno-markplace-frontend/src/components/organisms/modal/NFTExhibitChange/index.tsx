import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useEffect, useState } from "react";
import { useTranslation } from "next-export-i18n";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAppDispatch, useAppSelector } from "../../../../hook";
import { putSellNFT } from "../../../../redux/slices/marketSlice";
import { setModalState, setPageLoading, setStopBackScroll } from "../../../../redux/slices/commonSlice";
import { getUserNft } from "../../../../redux/slices/nftSlice";
import {
  formatAmount,
  formatPointAmount,
  handleNumberOnlyInput, roundUpNumbers
} from "../../../../constants/utils";
import { AxiosError } from "axios";
import { selectLanguage } from "@redux/slices/authSlice";
import { selectExchangeRateUSDJPY } from "@redux/slices/initialSlice";
import BigNumber from "bignumber.js";

export interface Props {
  initShow: boolean;
  onClose: () => void;
  item: {
    nftId: number
    serialId: string
    sellingPrice?: number
    imageUri: string
  }
  rate: number;
}

export interface ISellForm {
  amount: number;
}

export default function NFTExhibitChange({ initShow, onClose, item, rate }: Props) {
  const [show, setShow] = useState(initShow);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);
  const exchangeRateUSDJPY = useAppSelector(selectExchangeRateUSDJPY);

  useEffect(() => {
    setShow(initShow);
  }, [initShow]);

  function afterOpenModal() {
    let p = document.getElementById('nft_exhibit_change__p');
    if (p) {
      p.style.lineHeight = '24px';
      p.style.textAlign = 'center'
    }

    reset({
      amount: 0
    });
    dispatch(setStopBackScroll(true)); 
  }

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false)); 
  }

  const schema = yup.object().shape({
    amount: yup
      .number()
      .typeError(t('exhibitChange.amountNumber'))
      .min(0.01, t('exhibitChange.amountMin'))
  });

  const {
    watch,
    handleSubmit,
    register,
    getValues,
    setError,
    clearErrors,
    reset,
    formState: { errors }
  } = useForm<ISellForm>({
    mode: "onChange",
    shouldFocusError: true,
    reValidateMode: "onChange",
    resolver: yupResolver(schema)
  }
  );

  const sellingPrice = watch("amount") || 0;

  const feeAmount = () => roundUpNumbers(1, 0.01, BigNumber(rate).multipliedBy(sellingPrice).div(100).toNumber(), BigNumber);

  const sellerReceiveAmount = () => sellingPrice - feeAmount()

  const onSubmit = async () => {
    const data = getValues();
    dispatch(putSellNFT({
      nftId: item.nftId,
      sellingPrice: data.amount,
      error: (err: any) => {
        if (err instanceof AxiosError) {
          err.response?.data.errors.map((msg: { error_code: string }) => {
            if (msg.error_code === "C0505") {
              setError('amount', { type: 'custom', message: t(`errors.${msg.error_code}`) });
            } else {
              closeModal()
              dispatch(setModalState({
                type: "error",
                show: true,
                message: t(`errors.${msg.error_code}`) || err.message
              }));
            }
          });
        } else {
          dispatch(setModalState({
            type: "error",
            show: true,
            message: err.message
          }));
        }
      },
      success: (data: any) => {
        closeModal()
        dispatch(getUserNft({ nftId: item.nftId.toString() }));
        dispatch(setModalState({
          type: "success",
          show: true,
          message: t('exhibitChange.success')
        }));
      },
      beforeCall: () => {
        dispatch(setPageLoading(true));
      },
      endCall: () => {
        dispatch(setPageLoading(false));
      }
    }))
  };

  return <Modal
    className="container-center-horizontal nft_modal status-open"
    bodyOpenClassName="nft-modal"
    isOpen={show}
    onAfterClose={onClose}
    onAfterOpen={afterOpenModal }
    onRequestClose={closeModal }
    style={modalStyles}
    id="modal"
  >
    <div className="dialog nft_modal_content_wrap">
      <div className="dialog-header">
        <div className="dialog-title mb16">{t('exhibitChange.title')}</div>
      </div>
      <div className="dialog-content">
        <div className="dialog-section center">
          <div className="dialog-row nft_modal_content">
            <div className="image_side left_image_side">
              <p>ID: {item.serialId}</p>
              <div className="image_wrap max200">
                <img className="max200" src={item.imageUri} />
              </div>
            </div>
            <div className="dialog-col full txt16 text_side">
              <div className="dialog-section left">
                <h3 className="">{t('exhibitChange.amount')}</h3>
                <div className="dialog-row left point_txt">
                  <img className="dialog-input-icon" src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy" />
                  <input type="number" className="dialog-input" placeholder="000,000.00"
                    onKeyDown={handleNumberOnlyInput}
                    {...register("amount")}
                  />
                </div>
                {errors.amount && <p className="notice">{errors.amount.message}</p>}
                <p className={`addp-buy-text point_txt center ${language}`}>
                  {language === "en" && <><img className="point_icon"
                    src="/img/frame-icon/icon_marketmoney.png"
                    alt="" loading="lazy" /> 1 equals 1 USD</>}
                  {language === "ja" && <> <img className="point_icon"
                    src="/img/frame-icon/icon_marketmoney.png"
                    alt="" loading="lazy" />1は1USD（約{Number.parseInt(`${exchangeRateUSDJPY?.data?.rate || 0}`)}円）です。</>}
                </p>
              </div>
              <div className="dialog-section left">
                <h3 className="text">{t('exhibitChange.text1')}{formatAmount(rate)}%</h3>
              </div>
              <div className="dialog-section left">
                <h3 className="text">{t('exhibitChange.text2')}{formatPointAmount(sellerReceiveAmount())} USDT</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="notice_text">
        <p id="nft_exhibit_change__p" className="notice">{t('exhibitChange.text3')}</p>
      </div>
      <div className="dialog-footer">
        <div className="dialog-row center nft_modal_flex_gap_25">
          <button className="btn negative" onClick={closeModal}>{t('exhibitChange.cancel')}</button>
          <button className="btn" onClick={handleSubmit(onSubmit)}>{t('exhibitChange.ok')}</button>
        </div>
      </div>
    </div>
  </Modal>;
}
