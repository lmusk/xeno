import { useAppDispatch, useAppSelector } from "@hook/index";
import { useEffect } from "react";
import {
  disconnect,
  initWallet,
  selectWallet,
  selectWeb3Item
} from "@redux/slices/walletSlice";
import { loginByWalletAddress, selectAuthToken, selectAuthUser, selectLanguage } from "@redux/slices/authSlice";
import ConnectWallet from "@components/organisms/modal/ConnectWallet";
import { setModalState, setPageLoading } from "@redux/slices/commonSlice";
import { useTranslation } from "next-export-i18n";

const Wallet =
  () => {
    const dispatch = useAppDispatch();
    const wallet = useAppSelector(selectWallet);
    const authUser = useAppSelector(selectAuthUser);
    const isConnected = !!useAppSelector(selectAuthToken);
    const web3Item = useAppSelector(selectWeb3Item);
    const { t } = useTranslation();
    const language = useAppSelector(selectLanguage);

    useEffect(() => {
      dispatch(initWallet());
    }, []);

    useEffect(() => {
      if (wallet.data?.connected && !isConnected && web3Item && wallet.data?.address) {
        if (!authUser.loading) {
          dispatch(loginByWalletAddress({
            walletAddress: wallet.data?.address,
            web3Item,
            error: (err: any) => {
              if (err.response?.data.errors && err.response?.data.errors.length > 0) {
                err.response?.data.errors.map((msg: { error_code: string, error_message: string }) => {
                  if (msg.error_code === "C0004") {
                    dispatch(setModalState({
                      type: "error",
                      show: true,
                      message: language === "ja" ? <p>ただいまお客様のご利用を停止させていただいております。
                          お心当たりが無い場合は<a href="mailto:game-support@project-xeno.com" target="_blank"
                                             rel="noreferrer">こちら</a>までお願いいたします。</p>
                        : <p>We are sorry to inform you that we are currently suspending your account.
                          Please <a href="mailto:game-support@project-xeno.com" target="_blank"
                                    rel="noreferrer">contact</a> us for more information.</p>
                    }));
                  } else {
                    dispatch(setModalState({
                      type: "error",
                      show: true,
                      message: t(`errors.${msg.error_code}`, { walletAddress: wallet.data?.address })
                    }));
                  }
                });
              } else {
                dispatch(setModalState({
                  type: "error",
                  show: true,
                  message: t(`errors.${err.code}`, err.message)
                }));
              }
              dispatch(disconnect());
            },
            success: (data: any) => {
            },
            beforeCall: () => {
              dispatch(setPageLoading(true));
            },
            endCall: () => {
              dispatch(setPageLoading(false));
            }
          }));
        }
      }
    }, [wallet]);

    return <ConnectWallet />;
  };
export default Wallet;
