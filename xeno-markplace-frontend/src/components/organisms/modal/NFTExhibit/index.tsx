import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useEffect, useState } from "react";
import { useTranslation } from "next-export-i18n";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { postSellNFT } from "@redux/slices/marketSlice";
import { setModalState, setPageLoading, setStopBackScroll } from "@redux/slices/commonSlice";
import { getUserNft } from "@redux/slices/nftSlice";
import {
  formatAmount,
  formatPointAmount,
  handleNumberOnlyInput,
  roundUpNumbers
} from "../../../../constants/utils";
import { AxiosError } from "axios";
import useConnectWallet from "@hook/useConnectWallet";
import Loading from "@components/organisms/common/Loading";
import { selectLanguage } from "@redux/slices/authSlice";
import { getExchangeRateUSDJPY, selectExchangeRateUSDJPY } from "@redux/slices/initialSlice";
import BigNumber from "bignumber.js";

export interface Props {
  initShow: boolean;
  onClose: () => void;
  item: {
    nftId: number
    serialId: string
    sellingPrice?: number
    imageUri: string
  };
  rate: number;
}

export interface ISellForm {
  amount: number;
}

export default function NFTExhibit({ initShow, onClose, item, rate }: Props) {
  const { validateOwnerWalletAddress } = useConnectWallet();
  const [isLoading, setLoading] = useState(true);
  const [show, setShow] = useState(initShow);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);
  const exchangeRateUSDJPY = useAppSelector(selectExchangeRateUSDJPY);

  useEffect(() => {
    setShow(initShow);
    dispatch(getExchangeRateUSDJPY)
  }, [initShow]);

  useEffect(() => {
    let p = document.getElementById("nft_exhibit__p");
    if (p) {
      p.style.lineHeight = "24px";
      p.style.textAlign = "center";
    }
  }, [isLoading]);

  async function afterOpenModal() {
    setLoading(true);
    await validateOwnerWalletAddress("NFT_SELL", closeModal);
    reset({
      amount: 0
    });
    dispatch(setStopBackScroll(true));
    setLoading(false);
  }

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
  }

  const schema = yup.object().shape({
    amount: yup
      .number()
      .typeError(t("exhibit.amountNumber"))
      .min(0.01, t("exhibit.amountMin"))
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
    dispatch(postSellNFT({
      nftId: item.nftId,
      sellingPrice: data.amount,
      error: (err: any) => {
        if (err instanceof AxiosError) {
          err.response?.data.errors.map((msg: { error_code: string }) => {
            if (msg.error_code === "C0505") {
              setError("amount", { type: "custom", message: t(`errors.${msg.error_code}`) });
            } else {
              closeModal();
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
        dispatch(getUserNft({ nftId: item.nftId.toString() }));
        dispatch(setModalState({
          type: "success",
          show: true,
          message: t("exhibit.success")
        }));
      },
      beforeCall: () => {
        setLoading(true);
      },
      endCall: () => {
        setLoading(false);
      }
    }));
  };

  return <Modal
    className="container-center-horizontal nft_modal status-open"
    bodyOpenClassName="nft-modal"
    isOpen={show}
    onAfterClose={onClose}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    style={modalStyles}
    id="modal"
  >
    {isLoading && <Loading />}
    {!isLoading && (
      <div className="dialog nft_modal_content_wrap">
        <div className="dialog-header">
          <div className="dialog-title mb16">{t("exhibit.title")}</div>
        </div>
        <div className="dialog-content">
          <div className="dialog-section center">
            <div className="dialog-row nft_modal_content">
              <div className="image_side left_image_side">
                <p>ID:{item.serialId}</p>
                <div className="image_wrap max200">
                  <img className="item-img" src={item.imageUri} />
                </div>
              </div>
              <div className="dialog-col full txt16 text_side">
                <div className="dialog-section left">
                  <h3 className={language === "en" ? "mb-10" : ""}>{t("exhibit.amount")}</h3>
                  <div className="dialog-row left point_txt">
                    <img className="dialog-input-icon" src="/img/frame-icon/icon_marketmoney.png" alt=""
                         loading="lazy" />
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
                  <p className={language}>{t("exhibit.note")}</p>
                </div>
                <div className="dialog-section left">
                  <h3 className="text">{t("exhibit.text1")}{formatAmount(rate)} %</h3>
                </div>
                <div className="dialog-section left">
                  <h3
                    className="text">{t("exhibit.text2")}{formatPointAmount(sellerReceiveAmount())} USDT</h3>
                    <p className="color_red">{t("exhibit.alert")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="notice_text">
          <p className="notice" id="nft_exhibit__p">{t("exhibit.text3")}</p>
        </div>
        <div className="dialog-footer">
          <div className="dialog-row center nft_modal_flex_gap_25">
            <button className="btn negative btn-ripple" onClick={closeModal}>{t("exhibit.cancel")}</button>
            <button className="btn btn-ripple" onClick={handleSubmit(onSubmit)}>{t("exhibit.ok")}</button>
          </div>
        </div>
      </div>)}
  </Modal>;
}
