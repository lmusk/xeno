import { useAppDispatch, useAppSelector } from "@hook/index";
import React, { useLayoutEffect, useState } from "react";
import { selectFincode } from "@redux/slices/fincodeSlice";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import { paymentApi } from "@api/paymentApi";
import { setModalState, setPageLoading } from "@redux/slices/commonSlice";
import { selectLanguage } from "@redux/slices/authSlice";
import styles from "./styles.module.scss";
import { HttpStatusCode } from "axios";

export interface Props {
  onCloseModal: () => void;
  onSubmit: () => void;
  complete: () => void;
}

export default function AccountCardInput({ onCloseModal, onSubmit, complete }: Props) {
  const fincode = useAppSelector(selectFincode);
  const language = useAppSelector(selectLanguage);

  const [UI, setUI] = useState<any>();
  const { lang } = useSelectedLanguage();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  useLayoutEffect(() => {
    if (fincode === null) return;
    // Render ahead
    setUI(fincode.ui({
      layout: "vertical",
      hidePayTimes: true,
      colorBackground: "rgb(0,0,0)",
      colorBackgroundInput: "fff",
      colorLabelText: "fff",
      colorPlaceHolder: "1E1E1E83",
      colorText: "000",
      labelCardNo: lang === "en" ? "Credit Card Number" : "カード番号",
      labelExpire: lang === "en" ? `Expiration Date` : `有効期限`,
      labelCvc: lang === "en" ? "Security Code" : "セキュリティコード",
      labelHolderName: lang === "en" ? "Name on Card" : "カード名義人",
      labelPaymentMethod: lang === "en" ? "Name on Card" : "カード名義人"
    }));
  }, [fincode]);

  useLayoutEffect(() => {
    UI?.create("payments", {
      layout: "vertical",
      hidePayTimes: true,
      colorBackground: "1e1e1e",
      colorBackgroundInput: "fff",
      colorPlaceHolder: "1E1E1E83",
      colorLabelText: "fff",
      colorText: "000",
      labelCardNo: lang === "en" ? "Credit Card Number" : "カード番号",
      labelExpire: lang === "en" ? `Expiration Date` : `有効期限`,
      labelCvc: lang === "en" ? "Security Code" : "セキュリティコード",
      labelHolderName: lang === "en" ? "Name on Card" : "カード名義人",
      labelPaymentMethod: lang === "en" ? "Name on Card" : "カード名義人"
    });
    if (window.innerWidth > 375) {
      UI?.mount("fincode", "350");
      const fincodeForm = document.getElementById("fincode-form");
      if (fincodeForm) fincodeForm.setAttribute("style", " max-height: 300px, ");
    } else {
      UI?.mount("fincode", "320");
      const fincodeForm = document.getElementById("fincode-form");
      if (fincodeForm) fincodeForm.setAttribute("style", " max-height: 270px, ");
    }
  }, [UI]);

  const handleSubmit = (event: any) => {
    event.preventDefault();
    handleSubmitInfoRegisterCard();
  };

  const handleSubmitInfoRegisterCard = async () => {
    let valuaSubmit: any = {};
    UI.getFormData().then(async (result: any) => {
      valuaSubmit = {
        ...valuaSubmit,
        holderName: result.holderName,
        cardNo: result.cardNo,
        expire: result.expire,
        securityCode: result.CVC,
        method: result.method,
        number: 1
      };
      for (let item of Object.keys(valuaSubmit)) {
        if (valuaSubmit[item] === undefined || valuaSubmit[item] === "") {
          // showError("error", "Please fill in all the information");
          return;
        }
      }
      fincode.tokens({
        card_no: result.cardNo,
        expire: result.expire,
        security_code: result.CVC,
        holder_name: result.holderName,
        number: 1
      },
        async (status: any, response: any) => {
          if (status === HttpStatusCode.BadRequest) {
            dispatch(setModalState({
              type: "error",
              show: true,
              message: <>
                {response.errors.map((error: any, index: number) => <p key={index}> {error.error_message}</p>)}
              </>
            }));
            dispatch(setPageLoading(false));
            return;
          }
          const { list, expire, card_no, security_code_set } = response;

          console.log(" cardToken: ", list[0].token, " ");
          dispatch(setPageLoading(true));
          let result = await paymentApi.paymentCard({
            cardToken: list[0].token
          })
            .then(value => {
              dispatch(setPageLoading(false));
              complete();
            })
            .catch((e: any) => {
              dispatch(setPageLoading(false));
              console.log(e.status, e.response);
            }
            );
          console.log("result: ", result);
          UI.destroy();

        },
        function (a: any, b: any, c: any) {
          // 通信エラー処理
          console.log("error credit", a, b, c);
        });
    });
  };

  return (
    <form id="fincode-form" onSubmit={handleSubmit} className={styles.fincodeForm}>
      <div className="mypage-creadit-card-info modal scroll">
        <div className="Pbuy-dialog bl_credit">
          <div className="Pbuy-header">
            <h2 className="header-title Pbuy-header-title">{t("userMe.registration_card")}</h2>
            <div className="Pbuy-header-line"></div>
          </div>
          <div className="bl_credit_col">
            <p className="ttl" style={{ color: "red" }}>{t("cardTransactionInput.note_3d")}</p>
          </div>
          <div className="dialog-content Pbuy-dialog-cnt">
            <div id="fincode" style={window.innerWidth > 375
              ? { width: '100%', height: 300, marginBottom: '14px', marginTop: '-64px' }
              : { width: '100%', height: 270, marginBottom: '14px', marginTop: '-60px' }}>
            </div>
            <div className="bl_credit_col center widthauto" style={window.innerWidth > 375? { marginTop: '-10px' }: { marginTop: '0px' }}>
              <p className="ttl mb">{t('userMe.credit_card_note')}</p>
              <div className="bl_credit_icon_wrapper">
                <img src="/img/icon/icon_amex.jpg" alt="" loading="lazy" />
                <img src="/img/icon/icon_diners.jpg" alt="" loading="lazy" />
                <img src="/img/icon/icon_jcb.jpg" alt="" loading="lazy" />
                <img src="/img/icon/icon_master.jpg" alt="" loading="lazy" />
                <img src="/img/icon/icon_visa.jpg" alt="" loading="lazy" />
              </div>
              {/* <div className="bl_credit_col center widthauto" style={{ marginTop: "-10px" }}>
                <p className="ttl mb">{t("userMe.credit_card_note")}</p>
                <div className="bl_credit_icon_wrapper">
                  <img src="/img/icon/icon_amex.jpg" alt="" loading="lazy" />
                  <img src="/img/icon/icon_diners.jpg" alt="" loading="lazy" />
                  <img src="/img/icon/icon_jcb.jpg" alt="" loading="lazy" />
                  <img src="/img/icon/icon_master.jpg" alt="" loading="lazy" />
                  <img src="/img/icon/icon_visa.jpg" alt="" loading="lazy" />
                </div>
              </div> */}
              <div className="Pbuy-header" style={{ marginTop: "20px" }}>
                <p className={`ttl text-card ${language}`} style={{ color: "red" }}>
                  {t("cardTransactionInput.browser_setting")}
                </p>
              </div>
              <div className="Pbuy-header" style={{ marginTop: "10px" }}>
                <p className="ttl text-card">{t("userMe.credit_card_note3")}</p>
              </div>
              <div className="dialog-footer Pbuy-footer" style={{ marginTop: "0px" }}>
                <div className="dialog-row Pbuy-footerrow">
                  <button className="btn btn-ripple negative pbuy-footer-btn"
                    onClick={onCloseModal}>{t("userMe.cancel")}</button>
                  <button className="btn btn-ripple pbuy-footer-btn" onClick={onSubmit}>{t("userMe.Confirm")}</button>
                </div>
              </div>
              {/* <div className="Pbuy-header" style={{ marginTop: '-10px' }}>
                <p className={`header-title text-card ${language}`} style={{ color: "red" }}>
                  {t("cardTransactionInput.browser_setting")}
                </p>
              </div> */}
              {/* <div className="Pbuy-header" style={{ marginTop: '-20px' }}>
                <p className="header-title text-card" style={{ lineHeight: 1.3 }}>{t('userMe.credit_card_note3')}</p>
              </div>
              <div className="dialog-footer Pbuy-footer" style={{ marginTop: '-10px' }}>
                <div className="dialog-row Pbuy-footerrow">
                  <button className="btn btn-ripple negative pbuy-footer-btn" onClick={onCloseModal}>{t('userMe.cancel')}</button>
                  <button className="btn btn-ripple pbuy-footer-btn" onClick={onSubmit}>{t('userMe.Confirm')}</button>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
