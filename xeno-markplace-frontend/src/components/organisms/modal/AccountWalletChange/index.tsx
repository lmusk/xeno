import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@hook/index";
import {
  getAccountsWallet,
  openWalletConnect, selectOpenWalletConnect,
  selectWallet,
  selectWeb3Item
} from "@redux/slices/walletSlice";
import { getUserInfo, selectCurrentUser, updateWalletAddress } from "@redux/slices/userMeSlice";
import { useForm } from "react-hook-form";
import { setModalState, setPageLoading, setStopBackScroll } from "@redux/slices/commonSlice";
import { useTranslation } from "next-export-i18n";
import { AxiosError } from "axios";

export interface Props {
  initValue: boolean;
  onClose: () => void;
}

export interface UpdateWalletAddressForm {
  oldWalletAddress: string;
  newWalletAddress: string;
}

export default function AccountAddressChange({ initValue, onClose }: Props) {
  const isOpenWalletConnect = useAppSelector(selectOpenWalletConnect);

  const web3Item = useAppSelector(selectWeb3Item);
  const [show, setShow] = useState(initValue);
  const currentUser = useAppSelector(selectCurrentUser);
  const wallet = useAppSelector(selectWallet);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    if (!wallet.loading && !wallet.data?.address && initValue) {
      setShow(false);
      dispatch(openWalletConnect(true));
    }

    if (!wallet.loading && wallet.data?.address && !initValue) {
      setShow(true);
    }
  }, [wallet, initValue]);

  useEffect(() => {
    if (!isOpenWalletConnect && initValue) {
      setShow(!wallet.loading && !!wallet.data?.address);
    }
  }, [isOpenWalletConnect]);

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
  }

  function afterOpenModal() {
    dispatch(getAccountsWallet({ web3Item: web3Item, type: wallet.data?.walletType }));
    dispatch(setStopBackScroll(true));
  }

  const {
    handleSubmit,
    register,
    getValues
  } = useForm<UpdateWalletAddressForm>();

  const onSubmitForm = (): void => {
    dispatch(updateWalletAddress({
      walletAddress: wallet.data?.address,
      web3Item,
      error: (err: any) => {
        if (err instanceof AxiosError) {
          err.response?.data.errors.map((msg: { error_code: string, error_message: string }) => {
            dispatch(setModalState({
              type: "error",
              show: true,
              message: t(`errors.${msg.error_code}`, { walletAddress: wallet.data?.address })
            }));
          });
        } else {
          dispatch(setModalState({
            type: "error",
            show: true,
            message: t(`errors.${err.code}`, err.message)
          }));
        }
        closeModal()
      },
      success: (data: any) => {
        dispatch(getUserInfo());
      },
      beforeCall: () => {
        dispatch(setPageLoading(true));
      },
      endCall: () => {
        dispatch(setPageLoading(false));
        closeModal();
      }
    }));
  };

  return <>
    <Modal
      id="modal"
      isOpen={show}
      onAfterClose={() => { dispatch(setStopBackScroll(false)); onClose?.() }}
      onAfterOpen={() => { dispatch(setStopBackScroll(true)); afterOpenModal() }}
      onRequestClose={closeModal}
      style={modalStyles}
      className="container-center-horizontal status-open wallet-address-change"

    >
      <div className="modal">
        <div className="dialog m">
          <div className="dialog-header">
            <h3 className="dialog-title">{t("userMe.change_wallet_address")}</h3>
          </div>
          <div className="dialog-content">
            <div className="dialog-section">
              <h3 className="item-title">{t("userMe.current_wallet_address")}</h3>
              <p className="area area-first">{currentUser.data?.walletAddress || t('userMe.unregistered')}</p>
            </div>
            <div className="dialog-section">
              <h3 className="item-title">{t("userMe.new_wallet_address")}</h3>
              <p className="area">{wallet.data?.address}</p>
            </div>
            <div className="dialog-footer">
              <div className="dialog-row">
                <button className="btn btn-ripple negative" onClick={closeModal}>{t("userMe.cancel_btn")}</button>
                <button className="btn btn-ripple" onClick={handleSubmit(onSubmitForm)}>{t("userMe.connect_new_wallet")}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  </>;
}
