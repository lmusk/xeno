import Modal from "react-modal";
import React from "react";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import { modalStyles } from "@constants/modal";
import Script from "next/script";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useAppDispatch } from "@hook/index";

export interface Props {
  initValue: boolean;
  onClose: () => void;
}

export default function XenoInfo({ initValue, onClose }: Props) {
  const { t } = useTranslation();
  const { lang } = useSelectedLanguage()
  const dispatch = useAppDispatch();

  function afterOpenModal() {
    const acc = document.getElementsByClassName("accordion");
    if (acc) {
      for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function () {
          let btn = document.getElementById('accordion_btn_' + i);
          let panel = document.getElementById('accordion_panel_' + i);
          if (btn && panel) {
            btn.classList.toggle('active')
            if (panel.style.maxHeight && panel.style.maxHeight != '0px')
              panel.style.maxHeight = '0px'
            else
              panel.style.maxHeight = panel?.scrollHeight + "px"
          }
        });
      }
    }
    dispatch(setStopBackScroll(true));
  }

  return <Modal
    id="modal"
    isOpen={initValue}
    onAfterOpen={afterOpenModal}
    onAfterClose={() => { dispatch(setStopBackScroll(false)); onClose?.() }}
    style={modalStyles}
    className="container-center-horizontal info_modal_container status-open"

  >
    <div className="info-modal">
      <div className="modal info_modal">
        <div className="dialog info">
          <div className="dialog-content">
            <div className="dialog-header">
              <div className="dialog-title">{t("modalMarketNFTInfo.xeno_title")}</div>
            </div>
            <div className="dialog-section">
              <div className="info_image">
                <img src="./img/xeno_modal.jpg" alt="" />
              </div>
              <div className="info_desc_accordion">
                <div className={`info_modal_explane ${lang === "en" && 'en'}`}>
                  {t("modalMarketNFTInfo.xeno_info_modal_explane")}
                </div>
                <button className="accordion" id="accordion_btn_0">{t("modalMarketNFTInfo.xeno_GENESIS")}</button>
                <div className="panel" id="accordion_panel_0">
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_GENESIS_content")}
                  </div>
                </div>
                <button className="accordion" id="accordion_btn_1">{t("modalMarketNFTInfo.xeno_class")}</button>
                <div className="panel" id="accordion_panel_1">
                  <div className="info-modal-ttl">{t("modalMarketNFTInfo.xeno_BREAKER")}</div>
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_BREAKER_content")}
                  </div>
                  <div className="info-modal-ttl">{t("modalMarketNFTInfo.xeno_PSYCHIC")}</div>
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_PSYCHIC_content")}
                  </div>
                  <div className="info-modal-ttl">{t("modalMarketNFTInfo.xeno_GUARDIAN")}</div>
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_GUARDIAN_content")}
                  </div>
                  {lang === "en" &&
                    <>
                      <div className="info-modal-ttl">{t("modalMarketNFTInfo.xeno_SAMURAI")}</div>
                      <div className={`panel_content_wrap en}`}>
                        {t("modalMarketNFTInfo.xeno_SAMURAI_content")}
                      </div>
                    </>
                  }
                  <div className="info-modal-ttl">{t("modalMarketNFTInfo.xeno_NINJA")}</div>
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_NINJA_content")}
                  </div>
                  <div className="info-modal-ttl">{t("modalMarketNFTInfo.xeno_GRAPPLER")}</div>
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_GRAPPLER_content")}
                  </div>
                </div>
                <button className="accordion" id="accordion_btn_2">{t("modalMarketNFTInfo.xeno_status")}</button>
                <div className="panel" id="accordion_panel_2">
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_status_content")}
                  </div>
                </div>
                <button className="accordion" id="accordion_btn_3">{t("modalMarketNFTInfo.xeno_SPECIAL_SKILL")}</button>
                <div className="panel" id="accordion_panel_3">
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_SPECIAL_SKILL_content")}
                  </div>
                </div>
                <button className="accordion" id="accordion_btn_4">{t("modalMarketNFTInfo.xeno_PASSIVE_SKILL")}</button>
                <div className="panel" id="accordion_panel_4">
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_PASSIVE_SKILL_content")}
                  </div>
                </div>
                <button className="accordion" id="accordion_btn_5">{t("modalMarketNFTInfo.xeno_SKILL_CARD")}</button>
                <div className="panel" id="accordion_panel_5">
                  <div className={`panel_content_wrap ${lang === "en" && 'en'}`}>
                    {t("modalMarketNFTInfo.xeno_SKILL_CARD_content")}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="dialog-footer">
            <div className="dialog-row center">
              <button className="btn negative" onClick={onClose}>{t("modalMarketNFTInfo.close")}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>
}
