import Modal from "react-modal";
import {modalStyles} from "@constants/modal";
import {useEffect, useState} from "react";
import {useTranslation} from "next-export-i18n";
import {deleteSellNFT} from "../../../../redux/slices/marketSlice";
import {setModalState, setPageLoading, setStopBackScroll} from "../../../../redux/slices/commonSlice";
import {useAppDispatch} from "../../../../hook";
import {getUserNft} from "../../../../redux/slices/nftSlice";
import {calculateCommissionFee, formatPointAmount} from "../../../../constants/utils";
import {AxiosError} from "axios";

export interface Props {
  initShow: boolean;
  onClose: () => void;
  item: {
    nftId: number
    serialId: string
    sellingPrice: number
    imageUri: string
  }
  rate: number;
}

export default function NFTExhibitCancel({ initShow, onClose, item, rate }: Props) {
  const dispatch = useAppDispatch();
  const {t} = useTranslation()

  const commissionFee = calculateCommissionFee(rate, item.sellingPrice);

  const [show, setShow] = useState(initShow);
  useEffect(() => {
    setShow(initShow);
  }, [initShow]);

  function afterOpenModal() {
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
  }

  const onSubmit = async () => {
    dispatch(deleteSellNFT({
      nftId: item.nftId,
      error: (err: any) => {
        closeModal()
        if (err instanceof AxiosError) {
          err.response?.data.errors.map((msg: { error_code: string }) => {
            dispatch(setModalState({
              type: "error",
              show: true,
              message: t(`errors.${msg.error_code}`)
            }));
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
          message: t('exhibitCancel.success')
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
    className="container-center-horizontal status-open"
    bodyOpenClassName="add-point-confirm"
    isOpen={show}
    onAfterClose={onClose}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    style={modalStyles}
    id="modal"
  >
    <div className="modal modal-center">
      <div className="dialog m">
        <div className="dialog-header">
          <div className="dialog-title">{t('exhibitCancel.title')}</div>
        </div>
        <div className="dialog-content">
          <div className="dialog-section">
            <div className="addP-cnt-center">
              <div className="addP-flex-center">
                <p className="addp-buy-text">ID:{item.serialId}</p>
              </div>
              <div className="buy-card-box">
                <img className="buy-card-img" src={item.imageUri}/>
              </div>
              <div className="addP-flex-center">
                <p className="addp-buy-text">{t('exhibitCancel.text1')}</p>
                <p className="addp-buy-text point_txt"><img className="point_icon"
                        src="/img/frame-icon/icon_marketmoney.png" alt="" loading="lazy" />{formatPointAmount(item.sellingPrice)}
                </p>
              </div>
            </div>
          </div>
          <div className="dialog-footer">
            <div className="dialog-row center">
              <button className="btn negative" onClick={closeModal}>{t('exhibitCancel.cancel')}</button>
              <button className="btn" onClick={onSubmit}>{t('exhibitCancel.ok')}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>;
}
