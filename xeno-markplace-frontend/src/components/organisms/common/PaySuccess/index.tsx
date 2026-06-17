import { useTranslation } from "next-export-i18n";

const PaySuccess = () => {
  const { t } = useTranslation();

  return <>
    <div className="container">
      <div className="container-center-horizontal">
        <div className="modal">
          <div className="dialog">
            <div className="dialog-content">
              <div className="modal-logo">
                <img className="logo" src="../img/frame-icon/icon_xeno_logo.png" />
              </div>
              <div className="dialog-section center">
                <img className="success-img" src="../img/process-result/SUCSESS.svg" />
              </div>
              <div className="dialog-section">
                <p className="text tac">{t("paySuccess.note1")}。</p>
              </div>
              <div className="dialog-footer">
                <div className="dialog-row center">
                  <button id="modal-close" className="btn negative" onClick={() => {
                    window.close();
                  }}>{t("paySuccess.close")}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>;
};

export default PaySuccess;

