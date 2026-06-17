import {useEffect} from "react";
import {useTranslation} from "next-export-i18n";

export interface Props {
  onTop: () => void;
  onMyPage?: () => void
}
const SuccessDetailBuy = ({onTop, onMyPage} : Props) => {
  const {t} = useTranslation();

  useEffect(() => {
  }, []);

  return <>
    <div className="modal">
      <div className="dialog">
        <div className="dialog-content">
          <div className="dialog-header">
            <div className="dialog-title">{t("successDetailBuy.title")}</div>
          </div>
          <div className="dialog-section center">
            <img className="success-img" src="../../img/process-result/SUCSESS.svg"/>
          </div>
          <div className="dialog-section center">
            <p className="text">{t("successDetailBuy.question")}</p>
          </div>
          <div className="dialog-footer">
            <div className="dialog-row center nft_modal_flex_gap_25">
              <button className="btn btn-ripple" onClick={onTop}>{t("successDetailBuy.onTop")}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
};

export default SuccessDetailBuy;

