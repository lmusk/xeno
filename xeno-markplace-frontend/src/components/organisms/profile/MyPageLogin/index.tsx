import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { emailVerification, loginByEmail, logOut, selectLanguage } from "@redux/slices/authSlice";
import { setModalState, setPageLoading } from "@redux/slices/commonSlice";
import CountDownItem from "@components/atoms/CountDownItem";
import { disconnect, openWalletConnect } from "@redux/slices/walletSlice";
import { useTranslation } from "next-export-i18n";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { AxiosError } from "axios";

interface DataForm {
  email: string;
  verifyCode: string;
}

const MyPageLogin =
  ({ onClose }: { onClose?: () => void }) => {
    const dispatch = useAppDispatch();
    const [timeCountDown, setTimeCountDown] = useState(0);
    const { t } = useTranslation();
    const language = useAppSelector(selectLanguage);

    const schemaVefify = yup.object().shape({
      email: yup
        .string()
        .required(t("login.input_email_required"))
        .email(t("login.invalid_email_input"))
    });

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
      formState: { errors },
      reset
    } = useForm<DataForm>({
      mode: "onChange",
      shouldFocusError: true,
      reValidateMode: "onChange",
      resolver: yupResolver(schema)
    });

    const loginAction = async () => {
      const dataForm = getValues();
      dispatch(loginByEmail({
        email: dataForm.email,
        verificationCode: dataForm.verifyCode,
        error: (err: any) => {
          if (err instanceof AxiosError) {
            err.response?.data.errors.map((msg: { error_code: string, error_message: string }) => {
              if (msg.error_code === "C0004") {
                dispatch(setModalState({
                  type: "error",
                  show: true,
                  message: language === "ja" ? <p>ただいまお客様のご利用を停止させていただいております。
                      お心当たりが無い場合は<a href="mailto:game-support@project-xeno.com" target="_blank"
                                         rel="noreferrer">こちら</a>までお願いいたします。</p>
                    : <p>We are sorry to inform you that we are currently suspending your account.
                      Please <a href="mailto:game-support@project-xeno.com" target="_blank"
                                rel="noreferrer">contact</a> us for more information.</p>
                }));
                reset({
                  verifyCode: "",
                  email: ""
                });
              } else if (msg.error_code === "C0201") {
                dispatch(setModalState({
                  type: "error",
                  show: true,
                  message: language === "en" ?
                    <p className="text">{t("errors.C0201_01")}<br />
                      {t("errors.C0201_02")}
                    </p> :
                    <p className="text">{t("errors.C0201_01")}<br className="br_pc_only" />
                      {t("errors.C0201_02")}
                    </p>
                }));
                reset({
                  verifyCode: "",
                  email: ""
                });
              } else {
                setError("verifyCode", { type: "custom", message: t(`errors.${msg.error_code}`) });
              }
            });
          } else {
            dispatch(setModalState({
              type: "error",
              show: true,
              message: err.message
            }));
            reset({
              verifyCode: "",
              email: ""
            });
          }
          setTimeCountDown(0);
        },
        success: (data: any) => {
        },
        beforeCall: () => {
          dispatch(setPageLoading(true));
        },
        endCall: () => {
          dispatch(setPageLoading(false));
        }
      }));
    };

    const getVerificationCode = () => {
      const dataForm = getValues();
      if (dataForm.email && !errors.email) {
        clearErrors("email");
        dispatch(emailVerification({
          email: dataForm.email,
          language: language === "en" ? "EN" : "JP",
          error: (err: any) => {
            if (err instanceof AxiosError) {
              err.response?.data.errors.map((msg: { error_message: string }) => {
                setError("email", { type: "custom", message: msg.error_message });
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
            setTimeCountDown(180);
          },
          beforeCall: () => {
            dispatch(setPageLoading(true));
          },
          endCall: () => {
            dispatch(setPageLoading(false));
          }
        }));
      } else {
        setError("email", { type: "custom", message: t("login.input_email_required") });
      }
    };

    return (
      <div className={`container-center-vertical gap16`} style={onClose ? {justifyContent: "center"} : {}}>
        <div className="login w330">
          <div className="login-item">
            <img className="logo" src="/img/img1-header-1-2x-2@1x.png" />
            {onClose && <p className="login-back" onClick={onClose}>×</p>}
          </div>
          <div className="login-items m0 bordernone">
            <div className="login-item">
              <div className="input-title">{t("login.input_email")}</div>
              <input {...register("email")} className="input" type="email"
                     placeholder={t("login.input_email_holder")} />
              {errors.email && <div className="notice">{errors.email.message}</div>}
            </div>
            <div className="login-item">
              <div className="input-title">{t("login.input_verification_code")}</div>
              <div className="login-item_row">
                <div className="login-item_row_inner">
                  <CountDownItem tag="notice" seconds={timeCountDown} onShow={() => setTimeCountDown(0)}>
                    <div className="login-item btn-ripple" onClick={getVerificationCode}>
                      <button className="large-btn">{t("login.send_code_btn")}</button>
                    </div>
                  </CountDownItem>
                </div>
                <div className="login-item_row_inner">
                  <input {...register("verifyCode")} className="input" type="text" placeholder="ABCDEF" />
                  {errors.verifyCode && <div className="notice">{errors.verifyCode.message}</div>}
                </div>
              </div>
            </div>
            {timeCountDown > 0 && <div className="input-title_sm txt12">{t("login.code_sending")}</div>}
            {language === "ja" && <div className="policy-box">
              <div className="Picon"><img src="/img/support/icon_info_white.svg" alt=""/></div>
              <p className="Ptext"><a
                href="https://project-xeno.com/file/terms_of_use/PROJECT_XENO_MARKETPLACE_%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84.pdf"
                target="_blank" rel="noopener noreferrer">利用規約</a>および
                <a
                  href="https://project-xeno.com/file/privacy_policy/PROJECT_XENO_MARKETPLACE_%E3%83%97%E3%83%A9%E3%82%A4%E3%83%90%E3%82%B7%E3%83%BC%E3%83%9D%E3%83%AA%E3%82%B7%E3%83%BC.pdf"
                  target="_blank" rel="noopener noreferrer">プライバシーポリシー</a>に同意の上、登録してください
              </p>
            </div>}

            {language === "en" && <div className="policy-box">
              <div className="Picon"><img src="/img/support/icon_info_white.svg" alt=""/></div>
              <p className="Ptext en">
                Please agree to the Terms of <a className="en"
                                                href="https://project-xeno.com/file/terms_of_use/PROJECT_XENO_MARKETPLACE_Terms_of_Use.pdf"
                                                target="_blank" rel="noopener noreferrer">Use</a> and
                <a className="en"
                   href="https://project-xeno.com/file/privacy_policy/PROJECT_XENO_MARKETPLACE_Privacy_Policy.pdf"
                   target="_blank" rel="noopener noreferrer"> Privacy Policy</a> before registering
              </p>
            </div>}
            <div className="login-item btn-ripple" onClick={handleSubmit(loginAction)}>
              <button className="large-btn">{t("login.login_email_btn")}</button>
            </div>
          </div>
        </div>
        <div className="login w330">
          <div className="login-items m0 bordernone">
            <div className="login-item btn-ripple" onClick={() => dispatch(openWalletConnect(true))}>
              <button className="large-btn">{t("login.login_wallet_btn")}</button>
            </div>
          </div>
        </div>
      </div>
    );
  };
export default MyPageLogin;
