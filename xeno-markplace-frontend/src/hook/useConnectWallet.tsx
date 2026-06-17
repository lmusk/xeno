import {useAppDispatch, useAppSelector} from "@hook/index";
import {
  selectWallet,
  selectWeb3Api,
  selectWeb3Metamask,
  selectWeb3WalletConnect,
  walletConnectAction
} from "@redux/slices/walletSlice";
import {setModalState} from "@redux/slices/commonSlice";
import {hasMobileUserAgent, isOwnerWalletAddress} from "@constants/utils";
import {useTranslation} from "next-export-i18n";
import React from "react";
import {useRouter} from "next/navigation";
import {getUserInfo} from "@redux/slices/userMeSlice";

export type TransactionType = 'TOKEN_PURCHASE' | 'TOKEN_WITHDRAW' | 'NFT_DEPOSIT' | 'NFT_WITHDRAW' | 'NFT_SELL'

export const useConnectWallet = () => {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {data: wallet} = useAppSelector(selectWallet);
  const web3Metamask = useAppSelector(selectWeb3Metamask);
  const web3WalletConnect = useAppSelector(selectWeb3WalletConnect);
  const web3Api = useAppSelector(selectWeb3Api);

  function messageType(type: TransactionType) {
    switch (type) {
      case "TOKEN_PURCHASE": return ( <p className="text lh-15 en">{t("unregisterWalletAddress.tokenPurchaseNote1")}<br/>
        {t("unregisterWalletAddress.tokenPurchaseNote2")}<a
          onClick={() => router.push("/profile/settings")}>{t("unregisterWalletAddress.link")}</a>{t("unregisterWalletAddress.tokenPurchaseNote3")}
      </p>);

      case "TOKEN_WITHDRAW":  return ( <p className="text lh-15 en">{t("unregisterWalletAddress.tokenWithdrawNote1")}<br/>
        {t("unregisterWalletAddress.tokenWithdrawNote2")}<a
          onClick={() => router.push("/profile/settings")}>{t("unregisterWalletAddress.link")}</a>{t("unregisterWalletAddress.tokenWithdrawNote3")}
      </p>);

      case "NFT_DEPOSIT":  return ( <p className="text lh-15 en">{t("unregisterWalletAddress.nftDepositNote1")}<br/>
        {t("unregisterWalletAddress.nftDepositNote2")}<a
          onClick={() => router.push("/profile/settings")}>{t("unregisterWalletAddress.link")}</a>{t("unregisterWalletAddress.nftDepositNote3")}
      </p>);

      case "NFT_SELL":  return ( <p className="text lh-15 en">{t("unregisterWalletAddress.nftSellNote1")}<br/>
        {t("unregisterWalletAddress.nftSellNote2")}<a
          onClick={() => router.push("/profile/settings")}>{t("unregisterWalletAddress.link")}</a>{t("unregisterWalletAddress.nftSellNote3")}
      </p>);

      case "NFT_WITHDRAW":  return ( <p className="text lh-15 en">{t("unregisterWalletAddress.nftWithdrawNote1")}<br/>
        {t("unregisterWalletAddress.nftWithdrawNote2")}<a
          onClick={() => router.push("/profile/settings")}>{t("unregisterWalletAddress.link")}</a>{t("unregisterWalletAddress.nftWithdrawNote3")}
      </p>);
    }
  }

  function requireCheckWallet(type: TransactionType) {
    switch (type) {
      case "TOKEN_PURCHASE":
      case "NFT_DEPOSIT":
        return true;
    }
    return false;
  }

  const connectWalletConnect = async (chainId = process.env.NEXT_PUBLIC_NETWORK, callback: Function) => {
    if (!web3WalletConnect) return;
    await dispatch(walletConnectAction({
      web3Item: web3WalletConnect, type: "walletConnect", callback: (err: any) => {
        console.log("err", err);
        dispatch(setModalState({
          type: "error",
          show: true,
          message: err.message
        }));
      }
    }))

    const user = await dispatch(getUserInfo()).unwrap();
    const accounts = await web3WalletConnect.web3.eth.getAccounts()
    if (!isOwnerWalletAddress(user?.walletAddress, accounts[0])) {
      dispatch(setModalState({type: "error", show: true, message: t('common.walletAddressChanged')}));
      callback(t('common.walletAddressChanged'))
      return false;
    }
    callback();

  }

  const connectMetamask = async (chainId = process.env.NEXT_PUBLIC_NETWORK, callback: Function) => {

    if (!web3Metamask) {
      if (hasMobileUserAgent()) {
        window.open(`https://metamask.app.link/dapp/${window.location.origin}/login`);
        return;
      }

      dispatch(setModalState({ type: "error", show: true, message: "Please install Metamask" }));
      callback({error:"Please install Metamask"});
      return;
    }
    await dispatch(walletConnectAction({
      web3Item: web3Metamask, type: "metamask", callback: (err: any) => {
        callback({error:err.message});
        dispatch(setModalState({
          type: "error",
          show: true,
          message: err.message
        }));
        return
      }
    }));

    const user = await dispatch(getUserInfo()).unwrap();
    const accounts = await web3Metamask.web3.eth.getAccounts()
    if (!isOwnerWalletAddress(user?.walletAddress, accounts[0])) {
      dispatch(setModalState({type: "error", show: true, message: t('common.walletAddressChanged')}));
      callback(t('common.walletAddressChanged'))
      return false;
    }

    callback()
  };

  const requiredConnectWallet = async ({type, onRequiredConnectWallet, onOwnerWalletAddress , onError} : {type: TransactionType, onError?: () => void , onRequiredConnectWallet: () => void, onOwnerWalletAddress: ()=>void}) => {
    const accounts =  await web3Api?.web3.eth.getAccounts().catch((e) => onError && onError())
    if (!accounts || accounts.length === 0) {
      onRequiredConnectWallet()
      return
    }
    const isValidate = await validateOwnerWalletAddress(type, onError)
    if (isValidate) onOwnerWalletAddress()
    else  onError && onError()
  }

  const validateOwnerWalletAddress = async (type: TransactionType, onError?: (err: any) => void) => {

    const user = await dispatch(getUserInfo()).unwrap();

    if (!user.walletAddress) {
      dispatch(setModalState({
        type: "error",
        show: true,
        message: messageType(type)
      }))
      onError && onError(t('common.walletAddressNeedRegister'))
      return false;
    }

    const accounts = await web3Api?.web3.eth.getAccounts().catch((e) => onError && onError(e))
    if (
      requireCheckWallet(type)
      && wallet?.address
      && !isOwnerWalletAddress(user?.walletAddress, (accounts && accounts.length > 0) ? accounts[0] : wallet.address)
    ) {
      dispatch(setModalState({type: "error", show: true, message: t('common.walletAddressChanged')}));
      onError && onError(t('common.walletAddressChanged'))
      return false;
    }

    return true;
  }

  return {validateOwnerWalletAddress, requiredConnectWallet, connectWalletConnect, connectMetamask}
}


export default useConnectWallet
