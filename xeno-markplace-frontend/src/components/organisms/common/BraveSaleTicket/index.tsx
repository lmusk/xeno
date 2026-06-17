import { useEffect, useState } from "react";
import EntryStep from "@components/organisms/modal/EntryModal";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import { selectAuthToken } from "@redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import UseTicketConfirm from "@components/organisms/modal/UseTicket";
import { getTickets, selectTickets } from "@redux/slices/ticketSlice";
import { useTranslation } from "next-export-i18n";
import { useSelector } from "react-redux";
import { getSaleTerm } from "../../../../functions/isSaleTerm";

export interface Props {
  // item: TicketInfo;
  initValue: boolean;
  onClose: () => void;
}

const BraveSaleTicket = ({ initValue, onClose }: Props) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const [modalIsUseTicket, setIsUseTicket] = useState(initValue);
  const isConnected = !!useAppSelector(selectAuthToken);
  const ticketBalance = useAppSelector(selectTickets);
  const [showError, setShowError] = useState(false);
  const [errorMSG, setErrorMSG] = useState<string[]>([]);
  const isLoggedIn = useSelector(selectAuthToken);
  let saleTerm = getSaleTerm()


  useEffect(() => {
    dispatch(getTickets({ ticketId: 1 }));
  }, [isLoggedIn]);

  function closeModal() {
    setIsUseTicket(false);
    setErrorMSG([]);
    setShowError(false);
  }

  return (
    <>
      {/* <dl className="ticket_ttl_time">
        <dt>{t("hikaruSale.ticket_period")}</dt>
        <dd>
          <time>
            <span className="info-plate__year">{t("hikaruSale.sale_start")}</span>
          </time>
          <time>
            <span className="info-plate__year">{t("hikaruSale.sale_end")}</span>
          </time>
        </dd>
      </dl> */}
      <button
        className={`buy_btn ${!saleTerm && "disable"}`}
        onClick={() => {
          if(!saleTerm) return false;
          if (isConnected) {
            setIsUseTicket(true);
          } else {
            dispatch(
              openAppModal({
                children: (
                  <EntryStep
                    onClose={() => {
                      dispatch(closeAppModal());
                      onClose();
                    }}
                  />
                ),
                requestOpen: "BuyAction",
                classWrapper: "login-out",
              })
            );
          }
        }}
      >
        {t("hikaruSale.draw_a_ticket")}
      </button>
      {/* <p className="ticket_limit">
        {!saleTerm && t("hikaruSale.tickets_end_txt")}
        {saleTerm && t("hikaruSale.number_of_tickets_owned")}
        {saleTerm && <span>{isConnected ? ticketBalance.data?.balance : "0"}</span>}
        {saleTerm && t("hikaruSale.ticket")}
      </p> */}
      <p className="sale_notice" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket_text1") }} />
      {/* {!isConnected && <p className="tiocketNotice">{t("hikaruSale.ticket_mypage")}<span onClick={() => {
        dispatch(
          openAppModal({
            children: (
              <EntryStep
                onClose={() => {
                  dispatch(closeAppModal());
                  onClose();
                }}
              />
            ),
            requestOpen: "BuyAction",
            classWrapper: "login-out",
          })
        );
      }}> {t("hikaruSale.ticket_login")} </span>{t("hikaruSale.ticket_login2")}</p>} */}
      {/* <p>※チケットの所持枚数はマイページにログインすると表示されます</p> */}
      <UseTicketConfirm initValue={modalIsUseTicket} onClose={closeModal} />
    </>
  );
};

export default BraveSaleTicket;
