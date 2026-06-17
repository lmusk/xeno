/* eslint-disable react-hooks/rules-of-hooks */
import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { getUserInfo } from "@redux/slices/userMeSlice";
import { setModalState, setStopBackScroll } from "@redux/slices/commonSlice";
import { selectTokens } from "@redux/slices/tokenSlice";
import { useToken } from "@redux/slices/tokenSlice";
import { useTranslation } from "next-export-i18n";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { selectLanguage } from "@redux/slices/authSlice";
import Success from "../Success";
import { getBoxSaleTerm } from "../../../../functions/isSaleTerm";

export interface Props {
  initValue: boolean;
  onClose: () => void;
}

interface DataForm {
  email: string;
  verifyCode: string;
}

export default function BuyNftboxConfirm({ initValue, onClose }: Props) {
  const dispatch = useAppDispatch();
  const [show, setShow] = useState(initValue);
  const language = useAppSelector(selectLanguage);
  const [buyNftbox, setIsOpenbuyNftboxStatus] = useState(false);
  const [showError, setShowError] = useState(false)
  const [errorMSG, setErrorMSG] = useState<string[]>([])
  const { data: tokens } = useAppSelector(selectTokens)
  let boxSaleInfo = getBoxSaleTerm()
  
  const { t } = useTranslation();
  const tokenGXE = tokens?.find(item => item.id === 1);

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function afterOpenModal() {
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
    setErrorMSG([])
    setShowError(false)
  }

  const handle = async () => {
    let err_codes: string[] = []
    let boxSaleInfo = getBoxSaleTerm()
    
    if(boxSaleInfo == null){
      err_codes = [...err_codes, 'end_boxsale'] 
      setErrorMSG(err_codes)
      setShowError(true)
      return;
    }

    try {
      const user = await dispatch(getUserInfo()).unwrap()
      const tokenId = boxSaleInfo.tokenId
      const amount = boxSaleInfo.amount
      const platformId = 3
      let GcoinTotalAmount = tokenGXE ? tokenGXE.totalAmount : 0
      if(user.gameUserId == undefined) { 
        err_codes = [...err_codes, 'no_gameUserId'] 
      }else if( GcoinTotalAmount < amount) { 
        err_codes = [...err_codes, 'not_enough_gcoin'] 
      }

      if(err_codes.length > 0) {
        setErrorMSG(err_codes)
        setShowError(true)
      }else {
        const e = await dispatch(useToken({
          gameUserId: user.gameUserId,
          commonUserId: user.id,
          tokenId: tokenId,
          amount: amount,
          platformId: platformId
        })).unwrap()
        setIsOpenbuyNftboxStatus(true)        
      }
    } catch (error: any) {
      console.log("error: ", error);
      // transactionError(error);
      setShowError(true)
      setErrorMSG(error.errors)
    }
  };

  function transactionError(messageError: any) {
    dispatch(
      setModalState({
        type: "error",
        show: true,
        message: <>
          {messageError.errors.map((error: any, index: number) => <p key={index}> {error.error_message}</p>)}
        </>
      })
    );
  }

  function validationError(err_codes: any) {
    dispatch(
      setModalState({
        type: "error",
        show: true,
        message: <>
        {err_codes.map((e_code: any, index: number) => <p key={index}> {t(`errors.${e_code}`)}</p>)}
      </>
      })
    );
  }

  // function isSmartPhone() {
  //   if (navigator.userAgent.match(/iPhone/)) {
  //     return 1;
  //   } else if (navigator.userAgent.match(/Android.+Mobile/)) {
  //     return 2;
  //   } else {
  //     return 3;
  //   }
  // }

  const schema = yup.object().shape({
    email: yup
      .string()
      .required(t("login.input_email_required"))
      .email(t("login.invalid_email_input")),
    verifyCode: yup
      .string()
      .required(t("login.invalid_verification_code"))
      .min(6, t("login.invalid_verification_code"))
  });

  const {
    handleSubmit,
    register,
    getValues,
    setError,
    clearErrors,
    reset,
    formState: { errors }
  } = useForm<DataForm>({
    mode: "onChange",
    shouldFocusError: true,
    reValidateMode: "onChange",
    resolver: yupResolver(schema)
  }
  );

  return <>
    <Modal
      id="modal"
      isOpen={show}
      onAfterClose={() => { dispatch(setStopBackScroll(false)); onClose?.() }}
      onAfterOpen={afterOpenModal}
      onRequestClose={closeModal}
      contentLabel="Confirm Modal"
      style={modalStyles}
      className="container-center-horizontal status-open align_center"
    >
      <div className="nft-buyboxmodal mt40">
        <div className="nft-buybox-cnt">
          <div className="dialog-header">
          <h3 className="dialog-title">{t("buyNftbox.title")}</h3>
        </div>
        <div className="nft-buybox-items bordernone">
          <div className="nft-buybox-c">
            <div className="nft-buybox">
              {boxSaleInfo != null && <img className="nft-buybox-img" src={`${boxSaleInfo.modalImgUrl}`} alt="" />}
              {boxSaleInfo == null && <img className="nft-buybox-img" src="/img/nft-box/box_none.png" alt="" />}
            </div>
          </div>
          {boxSaleInfo != null && <div className="nft-buybox-c">
            <div className="nft-buybox-text">
              <p className={`${language === "ja" ? "" : "en"}`}>{t("buyNftbox.buynftbox_title")}</p>
              <p>{t("buyNftbox.buynftbox_midtext")}</p>
              <p className={`nft-buyboy-right ${language === "ja" ? "" : "en"}`}><img className="btn-icon" src="/img/point/gxep.png" alt="" />5,000</p>
            </div>
            <div className="nft-buybox-text">
              <p className={`${language === "ja" ? "" : "en"}`}>{t("buyNftbox.buynftbox_text_distribution")}</p>
              <p>{t("buyNftbox.buynftbox_midtext")}</p>
              <p className={`${language === "ja" ? "" : "en"}`}>{t("buyNftbox.buynftbox_text_tomorrow")}</p>
            </div>
            <div className="nft-buybox-text">
              <p className={`${language === "ja" ? "" : "en"}`}>{t("buyNftbox.buynftbox_text_term")}</p>
              <p>{t("buyNftbox.buynftbox_midtext")}</p>
              <p className={`${language === "ja" ? "" : "en"}`}>{t("buyNftbox.buynftbox_text_days")}</p>
            </div>
            <div className="nft-buybox-text">
              <p className={`${language === "ja" ? "" : "en"}`}>{t("buyNftbox.buynftbox_text_classification")}</p>
              <p>{t("buyNftbox.buynftbox_midtext")}</p>
              <p className={`${language === "ja" ? "" : "en"}`}>
                {boxSaleInfo != null && boxSaleInfo?.kinds}
                {boxSaleInfo == null && "ー"}
              </p>
            </div>
          </div>}
          {boxSaleInfo != null && <p className={`info ${language === "ja" ? "" : "en"}`}>{t("buyNftbox.buynftbox_success_not_be_exhibited")}</p>}
          {boxSaleInfo != null && <p className={`info notice f12 ${language === "ja" ? "" : "en"}`}>{t("buyNftbox.buynftbox_gcoins_for_opening")}</p>}
            {
              showError && <div className="dialog-row"> 
              <div className="nft_box_error_msg_list">
                {errorMSG.map((e_code: any, index: number) => <p key={index}> {t(`errors.${e_code}`)}</p>)} 
              </div>
            </div>
            }
            <div className="dialog-row">
              <button 
                className="btn negative" 
                onClick={closeModal}>
                  {t("buyNftbox.buynftbox_canselbutton")}
              </button>
              <button 
                className="btn" 
                onClick={handle}>
                  {t("buyNftbox.buynftbox_button")}
              </button>
            </div>
            <Success 
              initValue={buyNftbox} 
              onClose={() => 
              setIsOpenbuyNftboxStatus(false)} 
              title={""} 
              message={t("buyNftbox.buynftbox_success_notice")} 
            />
          </div>
        </div>
      </div>
    </Modal>

  </>;
}