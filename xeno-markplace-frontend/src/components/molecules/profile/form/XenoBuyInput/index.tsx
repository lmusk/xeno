import { useForm } from "react-hook-form";
import { useTranslation } from "next-export-i18n";
import { selectExchangeRateUSDJPY, selectMySettings } from "@redux/slices/initialSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import BigNumber from "bignumber.js";
import { formatAmount, roundUpNumbers, TokenTypes } from "@constants/utils";
import NumberSelect from "@components/molecules/common/NumberSelect";
import { setModalState } from "@redux/slices/commonSlice"; 

export interface Props {
  initValue?: IXenoBuyForm;
  onClose: () => void;

  onSubmit: (data: IXenoBuyForm) => void;
}

export interface IXenoBuyForm {
  amount: number;
  tokenId: number;
  sale: number;
  amountUSD: number;
  amountJPY: number;
}

export default function XenoBuyInput({ initValue, onClose, onSubmit }: Props) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const { data: mySettings } = useAppSelector(selectMySettings);

  

  const form = useForm<IXenoBuyForm>({ defaultValues: { ...initValue } });

  const { data: exchangeRateUSDJPY } = useAppSelector(selectExchangeRateUSDJPY);

  const { watch } = form;

  const amount = watch("amount") || 0;

  const feeTransaction = () => mySettings?.tokenPurchaseFees
    ?.find(tokenPurchaseFee => tokenPurchaseFee.tokenId === TokenTypes.EPOp)
    ?.purchaseFee || 0;

  const feeMarketMoneyTransaction = () => mySettings?.tokenPurchaseFees
    ?.find(tokenPurchaseFee => tokenPurchaseFee.tokenId === 4)
    ?.purchaseFee || 0;

  const amountUSD = BigNumber(amount);

  const feeAmountUSD = BigNumber(amount).multipliedBy(feeTransaction()).div(100);

  const purchaseAmountUSD = () => roundUpNumbers(1, 0.01, amountUSD.plus(feeAmountUSD).toNumber(), BigNumber);
  const purchaseAmountJPY = () => roundUpNumbers(1, 1, amountUSD.plus(feeAmountUSD).multipliedBy(exchangeRateUSDJPY?.rate ?? 0).toNumber(), BigNumber);

  const onSubmitForm = (): void => {
    const data = form.getValues();
    if (purchaseAmountJPY() >= (process.env.NEXT_PUBLIC_CREDIT_LIMIT || 10000000)) {
      dispatch(setModalState({type: "error", show: true, message: t('errors.credit_limit')}));
    } else {
      onSubmit({
        ...data,
        tokenId: TokenTypes.EPOp,
        amountJPY: purchaseAmountJPY(),
        amountUSD: purchaseAmountUSD()
      });
    }
  };

  return <div className="modal lim_custom_modal">

    <div className=" Pbuy-dialog scroll">
      <div className="dialog-header">
        <h3 className="dialog-title ">{t("xenopBuy.title")}</h3>
      </div>
      <div className="dialog-content Pbuy-dialog-cnt gap16">
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className="Pbuy--first-text">{t("xenopBuy.selectAmount")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <NumberSelect
              form={form}
              tokenId={4}
              name="amount"
              required={true}
            />
          </div>
        </div>
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className="Point-first-text">{t("xenopBuy.amount")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <p>$ {formatAmount(purchaseAmountUSD())} ({formatAmount(purchaseAmountJPY() ?? 0)} 円)</p>
          </div>
        </div>
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className="Point-first-text">{t("xenopBuy.fee")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <p>{feeMarketMoneyTransaction()} %</p>
          </div>
        </div>
      </div>
      <div className="dialog-footer Pbuy-footer">
        <div className="dialog-row Pbuy-footerrow">
          <button className="btn btn-ripple negative pbuy-footer-btn" onClick={onClose}>{t("xenopBuy.close")}</button>
          <button className="btn btn-ripple Pbuy-blue pbuy-footer-btn" onClick={form.handleSubmit(onSubmitForm)}>
            <img className="btn-icon" src="/img/frame-icon/icon_marketmoney.png" alt="" />
            {t("xenopBuy.buy")}</button>
        </div>
      </div>
    </div>
  </div>;
}
