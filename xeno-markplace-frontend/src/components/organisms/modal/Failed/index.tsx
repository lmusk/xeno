import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useEffect, useState } from "react";
import {useTranslation} from "next-export-i18n";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";

export interface Props {
  initValue: boolean;
  title: string;
  message: any;
  onClose: () => void;
}

export default function Failed({ initValue, onClose, title, message }: Props) {
  const {t} = useTranslation()
  const [show, setShow] = useState(initValue);
  const dispatch = useAppDispatch();
  const language = useAppSelector(selectLanguage);

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
  }

  return <Modal
    id="modal"
    isOpen={show}
    onAfterClose={()=>{dispatch(setStopBackScroll(false));onClose?.()}}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    contentLabel={title}
    style={modalStyles}
    className="container-center-horizontal status-open align_center"

  >
    <div className="modal">
      <div className="dialog">
        <div className="dialog-content">
          <div className="dialog-header">
            <div className="dialog-title">{t("common.error")}</div>
          </div>
          <div className="dialog-section center">
            <img className="failed-img" src="/img/process-result/ERROR.svg"/>
          </div>
          <div className="dialog-section center">
            {(typeof message === 'string' || message instanceof String) &&  <p className={`text ${language}`}>{t(message)}</p>}
            {!(typeof message === 'string' || message instanceof String) &&  message}
          </div>
          <div className="dialog-footer">
            <div className="dialog-row center">
              <button onClick={closeModal} className="btn negative">{t('common.close')}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>;
}
