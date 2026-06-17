import Modal from "react-modal";
import {modalStyles} from "@constants/modal";
import {useEffect, useState} from "react";
import {useSelectedLanguage, useTranslation} from "next-export-i18n";
import styles from "./styles.module.scss"
import {useForm} from "react-hook-form";
import {IGameEntry} from "@api/userAuthApi";
import {gameEntry} from "@redux/slices/authSlice";
import {setPageLoading, setStopBackScroll} from "@redux/slices/commonSlice";
import {useAppDispatch, useAppSelector} from "@hook/index";
import {getUserInfo, selectCurrentUser} from "@redux/slices/userMeSlice";

export interface Props {
  initValue: boolean;
  onSubmit: (data: IGameEntry) => void;
  onClose: () => void;
}

export default function GameModal({ initValue, onSubmit, onClose}: Props) {
  const {t} = useTranslation()
  const dispatch = useAppDispatch();
  const [show, setShow] = useState(false);
  const {data: currentUser} = useAppSelector(selectCurrentUser)
  const {lang} = useSelectedLanguage()


  const {register, getValues, handleSubmit} = useForm<IGameEntry>({
    defaultValues: {
      platform:"IOS",
      email: currentUser?.email || ""
    },
    mode: "onChange",
    shouldFocusError: true,
    reValidateMode: "onChange",
  });

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(getUserInfo);
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
  }

  function registerGameEntry() {
    const data = getValues()
    if (!data) return;

    dispatch(gameEntry({
      email: data.email,
      platform: data.platform,
      error: (err: any) => {console.log("err: ", err)},
      success: (data: any) => {console.log("data: ", data)},
      beforeCall: () => {dispatch(setPageLoading(true))},
      endCall: () => {
        dispatch(setPageLoading(false))
        closeModal()
      }
    }))
  }

  return <Modal
    id="modal"
    isOpen={show}
    onAfterClose={onClose}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    contentLabel={"Game modal"}
    style={modalStyles}
    className="container-center-horizontal status-open"

  >
    <div className=" my-page container-center-horizontal">
    <div className="modal">
      <div className="dialog logout-dialog">
        <div className="dialog-content">
          <div className="dialog-section">
            <img src={"/img/game-modal-img/special_bnr"+(lang === 'en' ? "_en" : "")+".png"} alt="" />
          </div>
        </div>
        <div className="bl_credit_col-game">
          <div className="selecter_wrapper-game">
            <label htmlFor="ios">
              <input id="ios" className="radio" type="radio" value="IOS" {...register("platform")} />
                <p className="txt radio-text">iOS</p>
            </label>
            <label htmlFor="android">
              <input id="android" className="radio" type="radio" value="ANDROID" {...register("platform")}/>
                <p className="txt radio-text">Android</p>
            </label>
          </div>
        </div>
        <div className="login-item">
          <p>{t("gameModal.note")}
          </p>
        </div>
        <div className="login-item">
          <div className={styles.inputTitle}>{t("gameModal.email")}</div>
          <input className="input" type="text" placeholder="example@mail.com" {...register("email")}/>
        </div>
        <div className="dialog-footer">
          <div className="dialog-row center game-modal-btncnt">
            <button id="modal-close13" className="btn negative game-modal-btn" onClick={closeModal}>{t("gameModal.btnCancel")}</button>
            <button className="btn logout-btn game-modal-btn" onClick={handleSubmit(registerGameEntry)}>{t("gameModal.btnEntry")}</button>
          </div>
        </div>
      </div>
    </div>
    </div>
  </Modal>;
}
