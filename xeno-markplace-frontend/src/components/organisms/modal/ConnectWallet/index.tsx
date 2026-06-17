import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useLanguageQuery, useTranslation } from "next-export-i18n";
import {
  openWalletConnect,
  selectOpenWalletConnect,
  selectWeb3Metamask,
  selectWeb3WalletConnect,
  walletConnectAction,
  WalletType
} from "@redux/slices/walletSlice";
import { setModalState, setStopBackScroll } from "@redux/slices/commonSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { hasMobileUserAgent } from "@constants/utils";
import ConnectWalletInput from "@components/molecules/profile/form/ConnectWalletInput";

export default function ConnectWallet() {
  const isOpenWalletConnect = useAppSelector(selectOpenWalletConnect);

  const web3Metamask = useAppSelector(selectWeb3Metamask);
  const web3WalletConnect = useAppSelector(selectWeb3WalletConnect);
  const dispatch = useAppDispatch();
  const { t } = useTranslation()

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    dispatch(setStopBackScroll(false));
    dispatch(openWalletConnect(false));
  }

  const handleSubmit = (method: WalletType) => {
    method === "metamask" ? connectMetamask() : connectWalletConnect()
  }

  const connectWalletConnect = async () => {
    if (!web3WalletConnect) return;
    closeModal();
    await dispatch(walletConnectAction({
      web3Item: web3WalletConnect, type: "walletConnect", callback: (err: any) => {
        dispatch(setModalState({
          type: "error",
          show: true,
          message: t(`errors.${err.code}`, err.message)
        }));
      }
    }));
  };

  const connectMetamask = async () => {
    if (!web3Metamask) {
      if (hasMobileUserAgent()) {
        window.open(`https://metamask.app.link/dapp/${window.location.toString()}`);
        return;
      }

      dispatch(setModalState({ type: "error", show: true, message: "Please install Metamask" }));
      closeModal();
      return;
    }
    closeModal();
    await dispatch(walletConnectAction({
      web3Item: web3Metamask, type: "metamask", callback: (err: any) => {
        console.log("err", err);
        dispatch(setModalState({
          type: "error",
          show: true,
          message: t(`errors.${err.code}`, err.message)
        }));
      }
    }));
  };

  return <Modal
    onAfterOpen={afterOpenModal}
    shouldCloseOnEsc={false}
    id="connectWallet"
    portalClassName="mypage-styleguide mypage-common mypage-globals wallet-connect"
    isOpen={isOpenWalletConnect}
    onRequestClose={ closeModal}
    contentLabel="Confirm Modal"
    style={modalStyles}
    className="modal"
  >
    <div id="modal" className="container-center-horizontal status-open">
      <ConnectWalletInput initValue={false} onClose={closeModal} onSubmit={handleSubmit} />
    </div>
  </Modal>;
}
