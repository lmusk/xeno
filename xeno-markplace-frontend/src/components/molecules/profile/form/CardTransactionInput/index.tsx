import { useAppDispatch, useAppSelector } from "@hook/index";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { selectFincode } from "@redux/slices/fincodeSlice";
import { useTranslation } from "next-export-i18n";
import { formatAmount, formatExpireDare } from "@constants/utils";
import { paymentApi } from "@api/paymentApi";
import { selectPageLoading, setModalState, setPageLoading } from "@redux/slices/commonSlice";
import { getCardList, selectPaymentCard } from "@redux/slices/userMeSlice";
import styles from "./styles.module.scss";
import { getTokens } from "@redux/slices/tokenSlice";
import Loading from "@components/organisms/common/Loading";
import { AxiosError, HttpStatusCode } from "axios";
import { paymentTransaction } from "@redux/slices/paymentSlice";
import { selectLanguage } from "@redux/slices/authSlice";
import useInterval from "@hook/useInterval";
import {
  isMobileSafari
} from "react-device-detect";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import Cookies from "js-cookie";

export interface ICardTransaction {
  lang: string,
  point: number,
  tokenId: number,
  amountUSD: number,
  amountJPY: number
}

export interface Props {
  initValue: ICardTransaction;
  onClose: (userReject?: string) => void;
  onSubmit: () => void;
}

export const getForterTokenCookie = ():string => {
  const foterToken = Cookies.get('forterToken')
  return String(foterToken)
}

export default function CardTransactionInput({ initValue, onClose, onSubmit }: Props) {
  const dispatch = useAppDispatch();
  const language = useAppSelector(selectLanguage);

  const { t } = useTranslation();
  const fincode = useAppSelector(selectFincode);
  const lang = useAppSelector(selectLanguage);
  const pageLoading = useAppSelector(selectPageLoading);

  const { data: paymentCards, loading: loadingPaymentCards } = useAppSelector(selectPaymentCard);
  const [isLoadingFincode, setLoadingFincode] = useState<boolean>(true);

  const [UI, setUI] = useState<any>();

  const [windowOpen, setWindownOpen] = useState<any>();
  const [register, setRegister] = useState<boolean>(false);

  const { point, amountUSD, amountJPY } = initValue;
  const paymentCard = paymentCards?.at(0);
  const [q1, setQ1] = useState<"signUp" | "registered">("registered");

  const closeModal = (userReject?: string, success?: boolean) => {
    console.log(userReject, success, "closeModal");
    dispatch(setPageLoading(false));
    if (success) dispatch(getTokens());
    onClose(userReject);
  };

  const isRegisterNew = () => {
    return q1 === "signUp" || !paymentCard?.cardNo;
  };
  const ref = React.useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    dispatch(getCardList());
    return () => {
      setRegister(false);
    };
  }, []);

  const showPopup =(src:string)=> {
    window.open(src, "_blank");
  }

  useLayoutEffect(() => {
    if (loadingPaymentCards) return;

    if (fincode === null || !isRegisterNew()) return;

    // Render ahead
    setUI(fincode.ui({
      layout: "vertical",
      hidePayTimes: true,
      colorBackground: "",
      colorBackgroundInput: "fff",
      colorPlaceHolder: "1E1E1E83",
      colorText: "000",
      colorLabelText: "fff",
      labelCardNo: lang === "en" ? "Card Number" : "カード番号",
      labelExpire: lang === "en" ? "Expiration Date" : "有効期限",
      labelCvc: lang === "en" ? "Security Code" : "セキュリティコード",
      labelHolderName: lang === "en" ? "Name on Card" : "カード名義名",
      labelPaymentMethod: lang === "en" ? "Name on Card" : "カード名義名"
    }));
    setLoadingFincode(false);
  }, [q1, fincode, loadingPaymentCards]);

  useLayoutEffect(() => {
    if (loadingPaymentCards) return;
    if (!isRegisterNew()) return;

    UI?.create("payments", {
      layout: "vertical",
      hidePayTimes: true,
      colorBackground: "1e1e1e",
      colorBackgroundInput: "fff",
      colorPlaceHolder: "1E1E1E83",
      colorText: "000",
      colorLabelText: "fff",
      labelCardNo: lang === "en" ? "Card Number" : "カード番号",
      labelExpire: lang === "en" ? "Expiration Date" : "有効期限",
      labelCvc: lang === "en" ? "Security Code" : "セキュリティコード",
      labelHolderName: lang === "en" ? "Name on Card" : "カード名義名",
      labelPaymentMethod: lang === "en" ? "Name on Card" : "カード名義名"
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

    setLoadingFincode(false);
  }, [q1, UI, loadingPaymentCards]);

  useInterval(() => {

    let path = "";
    try {
      path = windowOpen?.location.pathname;
      console.log("windowOpen", windowOpen, "path", path);
    } catch (ex) {

    }
    if (windowOpen && windowOpen.closed) {
      closeModal("xenoCreditCallback", true);
      setWindownOpen(undefined);
    }
    if (!pageLoading && windowOpen && !windowOpen.closed) {
      windowOpen.close();
      setWindownOpen(undefined);
    }
  }, windowOpen ? 1000 : null);
  const handleSubmit = () => {
    isRegisterNew() ? handleSubmitInfoPayment() : handlePaymentTransaction();
  };
  const popupCenter = ({ url, w, h }: { url: string, w: number, h: number }) => {
    // Fixes dual-screen position                             Most browsers      Firefox
    const dualScreenLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenX;
    const dualScreenTop = window.screenTop !== undefined ? window.screenTop : window.screenY;

    const width = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width;
    const height = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;

    const systemZoom = width / window.screen.availWidth;
    const left = (width - w) / 2 / systemZoom + dualScreenLeft;
    const top = (height - h) / 2 / systemZoom + dualScreenTop;
    // @ts-ignore
    const newWindow = window.open(url, "",
      `
      width=${w / systemZoom},
      height=${h / systemZoom},
      left=${left},
      popup=1
      `
    );
    setWindownOpen(newWindow);
    return newWindow;
  };
  const handlePaymentTransaction = () => {
    if (!paymentCard?.cardId) return;
    let win2: any = undefined;
    if (isMobileSafari) {
      win2 = popupCenter({ url: "/loading", w: 600, h: 600 });
    }

    dispatch(paymentTransaction({
      point,
      tokenId: initValue.tokenId,
      amount: amountJPY,
      cardId: paymentCard.cardId,
      error: (err: any) => {
        console.log(err, "err");
        dispatch(setPageLoading(false));
        closeModal();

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
      success: (dataResult: any) => {
        console.log(dataResult, "dataResult");
        if (isMobileSafari) {
          win2?.location.replace(dataResult.redirectUri);
        } else {
          popupCenter({ url: dataResult.redirectUri, w: 600, h: 600 })
        }
      },
      beforeCall: () => {
        dispatch(setPageLoading(true));
      },
      endCall: () => {
        // endCall = true
      }
    }));
  };
  const handleSubmitInfoPayment = async () => {
    try {
      let win2: any = undefined;
      if (isMobileSafari) {
        win2 = popupCenter({ url: "/loading", w: 600, h: 600 });
      }
      dispatch(setPageLoading(true));

      const { id, accessId } = await paymentApi.registerPaymentCredit(
        { point, tokenId: initValue.tokenId, amount: amountJPY }
      );
      let valueSubmit: any = {};
      const result = await UI.getFormData();
      valueSubmit = {
        ...valueSubmit,
        holderName: result.holderName,
        cardNo: result.cardNo,
        expire: result.expire,
        securityCode: result.CVC,
        method: result.method,
        number: 1
      };
      for (let item of Object.keys(valueSubmit)) {
        if (valueSubmit[item] === undefined || valueSubmit[item] === "") {
          dispatch(setModalState({ type: "error", show: true, message: t("common.paymentCardInfoRequired") }));
          dispatch(setPageLoading(true));
          return;
        }
      }

      if (register) {
        fincode.tokens({
            card_no: result.cardNo,
            expire: result.expire,
            security_code: result.CVC,
            holder_name: result.holderName,
            number: 1
          },
          async (status: any, response: any) => {
            if (status === HttpStatusCode.BadRequest) {
              dispatch(setPageLoading(false));
              dispatch(setModalState({
                type: "error",
                show: true,
                message: <>
                  {response.errors.map((error: any, index: number) => <p key={index}> {error.error_message}</p>)}
                </>
              }));
              return;
            }
            const { list } = response;
            await paymentApi.paymentCard({
              cardToken: list[0].token
            });
          },
          function(a: any, b: any, c: any) {
            // 通信エラー処理
            console.log("error credit", a, b, c);
            dispatch(setPageLoading(false));
          });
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
            dispatch(setPageLoading(false));
            dispatch(setModalState({
              type: "error",
              show: true,
              message: <>
                {response.errors.map((error: any, index: number) => <p key={index}> {error.error_message}</p>)}
              </>
            }));
            return;
          }
          const { list } = response;
          try {
            const data = await paymentApi.paymentCreditWithCardToken({
              id: id,
              accessId: accessId,
              cardToken: list[0].token,
              point,
              amount: amountJPY,
              tokenId: initValue.tokenId,
              forterTokenCookie: getForterTokenCookie(),
              succeededUri: process.env.NEXT_PUBLIC_MARKET_DOMAIN + "/pay-success",
              failedUri: process.env.NEXT_PUBLIC_MARKET_DOMAIN + "/pay-failed"
            });
            if (isMobileSafari) {
              win2?.location.replace(data.redirectUri);
            } else {
              popupCenter({ url: data.redirectUri, w: 600, h: 600 })
            }
          dispatch(setPageLoading(true));

            // setDataPay(data)
          } catch (err: any) {
            console.log(err, "err");
            dispatch(setPageLoading(false));
            // w1?.close();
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
          }
        },
        function(a: any, b: any, c: any) {
          // 通信エラー処理
          console.log("error credit", a, b, c);
          dispatch(setPageLoading(false));
        });
    } catch (err: any) {
      dispatch(setPageLoading(false));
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
    }
  };
  const onOptionChange = (e: any) => {
    setQ1(e.target.value);
  };

  const SignUp = () => {
    useEffect(() => {

    }, []);

    return <form id="fincode-form" className={styles.fincodeForm}>
      <div id="fincode">
      </div>
    </form>;
  };

  return <>
    {loadingPaymentCards && <Loading />}
    {!loadingPaymentCards &&
      <div className={`mypage-creadit-card-info modal scroll ${styles.modal} margin-modal sp_credit`}>
        <div className="Pbuy-dialog bl_credit">
          <div className="Pbuy-header">
            <h2 className="header-title Pbuy-header-title">{t("cardTransactionInput.title")}</h2>
            <div className="Pbuy-header-line"></div>
          </div>

          <div className="dialog-content Pbuy-dialog-cnt">
            <div className="bl_credit_row">
              <p className="ttl amount">{t("cardTransactionInput.paymentAmount")}<span>：</span></p>
              <p
                className="txt amount">${formatAmount(amountUSD)}({formatAmount(amountJPY)} {t("tokenBuy.yen")})</p>
            </div>
            {paymentCard?.cardNo && <div className="bl_credit_col" style={{ marginTop: "-10px" }}>
              <div className="selecter_wrapper">
                <input className="radio" type="radio"
                       name="q1"
                       value="registered" checked={q1 === "registered"}
                       onChange={onOptionChange} />
                <p className="txt radio-text">{t("cardTransactionInput.registered")}</p>
                <input className="radio" type="radio" name="q1"
                       value="signUp" checked={q1 === "signUp"}
                       onChange={onOptionChange} />
                <p className="txt radio-text">{t("cardTransactionInput.signUp")}</p>
              </div>
            </div>}
            <div className="bl_credit_col" style={{ marginTop: "-10px" }}>
              <p className="ttl" style={{ color: "red" }}>{t("cardTransactionInput.note_3d")}</p>
            </div>
            {(!paymentCard?.cardNo || q1 === "signUp") &&
              <>
                <form id="fincode-form" className={styles.fincodeForm}>
                  <div id="fincode">
                  </div>
                </form>
                {!paymentCard?.cardNo && <div className="selecter_wrapper">
                  <input className="radio" type="checkbox"
                         name="register"
                         onChange={(e) => setRegister(e.target.checked)} />
                  <p className="txt radio-text">{t("cardTransactionInput.registerCard")}</p>
                </div>}
              </>
            }
            {q1 === "registered" && paymentCard?.cardNo && <>
              <div className="bl_credit_col">
                <p className="ttl mb">{t("cardTransactionInput.creditCardNumber")}</p>
                <p className="txt">{paymentCard.cardNo}</p>
              </div>
              <div className="bl_credit_col">
                <p className="ttl mb">{t("cardTransactionInput.dateOfExpiry")}</p>
                <div className="selecter_wrapper">
                  <p className="txt">{formatExpireDare(paymentCard.expire)}</p>
                </div>
              </div>
            </>}
          </div>
          <div className="bl_credit_col center widthauto" style={{ marginTop: "-10px" }}>
            <p className="ttl mb">{t("cardTransactionInput.note1")}</p>
            <div className="bl_credit_icon_wrapper mb">
              <img src="/img/icon/icon_amex.jpg" alt="" loading="lazy" />
              <img src="/img/icon/icon_diners.jpg" alt="" loading="lazy" />
              <img src="/img/icon/icon_jcb.jpg" alt="" loading="lazy" />
              <img src="/img/icon/icon_master.jpg" alt="" loading="lazy" />
              <img src="/img/icon/icon_visa.jpg" alt="" loading="lazy" />
            </div>
          </div>
          <div className="bl_credit_col center" style={{ marginTop: "-10px" }}>
            <p className={`ttl mb ${lang}`} style={{ width: "90%", color: "red" }}>
              {t("cardTransactionInput.browser_setting")}
            </p>
          </div>
          <div className="bl_credit_col center" style={{ marginTop: "-20px" }}>
            <p className={`ttl mb ${lang}`} style={{ width: "90%", lineHeight: 1.3 }}>{t("cardTransactionInput.note2")}</p>
          </div>
          <div className="dialog-footer Pbuy-footer" style={{ marginTop: "-10px" }}>
            <div className="dialog-row Pbuy-footerrow">
              <button className="btn btn-ripple negative pbuy-footer-btn" onClick={() => {
                closeModal("quit");
              }
              }>{t("cardTransactionInput.cancel")}</button>
              <button className="btn btn-ripple pbuy-footer-btn"
                      onClick={handleSubmit}>{t("cardTransactionInput.confirm")}</button>
            </div>
          </div>
        </div>
      </div>}
  </>;
}
