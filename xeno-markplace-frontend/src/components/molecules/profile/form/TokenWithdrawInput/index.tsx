import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { getTokens, selectTokens } from "@redux/slices/tokenSlice";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "next-export-i18n";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import { getMySettings, selectMySettings } from "@redux/slices/initialSlice";
import { handleNumberOnlyInput, networkOfToken, networkUnitOf } from "@constants/utils";
import BigNumber from "bignumber.js";
import { selectLanguage } from "@redux/slices/authSlice";
import PageLoading from "@components/organisms/common/PageLoading";

export interface Props {
  onClose: () => void;

  onSubmit: (data: ITokenWithdrawForm) => void;
}

export interface ITokenWithdrawForm {
  pointAmount: number;
  tokenAmount: number;
  tokenType: string;
  tokenId: number;
  toAddress: string;
  networkId: number;
  networkName: string;
  fee: number;
}

export default function TokenWithdrawInput({ onClose, onSubmit }: Props) {
  const currentUser = useAppSelector(selectCurrentUser);
  const mySettings = useAppSelector(selectMySettings);
  const dispatch = useAppDispatch();

  const { data: tokens } = useAppSelector(selectTokens);
  const tokenGXE = tokens?.find(item => item.tokenCode === "GXE");
  const tokenUXE = tokens?.find(item => item.tokenCode === "UXE");
  const [token, setToken] = useState(tokenGXE);
  const [commissionFee, setCommissionFee] = useState<number>(0);
  const language = useAppSelector(selectLanguage);

  const { t } = useTranslation();
  const schema = yup.object().shape({
    amount: yup
      .number()
      .typeError(t("withdrawToken.validNumber"))
      .min(1, t("withdrawToken.minAmount"))
      .max(token?.totalAmount || 0, t("withdrawToken.maxAmount") + " " + (token?.totalAmount || 0)),
    networkId: yup
      .string()
      .typeError(t("withdrawToken.validateNetworkId"))
  });

  const form = useForm<ITokenWithdrawForm>({
    defaultValues: {
      "pointAmount": 0,
      "tokenType": "UXE",
      "networkId": 2
    },
    mode: "onChange",
    shouldFocusError: true,
    reValidateMode: "onChange",
    resolver: yupResolver(schema)
  });

  const {
    handleSubmit,
    register,
    getValues,
    setValue,
    formState: { errors },
    watch
  } = form;

  const watchTokenType = watch("tokenType");
  const watchNetworkId = watch("networkId");

  useEffect(() => {
    dispatch(getMySettings())
    dispatch(getTokens())
  }, [])

  useEffect(() => {
    switch (watchTokenType) {
      case "GXE": {
        setToken(tokenGXE);
        break;
      }
      case "UXE": {
        setToken(tokenUXE);
        break;
      }
      default: {
        setToken(findToken(watchTokenType));
      }
    }
  }, [watchTokenType]);

  const findToken = (tokenType: string) => {
    return tokens?.find(item => item.tokenCode === tokenType);
  };
  const onSubmitForm = (): void => {
    const data = getValues();
    if(!data.pointAmount || data.pointAmount == 0 || data.pointAmount > (token?.earnAmount || 0)) return
    onSubmit({
      ...data,
      toAddress: currentUser.data?.walletAddress || "",
      tokenId: token?.id || 0
    });
  };
  const networkUnit = networkUnitOf(watchNetworkId);

  const commission = () => {
    if (!getValues().pointAmount || getValues().pointAmount == 0) {
      setValue("fee", 0);
      setCommissionFee(0);
      return;
    }

    const tokenType = getValues().tokenType;
    const network = networkOfToken(watchNetworkId, tokenType);
    const dataToken = mySettings.data && mySettings.data.tokenWithdrawFees && mySettings.data.tokenWithdrawFees.find(value => value.networkId === Number(network?.chainId || 0) && value.tokenCode === tokenType);
    let _commissionFee = 0
    if (dataToken?.feeType === "FIXED_VALUE") {
      const tokenWithdrawFee = dataToken?.value || 0;
      _commissionFee = BigNumber(tokenWithdrawFee).toNumber();
    }

    if (dataToken?.feeType === "PERCENTAGE") {
      const tokenWithdrawFeePercent = dataToken?.value || 0;
      const additionalFixedValue = dataToken?.additionalFixedValue || 0;
      _commissionFee = BigNumber(getValues().pointAmount).multipliedBy(tokenWithdrawFeePercent).div(100).plus(additionalFixedValue)
        .toNumber();
    }
    setCommissionFee(_commissionFee)
    setValue("fee", Number.isNaN(_commissionFee) ? 0 : _commissionFee);
  };

  if(mySettings.loading) return <PageLoading/>

  return <div className="modal modal-origin">
    <div className="point-withdraw dialog">
      <div className="dialog-header">
        <h3 className={`dialog-title ${language}`}>{t("withdrawToken.title")}</h3>
      </div>
      {token && <div className="dialog-row PWrow">
        <div className="PWpoint-content-min">
          <p className={`PW-first-text Pleft f13 ${language}`}>{t("withdrawToken." + token.tokenCode + "Coin")}</p>
          <p>:</p>
        </div>
        <div className="PWpoint-content-right">
          {token.tokenCode === "GXE" && <img className="btn-icon" src="/img/point/gxep.png" alt="" />}
          {token.tokenCode === "UXE" && <img className="btn-icon" src="/img/point/uxep.png" alt="" />}
          <p>{token?.totalAmount || 0}</p>
        </div>
      </div>}
      <div className="dialog-row PWrow">
        <div className="dialog-row PWrow">
          <div className="PWpoint-content-min">
            <p className={`}PW-first-text Pleft f13 ${language}`}>{t("withdrawToken.withdrawalAmount")}</p>
            <p>:</p>
          </div>
          <div className="PWpoint-content">
            <input type="number"
                   min="0"
                   onKeyDown={handleNumberOnlyInput}
                   {...register("pointAmount", {
                     onChange: (e) => {
                       commission();
                     }
                   })}
                   className="dialog-input PWinput" />
          </div>
        </div>
      </div>
      <div className="dialog-row PWrow">
        <div className="PWpoint-content-min">
          <p className={`PW-first-text Pleft f13 ${language}`}>{t("withdrawToken.withdrawPossibleAmount")}</p>
          <p>:</p>
        </div>
        <div className="PWpoint-content-right">
          {token?.tokenCode === "GXE" && <img className="btn-icon" src="/img/point/gxep.png" alt="" />}
          {token?.tokenCode === "UXE" && <img className="btn-icon" src="/img/point/uxep.png" alt="" />}
          <p>{token?.earnAmount || 0}</p>
        </div>
      </div>
      <div className="dialog-row PWrow">
        <div className="PWpoint-content-min">
          <p className="PW-first-text Pleft f13 en">{t("withdrawToken.toAddress")}</p>
          <p>:</p>
        </div>
        <div className="PWpoint-content-right">
          <p>{currentUser.data?.walletAddress}</p>
        </div>
      </div>
      <div className="dialog-row PWrow">
        <div className="PWpoint-content-min">
          <p className="PW-first-text Pleft f13">{t("withdrawToken.network")}</p>
          <p>:</p>
        </div>
        <div className="PWpoint-content-right">
          <p>{t("withdrawToken." + networkUnit + "Chain")}</p>
        </div>
      </div>
      <div className="dialog-row PWrow">
        <div className="PWpoint-content-min">
          <p className="PW-first-text Pleft f13">{t("withdrawToken.fee")}</p>
          <p>:</p>
        </div>
        <div className="PWpoint-content-right">
          {token?.tokenCode === "GXE" && <img className="btn-icon" src="/img/point/gxep.png" alt="" />}
          {token?.tokenCode === "UXE" && <img className="btn-icon" src="/img/point/uxep.png" alt="" />}
          <p>{Number.isNaN(commissionFee) ? 0 : BigNumber(commissionFee).toFixed(2, BigNumber.ROUND_UP)}</p>
        </div>
      </div>
      <div className="dialog-footer PWfooter">
        <div className="dialog-row PWfooterrow">
          <button className="btn btn-ripple negative" onClick={onClose}>{t("withdrawToken.close")}</button>
          <button className="btn btn-ripple"
                  onClick={handleSubmit(onSubmitForm)}>

            {language === "en" &&
              <>
                {t("withdrawToken.withdraw")}
                {token?.tokenCode === "GXE" && <img className="btn-icon-en" src="/img/point/gxep.png" alt="" />}
                {token?.tokenCode === "UXE" && <img className="btn-icon-en" src="/img/point/uxep.png" alt="" />}
              </>
            }
            {language === "ja" &&
              <>
                {token?.tokenCode === "GXE" && <img className="btn-icon-en" src="/img/point/gxep.png" alt="" />}
                {token?.tokenCode === "UXE" && <img className="btn-icon-en" src="/img/point/uxep.png" alt="" />}
                {t("withdrawToken.withdraw")}
              </>
            }
          </button>
        </div>
      </div>
    </div>
  </div>;
}
