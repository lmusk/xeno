/* eslint-disable react-hooks/rules-of-hooks */
import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import {
  setModalState,
  setPageLoading,
  setStopBackScroll,
} from "@redux/slices/commonSlice";
import { selectTokens } from "@redux/slices/tokenSlice";
import { useTranslation } from "next-export-i18n";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { selectLanguage } from "@redux/slices/authSlice";
import { getTicketInfo } from "../../../../functions/isTicketInfo";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import { useRouter } from "next/router";
import TicketItemOpenForm from "@components/molecules/form/TicketItemOpenForm";
import {
  getTickets,
  selectTickets,
  useTicket,
} from "@redux/slices/ticketSlice";
import { AxiosError } from "axios";

export interface Props {
  // item: TicketInfo;
  initValue: boolean;
  onClose: () => void;
}

interface DataForm {
  email: string;
  verifyCode: string;
}

export default function UseTicketConfirm({ initValue, onClose }: Props) {
  const dispatch = useAppDispatch();
  const [show, setShow] = useState(initValue);
  const language = useAppSelector(selectLanguage);
  const [showError, setShowError] = useState(false);
  const [errorMSG, setErrorMSG] = useState<string[]>([]);
  const { data: tokens } = useAppSelector(selectTokens);
  let boxTicketInfo = getTicketInfo();
  const router = useRouter();
  const { t } = useTranslation();
  const { data: user } = useAppSelector(selectCurrentUser);
  const tickets = useAppSelector(selectTickets);

  const hikaruTicketId = 1;
  const hikaruPackageId = 14;

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  useEffect(() => {
    dispatch(getTickets({ ticketId: 1 }));
  }, []);

  function afterOpenModal() {
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
    setErrorMSG([]);
    setShowError(false);
  }
  const imageBox = (data: INftItem) => {
    if (data?.nftTypeId == 5) {
      if (data?.boxType == 5) {
        return "https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101003.png";
      }
      if (data?.boxType == 4) {
        return "https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101002.png";
      }
      return "https://d243a91x8mos2n.cloudfront.net/nftbox/wk01_nftbox_00101001.png";
    } else {
      return data?.localImageUri2;
    }
  };
  const handle = async () => {
    let err_codes: string[] = [];
    let boxTicketInfo = getTicketInfo();
    if (boxTicketInfo == null) {
      err_codes = [...err_codes, "イベント期間外です"];
      setErrorMSG(err_codes);
      setShowError(true);
      return;
    }
    dispatch(
      useTicket({
        ticketId: hikaruTicketId,
        nftSalePackageId: hikaruPackageId,
        error: (err: any) => {
          if (err instanceof AxiosError) {
            err.response?.data.errors.map((msg: { error_code: string }) => {
              if (msg.error_code === "C0315") {
                dispatch(
                  setModalState({
                    type: "error",
                    show: true,
                    message:
                      language === "en"
                        ? "Do not have enough tickets."
                        : "チケット枚数が足りません。",
                  })
                );
              } else if (user?.gameUserId == null) {
                dispatch(
                  setModalState({
                    type: "error",
                    show: true,
                    message:
                      language === "en"
                        ? "Open the game and link your accounts."
                        : "ゲームを開き、アカウント連携を行ってください。",
                  })
                );
              } else {
                dispatch(
                  setModalState({
                    type: "error",
                    show: true,
                    message: t(`errors.${msg.error_code}`),
                  })
                );
              }
            });
          } else {
            dispatch(
              setModalState({
                type: "error",
                show: true,
                message: err.message,
              })
            );
          }
        },
        success: (data: INftItem) => {
          dispatch(getTickets({ ticketId: 1 }));
          dispatch(
            openAppModal({
              children: (
                <TicketItemOpenForm
                  item={{
                    imageUri: imageBox(data),
                  }}
                  onClose={async (type) => {
                    dispatch(closeAppModal());
                    if (type === "SUCCESS") await router.reload();
                  }}
                />
              ),
              requestOpen: "NFTCardInfiniteScrolling",
              classWrapper: "nft-box-modal",
            })
          );
        },
        beforeCall: () => {
          dispatch(setPageLoading(true));
        },
        endCall: () => {
          dispatch(setPageLoading(false));
        },
      })
    );

    try {
      // const userInfo = await dispatch(getUserInfo()).unwrap()
      // if (userInfo.gameUserId == undefined) {
      //   err_codes = [...err_codes, 'no_gameUserId']
      // }
      if (tickets.data?.balance == null) {
        dispatch(getTickets({ ticketId: 1 }));
      } else if (tickets.data?.balance < 1) {
        err_codes = [...err_codes, "no_ticket"];
      }

      if (err_codes.length > 0) {
        setErrorMSG(err_codes);
        setShowError(true);
      } else {
        const e = await dispatch(
          getTickets({
            ticketId: 1,
          })
        ).unwrap();
        setShow(false);
      }
    } catch (error: any) {
      console.log("error: ", error);
      setShowError(true);
      setErrorMSG(error.errors);
    }
  };

  const schema = yup.object().shape({
    email: yup
      .string()
      .required(t("login.input_email_required"))
      .email(t("login.invalid_email_input")),
    verifyCode: yup
      .string()
      .required(t("login.invalid_verification_code"))
      .min(6, t("login.invalid_verification_code")),
  });

  const {
    formState: { errors },
  } = useForm<DataForm>({
    mode: "onChange",
    shouldFocusError: true,
    reValidateMode: "onChange",
    resolver: yupResolver(schema),
  });

  return (
    <>
      <Modal
        id="modal"
        isOpen={show}
        onAfterClose={() => {
          dispatch(setStopBackScroll(false));
          onClose?.();
        }}
        onAfterOpen={afterOpenModal}
        onRequestClose={closeModal}
        contentLabel="Confirm Modal"
        style={modalStyles}
        className="container-center-horizontal status-open align_center"
      >
        <div className="nft-buyboxmodal mt_0to25vh">
          <div className="nft-buybox-cnt">
            <div className="dialog-header">
              {/* <h3 className="dialog-title">{t("buyNftbox.title")}</h3> */}
              <h3 className="dialog-title">{t("hikaruSale.ticket_modal1")}</h3>
            </div>
            <div className="nft-buybox-items bordernone">
              {boxTicketInfo != null && (
                <div className="nft-buybox-c">
                  <div className="nft-buybox-text">
                    <p className={`ticket ${language === "ja" ? "" : "en"}`}>
                      {t("hikaruSale.ticket_modal2")}
                    </p>
                    <p>{t("buyNftbox.buynftbox_midtext")}</p>
                    <p
                      className={`ticket nft-buyboy-right ${language === "ja" ? "" : "en"
                        }`}
                    >
                      1
                    </p>
                  </div>
                  <div className="nft-buybox-text">
                    <p className={`ticket ${language === "ja" ? "" : "en"}`}>
                      {t("hikaruSale.ticket_period")}
                    </p>
                    <p>{t("buyNftbox.buynftbox_midtext")}</p>
                    {language === "ja" ? (
                      <p className={`ticket ${language === "ja" ? "" : "en"}`}>
                        8/1（火）19:00 ~<br />
                        8/15（火）18:59
                      </p>
                    ) : (
                      <p className={`${language === "ja" ? "" : "en"}`}>
                        2023/8/1 10:00 a.m.(UTC) ~<br />
                        2023/8/15 9:59 a.m.(UTC)
                      </p>
                    )}
                  </div>
                </div>
              )}
              {showError && (
                <div className="dialog-row">
                  <div className="nft_box_error_msg_list">
                    {errorMSG.map((e_code: any, index: number) => (
                      <p key={index}> {t(`errors.${e_code}`)}</p>
                    ))}
                  </div>
                </div>
              )}
              <div className="dialog-row">
                <button className="btn negative" onClick={closeModal}>
                  {t("hikaruSale.ticket_cansel")}
                </button>
                <button
                  className="btn"
                  onClick={handle}
                >
                  {t("hikaruSale.ticket_modal3")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
