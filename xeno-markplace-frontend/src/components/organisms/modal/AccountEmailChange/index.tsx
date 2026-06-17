import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import CountDownItem from "@components/atoms/CountDownItem";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { getUserInfo, updateEmail, userEmailVerification } from "@redux/slices/userMeSlice";
import { setModalState, setPageLoading, setStopBackScroll } from "@redux/slices/commonSlice";
import { useTranslation } from "next-export-i18n";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { AxiosError } from "axios";
import { selectLanguage } from "@redux/slices/authSlice";

export interface Props {
  initValue: boolean;
  onClose: () => void;
}

interface DataForm {
  email: string;
  verifyCode: string;
}

export default function AccountMailConfirm({ initValue, onClose }: Props) {
  const dispatch = useAppDispatch();
  const [timeCountDown, setTimeCountDown] = useState(0);
  const [show, setShow] = useState(initValue);
  const language = useAppSelector(selectLanguage);

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
  }

  const { t } = useTranslation();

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

  const onSubmit = async () => {
    const data = getValues();
    await dispatch(updateEmail({
      email: data.email,
      verificationCode: data.verifyCode,
      error: (err: any) => {
        if (err instanceof AxiosError) {
          err.response?.data.errors.map((msg: { error_code: string }) => {
            setError("email", { type: "custom", message: t(`errors.${msg.error_code}`) });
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
        dispatch(getUserInfo());
        closeModal();
      },
      beforeCall: () => {
        dispatch(setPageLoading(true));
      },
      endCall: () => {
        dispatch(setPageLoading(false));
      }
    }));
  };
  const getVerificationCode = async () => {
    const dataForm = getValues();
    if (dataForm.email && !errors.email) {
      clearErrors("email");
      dispatch(userEmailVerification({
        email: dataForm.email,
        language: language === 'en' ? 'EN' : 'JP',
        error: (err: any) => {
          if (err instanceof AxiosError) {
            err.response?.data.errors.map((msg: { error_code: string }) => {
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
                setError("email", { type: "custom", message: t(`errors.${msg.error_code}`) });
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
      setError("email", { type: "custom", message: t("userMe.input_email_required") });
    }
  };

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(setStopBackScroll(true))
    setTimeCountDown(0);
    reset({
      email: "",
      verifyCode: ""
    });
  }

  return <Modal
    id="modal"
    isOpen={show}
    onAfterClose={() => { dispatch(setStopBackScroll(false)); onClose?.() }}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    contentLabel="Confirm Modal"
    style={modalStyles}
    className="container-center-horizontal status-open align_center"
  >
    <div className="login-out mt40">
      <div className="login">
        <div className="dialog-header">
          <h3 className="dialog-title">{t("userMe.email_address_change")}</h3>
        </div>
        <div className="login-items bordernone">
          <div className="login-item">
            <div className="input-title">{t("userMe.new_email_address")}</div>
            <input  {...register("email")} className="input" type="email" placeholder="example@mail.com" />
            {errors.email && <div className="notice">{errors.email.message}</div>}
          </div>
          <div className="login-item">
            <div className="input-title">{t("userMe.verification_code")}</div>
            <div className="login-item_row">
              <div className="login-item_row_inner">
                <CountDownItem tag="notice" seconds={timeCountDown} onShow={() => setTimeCountDown(0)}>
                  <div className="login-item btn-ripple" onClick={getVerificationCode}>
                    <button className="large-btn">{t("userMe.send_code_btn")}</button>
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
          <div className="dialog-row">
            <button className="btn negative" onClick={closeModal}>{t("userMe.cancel_btn")}</button>
            <button className="btn" onClick={handleSubmit(onSubmit)}>{t("userMe.change_email_confirm_btn")}</button>
          </div>
        </div>
      </div>
    </div>
  </Modal>;
}
