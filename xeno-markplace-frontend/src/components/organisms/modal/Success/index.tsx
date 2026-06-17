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

export default function Success({ initValue, onClose, title, message }: Props) {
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
    dispatch(setStopBackScroll(false));
    setShow(false);
  }

  return <Modal
    className="container-center-horizontal status-open align_center"
    isOpen={show}
    onAfterClose={onClose}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    contentLabel={message}
    style={modalStyles}
    id="modal"
  >

    <div className="modal">
      <div className="dialog">
        <div className="dialog-content">
          <div className="dialog-header">
            <div className="dialog-title">{t("common.success")}</div>
          </div>
          <div className="dialog-section center">
            <img className="success-img" src="/img/process-result/SUCSESS.svg"/>
          </div>
          <div className="dialog-section center">
            <p className={`text ${language}`}>{message}</p>
          </div>
          <div className="dialog-footer">
            <div className="dialog-row center">
              <button onClick={closeModal}  className="btn negative">{t('common.close')}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>;
}
