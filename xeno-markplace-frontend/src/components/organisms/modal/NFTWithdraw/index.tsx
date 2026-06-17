import Modal from "react-modal";
import {modalStyles} from "@constants/modal";
import {useEffect, useState} from "react";
import {useTranslation} from "next-export-i18n";
import {useAppDispatch, useAppSelector} from "../../../../hook";
import {setModalState, setStopBackScroll} from "../../../../redux/slices/commonSlice";
import {postWithdrawNFT} from "../../../../redux/slices/userNftSlice";
import {AxiosError} from "axios";
import useConnectWallet from "@hook/useConnectWallet";
import Loading from "@components/organisms/common/Loading";
import {useRouter} from "next/router";
import {selectMySettings} from "@redux/slices/initialSlice";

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

export interface IWithdrawForm {
  nftId: number;
}

export default function NFTWithdraw({ initShow, onClose, item, rate }: Props) {
  const {validateOwnerWalletAddress} = useConnectWallet()
  const mySettings = useAppSelector(selectMySettings);
  const [isLoading, setLoading] = useState(true)
  const [show, setShow] = useState(initShow);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {t} = useTranslation();
  const [commissionFee, setCommissionFee] = useState<number>(0);
  useEffect(() => {
    setShow(initShow);
  }, [initShow]);

  async function afterOpenModal() {
    const dataToken = mySettings.data && mySettings.data.nftWithdrawFees && mySettings.data.nftWithdrawFees.find(value => value.tokenId === 1)
    const tokenWithdrawFee = dataToken?.value || 0
    setLoading(true)
    await validateOwnerWalletAddress("NFT_WITHDRAW", closeModal)
    setCommissionFee(tokenWithdrawFee)
    setLoading(false)
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    dispatch(setStopBackScroll(false));
    setShow(false);
  }


  const onWithdrawNFT = async () => {
    dispatch(postWithdrawNFT({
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
        dispatch(setModalState({
          type: "success",
          show: true,
          message: t('withdrawNFT.success')
        }));
      },
      beforeCall: () => {
        setLoading(true)
      },
      endCall: () => {
        setLoading(false)
        // router.push("/profile/dashboard")
    }
    }))
  };

  const fee = () => {
    setCommissionFee(Number(rate));
  }

  return <Modal
      className="container-center-horizontal status-open"
      isOpen={show}
      onAfterClose={onClose}
      onAfterOpen={afterOpenModal}
      onRequestClose={closeModal}
      style={modalStyles}
      id="modal"
    >
    {isLoading && <Loading/> }
    {!isLoading && (
      <div className="modal modal-center add-point-confirm">
        <div className="dialog m">
          <div className="dialog-content">
            <div className="dialog-section">
              <div className="addP-cnt-center">
                <div className="addP-flex-center">
                  <p className="addp-buy-text">ID: {item.serialId}</p>
                </div>
                <div className="buy-card-box">
                  <img className="buy-card-img" src={item.imageUri}/>
                </div>
                <div className="addP-flex-center">
                  <p className="addp-buy-text">{t("withdrawNFT.fee")}</p>
                  <p className="addp-buy-text point_txt">
                    <img className="point_icon" src="/img/point/gxep.png" alt="" loading="lazy"/>
                      {commissionFee}
                  </p>
                </div>

              </div>
              <div className="addP-cnt-center">
                  <p className="addP-text-center f13">
                    {t("withdrawNFT.text1")}<br />
                    {t("withdrawNFT.text2")}<br />
                    {t("withdrawNFT.text3")}<br />
                    {t("withdrawNFT.text4")}<br />
                    {t("withdrawNFT.text5")}</p>
              </div>
            </div>
            <div className="dialog-footer">
              <div className="dialog-row center">
                <button className="btn negative" onClick={onClose}>{t("withdrawNFT.cancel")}</button>
                <button className="btn" onClick={onWithdrawNFT}>{t("withdrawNFT.takeout")}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}
    </Modal>
}
