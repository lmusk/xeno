import { formatPointAmount, networkOfToken, roundUpNumbers, TokenTypes } from "@constants/utils";
import {useTranslation} from "next-export-i18n";
import React, {useEffect, useState} from "react";
import Dropdown from "@components/atoms/Dropdown";
import {IPaymentMethod} from "@components/molecules/profile/form/PaymentMethodInput";
import { getTokens, selectTokens } from "@redux/slices/tokenSlice";
import {useAppDispatch, useAppSelector} from "@hook/index";
import BigNumber from "bignumber.js";
import { selectLanguage } from "@redux/slices/authSlice";
import { setModalState, setStopBackScroll } from "@redux/slices/commonSlice";
import { selectExchangeRateUSDJPY, selectMySettings } from "@redux/slices/initialSlice";
import useInterval from "@hook/useInterval";
import { isMobile } from "react-device-detect";
import { selectCurrentUser } from "@redux/slices/userMeSlice";

export interface Props {

  initValue: {
    imageUri?: string,
    serialId?: string,
    sellingPrice: number
    saleFlag?:boolean
  };
  disableSubmit: boolean;
  onClose?: () => void;
  onSubmit: () => void;
  onPurchase: (data: any) => void;
}

interface Window {
  ethereum: any
}
declare var window: Window

const AddPointForm = ({ initValue, disableSubmit = false, onClose, onPurchase, onSubmit }: Props) => {
  const [paymentMethod, setPaymentMethod] = useState<IPaymentMethod>();
  const { t } = useTranslation();
  const networkETH_USDT = networkOfToken(1, "USDT");
  const networkBSC_USDT = networkOfToken(2, "USDT");
  const dispatch = useAppDispatch();
  const tokens = useAppSelector(selectTokens);
  const language = useAppSelector(selectLanguage);
  const exchangeRateUSDJPY = useAppSelector(selectExchangeRateUSDJPY);
  const { data: mySettings } = useAppSelector(selectMySettings);
  const currentUser = useAppSelector(selectCurrentUser);

  const missEPOp = () => {
    const sellingPrice = BigNumber(initValue.sellingPrice)
    const amount = tokens.data?.find(item => item.id === 4)?.totalAmount || 0
    return (sellingPrice.minus(amount)).toNumber();
  }
  const feeTransaction = () => mySettings?.tokenPurchaseFees
    ?.find((tokenPurchaseFee: any) => tokenPurchaseFee.tokenId === TokenTypes.EPOp)
    ?.purchaseFee || 0;

  const submit = () => {
    if (paymentMethod?.method === "CREDIT" && roundUpNumbers(1, 1,
      BigNumber(exchangeRateUSDJPY.data?.rate ?? 0).multipliedBy(missEPOp())
        .plus(BigNumber(exchangeRateUSDJPY.data?.rate ?? 0)
          .multipliedBy(missEPOp())
          .multipliedBy(feeTransaction())
          .div(100))
        .toNumber()
      , BigNumber) >= Number((process.env.NEXT_PUBLIC_CREDIT_LIMIT || 10000000))) {
      dispatch(setModalState({type: "error", show: true, message: t('errors.credit_limit')}));
    } else {
      onPurchase(paymentMethod)
    }
  };

  useEffect(()=>{
    if(!tokens.loading){
      dispatch(getTokens());
    }
  }, [tokens.loading])

  const isMetaMask = typeof window.ethereum !== 'undefined';
  let options:{label: string,value: string}[] = [
    {
      label: "addPointConfirm.payment_method_bsc_usdt",
      value: "CRYPTO_BSC_USDT"
    },
    {
      label: "addPointConfirm.payment_method_eth_usdt",
      value: "CRYPTO_ETH_USDT"
    }
  ]

  // TODO:　 DBのホワイトリストから算出したデータを入れる
  const hasCardUseLicense = currentUser.data?.creditValidFlag

  if(!(isMobile && isMetaMask) && hasCardUseLicense){
    options.unshift(
      {
        label: "addPointConfirm.payment_method_credit_card",
        value: "CREDIT"
      }
    )
  }

    return <div className="dialog m">
    <div className="dialog-content">
      <div className="dialog-section">
        <div className="addP-cnt">
          <div className="plate-info-left">
            {initValue.serialId && <p>ID:{initValue.serialId}</p>}
            {initValue.imageUri && <div className="addp-card-box">
              <img className="adp-plate"
                   src={initValue.imageUri} />
            </div>}
          </div>
          <div className="addP-inputs">
            <div className="addP-flex">
              <p className={`addP-first m ${language}`}>{t("addPointConfirm.buy_text")}</p>
              <p className="addP-secon">:</p>
              <div className="addP-acodion">
                <Dropdown
                  template="Dropdown"
                  onChange={(value) => {
                    switch (value) {
                      case "CREDIT":
                        setPaymentMethod({ method: value });
                        return;
                      case "CRYPTO_BSC_USDT":
                        setPaymentMethod({ method: "CRYPTO", network: networkBSC_USDT });
                        return;
                      case "CRYPTO_ETH_USDT":
                        setPaymentMethod({ method: "CRYPTO", network: networkETH_USDT });
                        return;
                    }
                  }}
                  options={options}
                />
              </div>
            </div>
            <div className="addP-flex">
              <p className={`addP-first m ${language}`}>{t("addPointConfirm.epoch_point")}</p>
              <p className="addP-secon">:</p>
              <img className="btn-icon" src="/img/frame-icon/icon_marketmoney.png" alt=""/>
                <p className="">{formatPointAmount(missEPOp())}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="dialog-footer">
        <div className="dialog-row center">
          <button className="btn negative" onClick={()=>{onClose?.(); dispatch(setStopBackScroll(false));}}>{t("addPointConfirm.btn_cancel")}</button>
          <button disabled={disableSubmit} className={["btn" ,disableSubmit ? "negative" : ""].join(" ")} onClick={submit}>
            {language === 'en' &&
              <>
                {t("addPointConfirm.btnPaymentMethod")}
                <img className="btn-icon-en" src="/img/frame-icon/icon_marketmoney.png" alt=""/>
              </>
            }
            {language === 'ja' &&
              <>
              <img className="btn-icon" src="/img/frame-icon/icon_marketmoney.png" alt=""/>
                {t("addPointConfirm.btnPaymentMethod")}
              </>
            }
          </button>
        </div>
      </div>
    </div>
  </div>
};

export default AddPointForm;
