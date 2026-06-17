import { formatPointAmount } from "@constants/utils";
import { useAppDispatch } from "@hook/index";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import { useState } from "react";

export interface Props {
  initValue: {
    nftId: number,
    imageUri?: string,
    sellingPrice: number,
    serialId?: string,
    saleFlag?:boolean
  };
  onClose?: () => void;
  onSubmit: (data: any) => void;
}

const BuyForm = ({ initValue, onClose, onSubmit }: Props) => {
  const [data, setData] = useState({});
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { lang } = useSelectedLanguage()
  const isEnglish = () => {
    return lang && lang === "en"
  }
  const submit = () => {
    onSubmit(data);
  };

  return <div className="dialog m">
    <div className="dialog-content">
      <div className="dialog-section">
        <div className="addP-cnt-center">
          {initValue.serialId && <p>ID:{initValue.serialId}</p>}
          {initValue.imageUri && <div className="buy-card-box">
            <img className="buy-card-img" src={initValue.imageUri} />
          </div>}

          <div className="addP-flex-center">
            <p className="addp-buy-text">{t("buyConfirm.buy_text")}：</p>
            <p className="addp-buy-text point_txt">
              <img className="point_icon" src="/img/frame-icon/icon_marketmoney.png"
                alt="" loading="lazy" />{formatPointAmount(initValue.sellingPrice)}</p>
          </div>
        </div>
        <div className="dialog-section center">
          <p className={[isEnglish() && "en", "center"].join(" ")}>{t("buyConfirm.questions")}</p>
        </div>
        <div className="dialog-section center">
          <p className={[isEnglish() && "en", "center"].join(" ")}>{t("buyConfirm.nft_lock_alert")}</p>
        </div>
        {/* TODO フラグを持つかどうか検討 */}
        {!initValue.saleFlag &&<div className="dialog-section center">
          <p className={[isEnglish() && "en", "center"].join(" ")}>{t("buyConfirm.nft_reroll_alert")}</p>
        </div>}
      </div>
      <div className="dialog-footer">
        <div className="dialog-row center">
          <button className="btn negative" onClick={() => { dispatch(setStopBackScroll(false)); onClose?.(); }}>{t("buyConfirm.btn_close")}</button>
          <button className="btn" onClick={submit}>{t("buyConfirm.btn_buy")}</button>
        </div>
      </div>
    </div>
  </div>
};

export default BuyForm;
