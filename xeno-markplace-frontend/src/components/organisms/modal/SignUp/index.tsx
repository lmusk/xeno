import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useAppDispatch } from "@hook/index";

export interface Props {
  modalIsOpen: boolean;
  setIsOpen: (modalIsOpen: boolean) => void;
}

export default function SignUp({ modalIsOpen, setIsOpen }: Props) {
  const dispatch = useAppDispatch();

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    dispatch(setStopBackScroll(false));
    setIsOpen(false);
  }

  return <Modal
    id="signup"
    portalClassName="mypage-reset mypage-styleguide mypage-common mypage-globals"
    isOpen={modalIsOpen}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    contentLabel="Confirm Modal"
    style={modalStyles}
    className="modal"
  >
    <div className="dialog">
      <div className="dialog-header-s">
        <img className="logo" src="img/img1-header-1-2x-2@1x.png" />
        <h2>Sign in</h2>
      </div>
      <div className="dialog-header-s">
        <h2>Emailでサインアップ
        </h2>
      </div>
      <div className="dialog-content">
        <div className="dialog-section">
          <h3>Email</h3>
          <input type="email" className="dialog-input" />
        </div>
      </div>
      <div className="dialog-footer">
        <button className="dialog-btn" onClick={() => setIsOpen(false)}>送信</button>
      </div>
    </div>
  </Modal>;
}
