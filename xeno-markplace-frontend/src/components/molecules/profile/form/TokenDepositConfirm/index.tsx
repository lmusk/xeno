import {useTranslation} from "next-export-i18n";

export interface ITokenDepositConfirm {
  toAddress: string,
  sourceAddress: string,
  tokenType: string,
  amount: number,
  networkName: string,
}
export interface Props {
  initValue: ITokenDepositConfirm;
  onConfirm: (data: ITokenDepositConfirm) => void;
  onClose: () => void;
}

export default function TokenDepositConfirm({ initValue, onConfirm, onClose }: Props) {
  const { t } = useTranslation();

  const onSubmit = async () => {
    onConfirm(initValue);
  };

  const { amount, tokenType, sourceAddress, networkName } = initValue;

  return  <div className="point-buy modal">
    <div className="point-deposit-confirm">
      <div className="dialog PDC-dialog">

        <div className="dialog-header">
          <h1>{t("depositTokenConfirm.title")}</h1>
        </div>
        <div className="dialog-content">
          <div className="dialog-section center PDC-center">
            <div className="dialog-col center PDC-col">
              <p className="center PDC-text-num">{amount} {tokenType}</p>
              <p className="center PDC-text">{t("depositTokenConfirm.question")}</p>
            </div>
            <div className="dialog-col PDC-col">
              <div className="dialog-row PDC-row">
                <p className="cell PDC-cell">{t("depositTokenConfirm.sourceAddress")}：</p>
                <p
                  className="area-width PDC-area-width">{sourceAddress}</p>
              </div>
              <div className="dialog-row PDC-row">
                <p className="cell PDC-cell">{t("depositTokenConfirm.network")}：</p>
                <p className="area-width PDC-area-width">{networkName}</p>
              </div>
              <div className="PDC-red-text">
                <p className="center PDC-red-nowrap">{t("depositTokenConfirm.PDC1")}</p>
                <p className="center PDC-red">{t("depositTokenConfirm.PDC2")}</p>
                <p className="center PDC-red-nowrap">{t("depositTokenConfirm.PDC3")}</p>
                <p className="center PDC-red">{t("depositTokenConfirm.PDC4")}</p>
              </div>
            </div>
            <div className="dialog-footer PDC-footer">
              <div className="dialog-row center PDC-footer-row">
                <button className="btn PDC-Button negative" onClick={onClose}>{t("depositTokenConfirm.cancel")}</button>
                <button className="btn PDC-Button PDC-button-blue"
                        onClick={onSubmit}>{t("depositTokenConfirm.confirm")}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>;
}
