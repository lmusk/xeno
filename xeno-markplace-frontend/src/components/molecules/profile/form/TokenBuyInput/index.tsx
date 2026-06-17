import {useForm} from "react-hook-form";
import Select from "@components/molecules/common/FormSelect";
import {useTranslation} from "next-export-i18n";
import {
  selectExchangeRateUSDJPY,
  selectMySettings
} from "@redux/slices/initialSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import BigNumber from "bignumber.js";
import { formatAmount, roundUpNumbers, TokenTypes } from "@constants/utils";
import NumberSelect from "@components/molecules/common/NumberSelect";
import {selectLanguage} from "@redux/slices/authSlice";
import { setModalState } from "@redux/slices/commonSlice";

export interface Props {
  initValue?: ITokenBuyForm;
  onClose: () => void;

  onSubmit: (data: ITokenBuyForm) => void;
}

export interface ITokenBuyForm {
  amount: number;
  tokenType: string;
  sale: number;
  amountUSD: number;
  amountJPY: number;
}

export default function TokenBuyInput({initValue, onClose, onSubmit}: Props) {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();

  const form = useForm<ITokenBuyForm>({defaultValues: {...initValue}});

  const {data: exchangeRateUSDJPY} = useAppSelector(selectExchangeRateUSDJPY);
  const mySettings = useAppSelector(selectMySettings);

  const {watch} = form;

  const amount = watch("amount") || 0;
  const tokenType = watch("tokenType");
  const tokenId = tokenType ? (tokenType === "GXE" ? 1 : 2) : 0;
  const language = useAppSelector(selectLanguage);

  const pointValue = (token: string) => mySettings.data?.pointValues?.find(pointValue => pointValue.tokenCode === token)?.value || 0;
  const feeTransaction = () => mySettings.data?.tokenPurchaseFees
    ?.find(tokenPurchaseFee => tokenPurchaseFee.tokenId === TokenTypes[tokenType])
    ?.purchaseFee || 0;

  const amountUSD = BigNumber(pointValue(tokenType)).multipliedBy(amount);

  const feeAmountUSD = BigNumber(pointValue(tokenType)).multipliedBy(amount).multipliedBy(feeTransaction()).div(100);

  const purchaseAmountUSD = () => roundUpNumbers(1, 0.01, amountUSD.plus(feeAmountUSD).toNumber(), BigNumber);

  const purchaseAmountJPY = () => roundUpNumbers(1, 1, amountUSD.plus(feeAmountUSD).multipliedBy(exchangeRateUSDJPY?.rate ?? 0).toNumber(), BigNumber);
  const onSubmitForm = (): void => {
    const data = form.getValues();
    if (purchaseAmountJPY() >= (process.env.NEXT_PUBLIC_CREDIT_LIMIT || 10000000)) {
      dispatch(setModalState({type: "error", show: true, message: t('errors.credit_limit')}));
    } else {
      onSubmit({
        ...data,
        amountJPY: purchaseAmountJPY(),
        amountUSD: purchaseAmountUSD()
      });
    }
  };

  return <div className="modal">
    <div className="Pbuy-dialog scroll">
      <div className="Pbuy-header">
        <h2 className="header-title Pbuy-header-title">{t("tokenBuy.title")}</h2>
        <div className="Pbuy-header-line"></div>
      </div>
      <div className="dialog-content Pbuy-dialog-cnt gap16">
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className={`Point-first-text f15 ${language}`}>{t("tokenBuy.selectTokenType")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <div className="Pbuy-dropdownCnt-long">
              <Select
                form={form}
                options={[
                  {value: "GXE", label: t("tokenBuy.gxe")},
                  {value: "UXE", label: t("tokenBuy.uxe")}
                ]}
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
            <p className={`Point-first-text f15 ${language}`}>{t("tokenBuy.selectAmount")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <div className="Pbuy-dropdownCnt-long">
              <NumberSelect
                form={form}
                tokenId={tokenId}
                name="amount"
                required={t("tokenBuy.amount_required")}
              />
            </div>
          </div>
        </div>        
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className={`Point-first-text f15 ${language}`}>{t("tokenBuy.amountUSD")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <p>$ {formatAmount(purchaseAmountUSD())} ({formatAmount(purchaseAmountJPY() ?? 0)} 円)</p>
          </div>
        </div>
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className={`Point-first-text f15 ${language}`}>{t("tokenBuy.fee")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <p>{feeTransaction()} %</p>
          </div>
        </div>
        <div className="Pbuy-col">
          <p className={language}>{t("tokenBuy.note1")}</p>
        </div>
      </div>
      <div className="dialog-footer Pbuy-footer">
        <div className="dialog-row Pbuy-footerrow">
          <button className="btn btn-ripple negative pbuy-footer-btn"
                  onClick={onClose}>{t("tokenBuy.close")}
          </button>
          <button className="btn btn-ripple"
                  onClick={form.handleSubmit(onSubmitForm)}>
            {language === 'en' &&
              <>
                {t("tokenBuy.buy")}
                {tokenType === "GXE" && <img className="btn-icon-en" src="/img/point/gxep.png" alt=""/>}
                {tokenType === "UXE" && <img className="btn-icon-en" src="/img/point/uxep.png" alt=""/>}
              </>
            }
            {language === 'ja' &&
              <>
                {tokenType === "GXE" && <img className="btn-icon" src="/img/point/gxep.png" alt=""/>}
                {tokenType === "UXE" && <img className="btn-icon" src="/img/point/uxep.png" alt=""/>}
                {t("tokenBuy.buy")}
              </>
            }
          </button>
        </div>
      </div>
    </div>
  </div>
}
