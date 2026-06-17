import {useForm} from "react-hook-form";
import {useTranslation} from "next-export-i18n";
import {IPaymentMethod} from "@components/molecules/profile/form/PaymentMethodInput";
import { formatPointAmount, MappingToken2WalletDevisions } from "@constants/utils";
import NumberSelect from "@components/molecules/common/NumberSelect";
import {useAppSelector} from "@hook/index";
import {selectLanguage} from "@redux/slices/authSlice";
import { selectMySettings } from "@redux/slices/initialSlice";

export interface Props {
  initValue?: IXenoDepositForm;
  paymentMethod: IPaymentMethod;
  isConfirm: boolean;
  onClose: () => void;

  onSubmit: (data: IXenoDepositForm) => void;
}
export interface IXenoDepositForm {
  amount: number;
  tokenType: string;
}

export default function XenoDepositInput({ initValue, isConfirm = false, paymentMethod, onClose, onSubmit }: Props) {
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);
  const { data: mySettings } = useAppSelector(selectMySettings);

  const form = useForm<IXenoDepositForm>({defaultValues: {...initValue, tokenType: "USDT"}});

  const { watch } = form;
  const tokenType = watch("tokenType") || "USDT"
  const amount = watch("amount") || 0
  const onSubmitForm = (): void => {
    const data = form.getValues();
    onSubmit(data);
  };

  const isBNB = paymentMethod.network?.unit === 'BNB'
  const walletCompanyOfToken = (tokenType: string) => mySettings?.companyWallets
    ?.find(companyWallet => MappingToken2WalletDevisions[tokenType] === companyWallet.division)
    ?.walletAddress || ""

  return <div className="modal lim_custom_modal mt40">
    <div className=" Pbuy-dialog point-m scroll">
      <div className="dialog-header">
        <h3 className="dialog-title ">{t("xenopBuyCrypto.title")}</h3>
      </div>
      <div className="dialog-content Pbuy-dialog-cnt">
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className="Pbuy--first-text">{t("xenopBuyCrypto.selectAmount")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
               <NumberSelect
                 form={form}
                 tokenId={4}
                 name='amount'
                 required={true}
               />
          </div>
        </div>
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className={["Pbuy--first-text", language === "en" ? "-en": ""].join("")}>{t("xenopBuyCrypto.amount")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">

            <p>${formatPointAmount(Number(amount))}</p>
          </div>
        </div>
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className={["Pbuy--first-text", language === "en" ? "-en": ""].join("")}>{t("xenopBuyCrypto.blockchain")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <p>{t("xenopBuyCrypto."+(isBNB?"BNB":"ETH")+"Chain")}</p>
          </div>
        </div>
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className={["Pbuy--first-text", language === "en" ? "-en": ""].join("")}>{t("xenopBuyCrypto.selectTokenType")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <div className="Pbuy-dropdownCnt-long">
              <p>{tokenType}</p>
            </div>
          </div>
        </div>
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className={["Pbuy--first-text", language === "en" ? "-en": ""].join("")}>{t("xenopBuyCrypto.sendAmount")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <p>{formatPointAmount(Number(amount))} {tokenType}</p>
          </div>
        </div>
        <div className="dialog-row Pbuy-row">
          <div className="Pbuy-point-content-min">
            <p className={["Pbuy--first-text", language === "en" ? "-en": ""].join("")}>{t("xenopBuyCrypto.companyAddress")}</p>
            <p>:</p>
          </div>
          <div className="Pbuy-point-content-right">
            <p>{walletCompanyOfToken(tokenType)}</p>
          </div>
        </div>
      </div>
      <div className="dialog-footer Pbuy-footer">
        <div className="dialog-row Pbuy-footerrow">
                   <button className="btn btn-ripple negative pbuy-footer-btn" onClick={onClose}>{t("xenopBuyCrypto.close")}</button>
                   <button className="btn btn-ripple Pbuy-blue pbuy-footer-btn"  onClick={form.handleSubmit(onSubmitForm)}>
                     {language === "ja" && <img className="btn-icon-en" src="/img/frame-icon/icon_marketmoney.png" alt=""/>}
                     {t("xenopBuyCrypto.buy")}
                     {language === "en" && <img className="btn-icon-en" src="/img/frame-icon/icon_marketmoney.png" alt=""/>}
                   </button>
        </div>
      </div>
    </div>
  </div>
}
