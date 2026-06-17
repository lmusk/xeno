import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useAppDispatch } from "@hook/index";

export interface Props {
  modalIsOpen: boolean;
  setIsOpen: (modalIsOpen: boolean) => void;
}

export default function Confirm({ modalIsOpen, setIsOpen }: Props) {
  const dispatch = useAppDispatch();
  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    setIsOpen(false);
    dispatch(setStopBackScroll(false));
  }

  return <Modal
    id="modal"
    isOpen={modalIsOpen}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    contentLabel="Confirm Modal"
    style={modalStyles}
    className="container-center-horizontal status-open"

  >
    <div className="modal">
      <div className="dialog">
        <div className="dialog-header-s">
          <img className="logo" src="/img/img1-header-1-2x-2@1x.png" />
          <div className="dialog-label">メール認証</div>
        </div>
        <div className="dialog-content">
          <div className="dialog-section">
            <div className="dialog-label">メールアドレスを認証してください。</div>
            <div className="dialog-label description">登録されているメールアドレスに認証コードを送信しました。送信コードを入力して、認証を完了してください。
            </div>
          </div>
          <div className="dialog-section">
            <div className="dialog-label">認証コード</div>
            <input type="email" className="dialog-input" />
          </div>
        </div>
        <div className="dialog-footer">
          <div className="dialog-btn">
            <div className="label">送信</div>
          </div>
        </div>
        <div className="border"></div>
        <div className="dialog-content">
          <div className="dialog-section">
            <div className="dialog-label">認証コードが届かない場合</div>
          </div>
        </div>
        <div className="dialog-footer">
          <div className="dialog-label dialog-label-blue">コードの再送</div>
          <div className="dialog-label dialog-label-blue">メールアドレスの変更</div>
        </div>
      </div>
    </div>
  </Modal>;
}
