import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { closeAppModal, selectAppModal } from "@redux/slices/modalSlice";
import { setStopBackScroll } from "@redux/slices/commonSlice";

export default function AppModal() {
  const appModal = useAppSelector(selectAppModal);
  const dispatch = useAppDispatch();

  return <Modal
    // @ts-ignore
    parentSelector={() => document.querySelector("#app-modal")}
    portalClassName={appModal?.classWrapper}
    id="modal"
    isOpen={appModal?.show || false}
    onAfterClose={() => {
      dispatch(setStopBackScroll(false));
    }}
    onAfterOpen={() => {
      dispatch(setStopBackScroll(true));
      appModal?.afterOpenModal?.();
    }}
    onRequestClose={() => {
      appModal?.closeModal?.();
      dispatch(closeAppModal());
    }}
    style={modalStyles}
    className={`container-center-horizontal status-open ${appModal?.children["type"]["name"] == "LogoutConfirm" && "align_center"}`}
  >
    <div className="modal modal-center mt40">
      {appModal?.children}
    </div>
  </Modal>;
}
