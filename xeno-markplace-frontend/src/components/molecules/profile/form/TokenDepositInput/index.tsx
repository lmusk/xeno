import { useForm } from "react-hook-form";
import Select from "@components/molecules/common/FormSelect";
import { useTranslation } from "next-export-i18n";
import { IPaymentMethod } from "@components/molecules/profile/form/PaymentMethodInput";
import { formatAmount, MappingToken2WalletDevisions, networkUnitOf, roundUpNumbers } from "@constants/utils";
import NumberSelect from "@components/molecules/common/NumberSelect";
import BigNumber from "bignumber.js";
import { useAppDispatch, useAppSelector } from "@hook/index";
import {
  getExchangeRateGXEUSD, getExchangeRateUSDJPY, getExchangeRateUXEUSD,
  selectExchangeRateGXEUSD,
  selectExchangeRateUXEUSD,
  selectMySettings
} from "@redux/slices/initialSlice";
import { useEffect } from "react";
import Loading from "@components/organisms/common/Loading";
import { selectLanguage } from "@redux/slices/authSlice";

export interface Props {
  initValue?: ITokenDepositForm;
  paymentMethod: IPaymentMethod;
  onClose: () => void;

  onSubmit: (data: ITokenDepositForm) => void;
}

export interface ITokenDepositForm {
  amount: number;
  tokenType: string;
}

export default function TokenDepositInput({ initValue, paymentMethod, onClose, onSubmit }: Props) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const { data: mySettings } = useAppSelector(selectMySettings);
  const _exchangeRateGXEUSD = useAppSelector(selectExchangeRateGXEUSD);
  const _exchangeRateUXEUSD = useAppSelector(selectExchangeRateUXEUSD);

  const { data: exchangeRateGXEUSD } = _exchangeRateGXEUSD;
  const { data: exchangeRateUXEUSD } = _exchangeRateUXEUSD;
  const language = useAppSelector(selectLanguage);

  const optionBNBs = [
    { value: "GXE", label: t("tokenBuy.gxe") },
    { value: "UXE", label: t("tokenBuy.uxe") }
  ];

  const optionETHs = [
    { value: "GXE", label: t("tokenBuy.gxe") }
  ];

  const isLoading = _exchangeRateGXEUSD.loading || _exchangeRateUXEUSD.loading;
  useEffect(() => {
    dispatch(getExchangeRateGXEUSD());
    dispatch(getExchangeRateUXEUSD());
    dispatch(getExchangeRateUSDJPY());
  }, []);

  const form = useForm<ITokenDepositForm>({ defaultValues: { ...initValue } });

  const { watch } = form;

  const amount = watch("amount") || 0;
  const tokenType = watch("tokenType");
  const tokenId = tokenType ? (tokenType === "GXE" ? 1 : 2) : 0;
  const pointValue = (token: string) => mySettings?.pointValues?.find(pointValue => pointValue.tokenCode === token)?.value || 0;

  const exchangeRate = (token: string) => (token === "GXE" ? exchangeRateGXEUSD?.rate : exchangeRateUXEUSD?.rate) || 0.01;
  const priceToken = (token: string) => roundUpNumbers(1, 0.01, BigNumber(pointValue(token)).div(exchangeRate(token)).toNumber(), BigNumber);

  const amountToken = () => roundUpNumbers(1, 0.01, BigNumber(priceToken(tokenType)).multipliedBy(amount).toNumber(), BigNumber);

  const networkUnit = networkUnitOf(paymentMethod.network?.networkId || 2);

  const onSubmitForm = (): void => {
    const data = form.getValues();
    onSubmit({ ...data, amount: amountToken() });
  };
  const isBNB = networkUnit === "BNB";

  const walletCompanyOfToken = (tokenType: string) => mySettings?.companyWallets
    ?.find(companyWallet => MappingToken2WalletDevisions[tokenType] === companyWallet.division)
    ?.walletAddress || ""

  return <>
    {isLoading && <Loading />}
    {!isLoading && <div className="modal Pbuyscroll">
      <div className="Pbuy-dialog scroll">
        <div className="Pbuy-header">
          <h2 className="header-title Pbuy-header-title">{t("tokenBuy.title")}</h2>
          <div className="Pbuy-header-line"></div>
        </div>
        <div className="dialog-content Pbuy-dialog-cnt gap16">
          <div className="dialog-row Pbuy-row">
            <div className="Pbuy-point-content-min">
              <p className={`Point-first-text ${language}`}>{t("tokenBuy.selectTokenType")}</p>
              <p>:</p>
            </div>
            <div className="Pbuy-point-content-right">
              <div className="Pbuy-dropdownCnt-long">
                <Select
                  form={form}
                  options={isBNB ? optionBNBs : optionETHs}
                  required={true}
                  defaultValue={'GXE'}
                  placeholder={`${t("tokenBuy.gxe")}/${t("tokenBuy.uxe")}`}
                  name="tokenType"
                />
              </div>
            </div>
          </div>
          <div className="dialog-row Pbuy-row">
            <div className="Pbuy-point-content-min">
              {language === "en" && <p
                className={`Point-first-text f12 ${language}`}>{t("tokenBuy.oneCoinTitle")} 1{tokenType === "GXE" ? `G coin` : `U coin`}</p>}
              {language === "ja" &&
                <p className={`Point-first-text f12 ${language}`}>1{tokenType === "GXE" ? `G` : `U`} {t("tokenBuy.oneCoinTitle")}</p>}
              <p>:</p>
            </div>
            <div className="Pbuy-point-content-right">
              <p>{formatAmount(priceToken(tokenType))} {tokenType}</p>
            </div>
          </div>
          <div className="dialog-row Pbuy-row">
            <div className="Pbuy-point-content-min">
              <p className={`Point-first-text f12 ${language}`}>{t("tokenBuy.selectAmount")}</p>
              <p>:</p>
            </div>
            <div className="Pbuy-point-content-right">
              <NumberSelect
                form={form}
                tokenId={tokenId}
                name="amount"
                required={true}
              />
            </div>
          </div>
          <div className="Pbuy-col p14">
            <p className={language}>{t("tokenBuy.buy_col")}</p>
          </div>
          <div className="dialog-row Pbuy-row">
            <div className="Pbuy-point-content-min">
              <p className={`Pbuy--first-text f12 ${language}`}>{t("tokenBuy.uxe_deposit")}</p>
              <p>:</p>
            </div>
            <div className="Pbuy-point-content-right">
              <p>{formatAmount(amountToken())} {tokenType}</p>
            </div>
          </div>
          <div className="dialog-row Pbuy-row">
            <div className="Pbuy-point-content-min">
              <p className={`Pbuy--first-text f12 ${language}`}>{t("tokenBuy.blockchain")}</p>
              <p>:</p>
            </div>
            <div className="Pbuy-point-content-right">
              <p className={language}>{t("xenopBuyCrypto." + (isBNB ? "BNB" : "ETH") + "Chain")}</p>
            </div>
          </div>
          <div className="dialog-row Pbuy-row">
            <div className="Pbuy-point-content-min">
              <p className={`Pbuy--first-text f12 ${language}`}>{t("tokenBuy.companyAddress")}</p>
              <p>:</p>
            </div>
            <div className="Pbuy-point-content-right">
              <p>{walletCompanyOfToken(tokenType)}</p>
            </div>
          </div>
          <div className="Pbuy-col p14">
            <p className={language}>{t("tokenBuy.note1")}</p>
          </div>
        </div>
        <div className="dialog-footer Pbuy-footer">
          <div className="dialog-row Pbuy-footerrow">
            <button className="btn btn-ripple negative pbuy-footer-btn" onClick={onClose}>{t("tokenBuy.close")}</button>
            <button className="btn btn-ripple pbuy-footer-btn" onClick={form.handleSubmit(onSubmitForm)}>
              {language === "en" &&
                <>
                  {t("tokenBuy.buy")}
                  {tokenType === "GXE" && <img className="btn-icon-en" src="/img/point/gxep.png" alt="" />}
                  {tokenType === "UXE" && <img className="btn-icon-en" src="/img/point/uxep.png" alt="" />}
                </>
              }
              {language === "ja" &&
                <>
                  {tokenType === "GXE" && <img className="btn-icon" src="/img/point/gxep.png" alt="" />}
                  {tokenType === "UXE" && <img className="btn-icon" src="/img/point/uxep.png" alt="" />}
                  {t("tokenBuy.buy")}
                </>
              }
            </button>
          </div>
        </div>
      </div>
    </div>}
  </>;
}
