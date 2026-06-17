import Modal from "react-modal";
import React from "react";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import { modalStyles } from "@constants/modal";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useAppDispatch } from "@hook/index";

export interface Props {
  initValue: boolean;
  onClose: () => void;
}

export default function CharmInfo({ initValue, onClose }: Props) {
  const { t } = useTranslation();
  const { lang } = useSelectedLanguage()
  const dispatch = useAppDispatch();

  return <Modal
    id="modal"
    isOpen={initValue}
    onAfterClose={() => { dispatch(setStopBackScroll(false)); onClose?.() }}
    onAfterOpen={() => { dispatch(setStopBackScroll(true)); }}
    style={modalStyles}
    className="container-center-horizontal info_modal_container status-open"

  >
    <div className="info-modal">
      <div className="modal info_modal">
        <div className="dialog info">
          <div className="dialog-content">
            <div className="dialog-header">
              <div className="dialog-title">{t("modalMarketNFTInfo.charm_title")}</div>
            </div>
            <div className="dialog-section">
              <div className="info_image">
                <img src="./img/charm_modal.jpg" alt="" />
              </div>
              <div className={`modal_desc ${lang === "en" && 'en'}`}>
                {t("modalMarketNFTInfo.charm_content")}
              </div>
            </div>
          </div>
          <div className="dialog-footer">
            <div className="dialog-row center">
              <button id="modal-close" className="btn negative" onClick={onClose}>{t("modalMarketNFTInfo.close")}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>
}
