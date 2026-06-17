import { useRouter } from "next/router";
import CountDownItem from "@components/atoms/CountDownItem";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { useState } from "react";
import { useTranslation } from "next-export-i18n";
import { selectLanguage, signupByEmail, signupEmailVerification } from "@redux/slices/authSlice";
import { AxiosError } from "axios";
import { setModalState, setPageLoading } from "@redux/slices/commonSlice";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

interface DataForm {
  email: string;
  verifyCode: string;
}

const Signup =
  ({ onClose }: { onClose?: () => void }) => {
    const router = useRouter();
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

    const getSignupVerificationCode = () => {
      const dataForm = getValues();
      if (dataForm.email && !errors.email) {
        clearErrors("email");
        dispatch(signupEmailVerification({
          email: dataForm.email,
          language: language === "en" ? "EN" : "JP",
          error: (err: any) => {
            if (err instanceof AxiosError) {
              err.response?.data.errors.map((msg: { error_message: string, error_code: string }) => {
                if (msg.error_code === "C0209") {
                  dispatch(setModalState({
                    type: "error",
                    show: true,
                    message: language === "ja" ? <p>こちらのメールアドレスでご利用のドメインは利用できません。
                        利用可能なメールアドレスは<a href="https://market.project-xeno.com/contact-us" target="_blank"
                                            rel="noreferrer">こちら</a> を確認ください。</p>
                      : <p>The domain you are using is not available at this email address.
                        Please check <a href="https://market.project-xeno.com/contact-us" target="_blank"
                                        rel="noreferrer">here</a> for available email addresses.</p>
                  }));
                } else {
                  setError("email", { type: "custom", message: msg.error_message });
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

    const signupAction = async () => {
      const dataForm = getValues();
      dispatch(signupByEmail({
        email: dataForm.email,
        verificationCode: dataForm.verifyCode,
        error: (err: any) => {
          if (err instanceof AxiosError) {
            err.response?.data.errors.map((msg: { error_code: string }) => {
              if (msg.error_code === "C0303") {
                dispatch(setModalState({
                  type: "error",
                  show: true,
                  message: language === "en" ?
                    <p className="text lh-15 en">Your email address is already registered.<br />
                      Click <a onClick={() => router.push("/login")}>here</a> to
                      log in.</p> :
                    <p className="text lh-15">{t("errors.C0303_01")}<br />
                      <a onClick={() => router.push("/login")}>{t("errors.C0303_02")}</a>{t("errors.C0303_03")}
                    </p>
                }));
                reset({
                  email: "",
                  verifyCode: ""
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
              email: "",
              verifyCode: ""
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
    return (<>
        <div className={["login", language === "en" ? "en" : ""].join(" ")}>
          <div className="login-item">
            <img className="logo" src="/img/img1-header-1-2x-2@1x.png" />
            {onClose && <p className="login-back" onClick={onClose}>×</p>}
          </div>
          <div className="login-items">
            <p className={["login-notion", language === "en" ? "en" : ""].join(" ")}>
              {t("login.signup_note1")}
              <br />
              <span className="notice">{t("login.signup_note2")}</span>
            </p>
            <div className="login-item title">{t("login.signup_title")}</div>
            <div className="login-item">
              <div className="input-title">{t("login.signup_mail_title")}</div>
              <input {...register("email")} className="input" type="email"
                     placeholder={t("login.input_email_holder")} />
              {errors.email && <div className="notice">{errors.email.message}</div>}
            </div>
            <div className="login-item">
              <div className="input-title">{t("login.input_verification_code")}</div>
              <div className="login-item_row">
                <div className="login-item_row_inner">
                  <CountDownItem tag="notice" seconds={timeCountDown} onShow={() => setTimeCountDown(0)}>
                    <div className="login-item btn-ripple" onClick={getSignupVerificationCode}>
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
            <div className="login-item btn-ripple" onClick={handleSubmit(signupAction)}>
              <button className="large-btn orange">{t("login.signup_registration_btn")}</button>
            </div>
          </div>
        </div>
      </>
    );
  };
export default Signup;
