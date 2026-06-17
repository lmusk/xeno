import {useEffect} from "react";
import {useTranslation} from "next-export-i18n";

export interface Props {
  onClose: () => void;
  onMyPage: () => void
}
const SuccessListBuy = ({onClose, onMyPage} : Props) => {
  const {t} = useTranslation();

  useEffect(() => {
  }, []);

  return <>
    <div className="modal">
      <div className="dialog">
        <div className="dialog-content">
          <div className="dialog-header">
            <div className="dialog-title">{t("successListBuy.title")}</div>
          </div>
          <div className="dialog-section center">
            <img className="success-img" src="../../img/process-result/SUCSESS.svg"/>
          </div>
          <div className="dialog-section center">
            <p className="text">{t("successListBuy.question")}</p>
          </div>
          <div className="dialog-footer">
            <div className="dialog-row center nft_modal_flex_gap_25">
              <button className="btn negative btn-ripple" id="modal-close" onClick={onClose}>{t("successListBuy.onClose")}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
};

export default SuccessListBuy;

