import Modal from "react-modal";
import React, { useState } from "react";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import { modalStyles } from "@constants/modal";
import { useAppDispatch } from "@hook/index";
import { setStopBackScroll } from "@redux/slices/commonSlice";
export interface Props {
  initValue: boolean;
  onClose: () => void;
}

export default function XenoModalNotes({ initValue, onClose }: Props) {
  const { t } = useTranslation();
  const { lang } = useSelectedLanguage()
  const dispatch = useAppDispatch();

  return <Modal
    id="modal"
    isOpen={initValue}
    onAfterClose={() => {
      onClose?.();
      dispatch(setStopBackScroll(false));
    }}
    style={modalStyles}
    className="container-center-horizontal status-open"

  >
    <div className="modal">
      <div className="dialog info">
        <div className="dialog-content">
          <div className="dialog-header">
            <div className="dialog-title">{t('marketPlace.note')}</div>
          </div>
          <div className="dialog-section left">
            {lang === "ja" && <p className="text">{t('marketPlace.note1')}</p>}
            {lang === "en" &&
              <>
                <p className="text">{t('marketPlace.note1')}</p>
                <p className="text">{t('marketPlace.note2')}</p>
                <p className="text">{t('marketPlace.note3')}</p>
              </>
            }
          </div>
          <div className="dialog-footer">
            <div className="dialog-row center">
              <button className="btn negative" onClick={onClose}>{t('marketPlace.close')}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>;
}
