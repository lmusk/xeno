import {useState, useEffect} from "react";
import AccountMailConfirm from "@components/organisms/modal/AccountEmailChange";
import AccountAddressChange from "@components/organisms/modal/AccountWalletChange";
import {useAppDispatch, useAppSelector} from "@hook/index";
import {useRouter} from "next/router";
import {useTranslation} from "next-export-i18n";
import {selectCurrentUser, getCardList, selectPaymentCard} from "@redux/slices/userMeSlice";
import AccountCard from "@components/organisms/modal/AccountCard";
import {paymentApi} from "@api/paymentApi";
import {setModalState, setPageLoading} from "@redux/slices/commonSlice";
import {formatExpireDare} from "@constants/utils";

const Settings = () => {
  const dispatch = useAppDispatch();
  const [modalIsOpenChangeEmail, setIsOpenChangeEmail] = useState(false);
  const [modalIsOpenChangeAddress, setIsOpenChangeAddress] = useState(false);
  const [modalIsOpenCard, setIsOpenCard] = useState(false);
  const router = useRouter();
  const paymentCard = useAppSelector(selectPaymentCard);

  const {t} = useTranslation();

  useEffect(() => {
    dispatch(setPageLoading(true));
    dispatch(getCardList()).then(value => dispatch(setPageLoading(false)))
      .catch(reason =>  dispatch(setPageLoading(false)))
  }, [modalIsOpenCard]);

  const {data: user} = useAppSelector(selectCurrentUser);

  const handelDeletePaymentCard = (cardId: string) => {
    dispatch(setPageLoading(true));
    paymentApi.deletePaymentCard({cardId: cardId})
      .then(
      value => {
        dispatch(setPageLoading(false));
        dispatch(getCardList())
        dispatch(
          setModalState({
            type: "success",
            show: true,
            message: t("userMe.credit_card_delete_msg")
          })
        );
      }
    ).catch(reason =>  dispatch(setPageLoading(false)));
  }

  function complete() {
    dispatch(
      setModalState({
        type: "success",
        show: true,
        message: t("userMe.registration_success_msg")
      })
    );
    setIsOpenCard(false)
    dispatch(getCardList())
  }

  return <>
    <div className="container-center-horizontal accountID-bg">
      <div className="account">
        <div className="dialog">
          <div className="dialog-header">
            <div className="white-acount-title">{t("userMe.title")}</div>
          </div>
          <div className="dialog-content block">
            <div className="dialog-section ac-credit ac-mb">
              <div className="dialog-row-action">
                <div className="dialog-label">{t("userMe.email_address")}</div>
                <div className="dialog-label">{user?.email || t("userMe.unregistered")}</div>
              </div>
              <div className="row-btn circle-btn btn-ripple" onClick={() => setIsOpenChangeEmail(true)}>
                <div className="label">{t("userMe.change_btn")}</div>
              </div>
              <AccountMailConfirm initValue={modalIsOpenChangeEmail} onClose={() => setIsOpenChangeEmail(false)}/>
            </div>

            <div className="dialog-section mb8">
              <div className="dialog-row-action">
                <div className="dialog-label">{t("userMe.wallet_address")}</div>
                <div className="dialog-label">{user?.walletAddress || t("userMe.unregistered")}</div>
              </div>
              <div className="row-btn circle-btn btn-ripple" onClick={() => setIsOpenChangeAddress(true)}>
                <div className="label">{t("userMe.change_btn")}</div>
              </div>
              <AccountAddressChange initValue={modalIsOpenChangeAddress}
                                    onClose={() => setIsOpenChangeAddress(false)}/>
            </div>
            <div className="el_notice ac-note-text">
              {t("userMe.change_wallet_notice")}
            </div>
            {paymentCard.data?.map((paymentCard, index) => {
              return <div key={index} className="dialog-section ac-credit mb8">
                <div className="dialog-row-action">
                  <div className="dialog-label">{t("userMe.credit_card_info")}</div>

                  <div className="dialog-label ac-credit-box">
                    <div className="ac-credit-cnt">
                      <p className="ac-credit-text ac-credit-T-first-en">{t("userMe.credit_card_number")}</p>
                      <p className="ac-credit-text ac-credit-T-secon">:</p>
                      <p className="ac-credit-text ac-credit-T-last">{paymentCard.cardNo}</p>
                    </div>
                    <div className="ac-credit-cnt">
                      <p className="ac-credit-text ac-credit-T-first-en">{t("userMe.credit_card_expired_date")}</p>
                      <p className="ac-credit-text ac-credit-T-secon">:</p>
                      <p
                        className="ac-credit-text ac-credit-T-last">{formatExpireDare(paymentCard.expire || '')}</p>
                    </div>
                    <div className="ac-credit-cnt">
                      <p className="ac-credit-text ac-credit-T-first-en">{t("userMe.credit_card_holder")}</p>
                      <p className="ac-credit-text ac-credit-T-secon">:</p>
                      <p className="ac-credit-text ac-credit-T-last">{paymentCard.holderName}</p>
                    </div>
                  </div>
                </div>
                <div className="ac-flex-direction"> 
                  {!paymentCard.cardId && <div className="row-btn circle-btn btn-ripple" onClick={() => setIsOpenCard(true)}>
                    <div className="label">{t("userMe.credit_card_register")}</div>
                  </div>}
                  <AccountCard
                    complete={complete}
                    initValue={modalIsOpenCard}
                    onClose={() => setIsOpenCard(false)}/>
                  {paymentCard.cardId && <div className="row-btn circle-btn btn-ripple negative ac-btn"  onClick={() => handelDeletePaymentCard(paymentCard.cardId)}>
                    <div className="label">{t("userMe.credit_card_delete")}</div>
                  </div>}
                </div>
              </div>
            })}
          </div>
          <div className="dialog-footer">
            <button className="large-btn btn-ripple"
                    onClick={() => router.push("/profile/dashboard")}>{t("userMe.mypage")}</button>
          </div>
        </div>
      </div>
    </div>
  </>;
};

export default Settings;
;
