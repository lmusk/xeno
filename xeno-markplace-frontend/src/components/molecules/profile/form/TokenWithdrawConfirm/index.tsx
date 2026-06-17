import { ITokenWithdrawForm } from "@components/molecules/profile/form/TokenWithdrawInput";
import { useTranslation } from "next-export-i18n";
import { formatPointAmount, networkUnitOf } from "@constants/utils";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { getExchangeRateUXEUSD, selectExchangeRateUXEUSD, selectMySettings } from "@redux/slices/initialSlice";
import { useEffect } from "react";
import BigNumber from "bignumber.js";
import { ScaleLoader } from "react-spinners";

export interface Props {
  initValue: ITokenWithdrawForm;
  onClose: () => void;

  onSubmit: (data: ITokenWithdrawForm) => void;
}

export default function TokenWithdrawConfirm({ initValue, onClose, onSubmit }: Props) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const mySettings = useAppSelector(selectMySettings);

  const uxeUSD = useAppSelector(selectExchangeRateUXEUSD);
  useEffect(() => {
    dispatch(getExchangeRateUXEUSD());
  }, []);
  const pointValue = (token: string) => mySettings.data?.pointValues?.find(pointValue => pointValue.tokenCode === token)?.value || 0;
  const tokenAmount = () : number => uxeUSD.data?.rate
    ? Number(new BigNumber(pointValue("UXE") * initValue.pointAmount / uxeUSD.data?.rate)
      .toFixed(2, BigNumber.ROUND_DOWN)) : 0
  const onSubmitForm = (): void => {
    onSubmit({...initValue, tokenAmount: tokenAmount()});
  };

  const { pointAmount, fee, tokenType, toAddress, networkId } = initValue;
  const networkUnit = networkUnitOf(networkId);

  return <div className="modal lim_custom_modal hh">
    <div className="dialog">
      <div className="dialog-header">
        <h3 className="dialog-title">{t("withdrawTokenConfirm.title")}</h3>
      </div>
      {uxeUSD.loading && <ScaleLoader color="#3f5bc5" height={60} width={8} />}
      {!uxeUSD.loading && <><div className="dialog-row PWCrow">
        <div className="PWCpoint-content">
          <p className="PWC-big-text">{formatPointAmount(tokenAmount())} UXE</p>
        </div>
      </div>
      <div className="dialog-row PWCrow">
        <div className="PWCpoint-content-min">
          <p className="PW-first-text">{t("withdrawToken." + tokenType + "Coin")}</p>
          <p>:</p>
        </div>
        <div className="PWCpoint-content-right">
          {tokenType === "GXE" && <img className="btn-icon" src="/img/point/gxep.png" alt=""/>}
          {tokenType === "UXE" && <img className="btn-icon" src="/img/point/uxep.png" alt=""/>}
          <p>{pointAmount} </p>
        </div>
      </div>
      <div className="dialog-row PWCrow">
        <div className="PWCpoint-content-min">
          <p className="PWC-first-text en">{t("withdrawTokenConfirm.toAddress")}</p>
          <p>:</p>
        </div>
        <div className="PWCpoint-content-right">
          <p>{toAddress}</p>
        </div>
      </div>
      <div className="dialog-row PWCrow">
        <div className="PWCpoint-content-min">
          <p className="PWC-first-text en">{t("withdrawTokenConfirm.network")}</p>
          <p>:</p>
        </div>
        <div className="PWCpoint-content-right">
          <p>{t("withdrawToken." + networkUnit + "Chain")}</p>
        </div>
      </div>
      <div className="dialog-row PWCrow">
        <div className="PWCpoint-content-min en">
          <p className="PWC-first-text">{t("withdrawTokenConfirm.fee")}</p>
          <p>:</p>
        </div>
        <div className="PWCpoint-content-right">
          {tokenType === "GXE" && <img className="btn-icon" src="/img/point/gxep.png" alt=""/>}
          {tokenType === "UXE" && <img className="btn-icon" src="/img/point/uxep.png" alt=""/>}
          <p>{fee}</p>
        </div>
      </div>
      <div className="dialog-footer PWCfooter">
        <div className="dialog-row PWCfooterrow">
          <button id="modal-open" className="btn negative btn-ripple"
                  onClick={onClose}>{t("withdrawTokenConfirm.close")}</button>
          <button className="btn btn-ripple" onClick={onSubmitForm}>{t("withdrawTokenConfirm.confirm")}</button>
        </div>
      </div>
      </>}
    </div>
  </div>;
}
