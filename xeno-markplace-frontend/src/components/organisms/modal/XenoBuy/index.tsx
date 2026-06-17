import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useEffect, useState } from "react";
import { useTranslation } from "next-export-i18n";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectTokens } from "@redux/slices/tokenSlice";
import { getAccountsWallet, selectWallet, selectWeb3Api, WalletType } from "@redux/slices/walletSlice";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import useConnectWallet from "@hook/useConnectWallet";
import PaymentMethodInput, { IPaymentMethod } from "@components/molecules/profile/form/PaymentMethodInput";
import { setModalState, setStopBackScroll } from "@redux/slices/commonSlice";
import { checkNetwork } from "@web3/featureWeb3";
import { _deposit } from "@web3/depositToken";
import Loading from "@components/organisms/common/Loading";
import ConnectWalletInput from "@components/molecules/profile/form/ConnectWalletInput";
import CardTransaction from "@components/molecules/profile/form/CardTransactionInput";
import XenoDepositInput, { IXenoDepositForm } from "@components/molecules/profile/form/XenoDepositInput";
import XenoBuyInput, { IXenoBuyForm } from "@components/molecules/profile/form/XenoBuyInput";
import { MappingToken2WalletDevisions } from "@constants/utils";
import { selectMySettings } from "@redux/slices/initialSlice";
import { selectLanguage } from "@redux/slices/authSlice";

export interface Props {
  initValue: boolean;
  onClose: () => void;
}

export default function XenoBuy({ initValue, onClose }: Props) {
  const { t } = useTranslation();
  const { data: tokens } = useAppSelector(selectTokens);
  const { data: mySettings } = useAppSelector(selectMySettings);
  const { data: wallet } = useAppSelector(selectWallet);
  const dispatch = useAppDispatch();
  const language = useAppSelector(selectLanguage)

  const { data: user } = useAppSelector(selectCurrentUser);
  const web3Api = useAppSelector(selectWeb3Api);
  const { validateOwnerWalletAddress, connectMetamask, connectWalletConnect } = useConnectWallet()
  const [isLoading, setLoading] = useState(false);
  const [show, setShow] = useState(initValue);
  const [paymentMethod, setPaymentMethod] = useState<IPaymentMethod>();
  const [xenoDepositForm, setXenoDepositForm] = useState<IXenoDepositForm>();
  const [xenoBuyForm, setXenoBuyForm] = useState<IXenoBuyForm>();

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(getAccountsWallet({ web3Item: web3Api, type: wallet?.walletType }));

  }

  function closeModal() {
    setLoading(false);
    setShow(false);
    setPaymentMethod(undefined)
  }

  const handleCredit = (data: IXenoBuyForm) => {
    if (!xenoBuyForm || paymentMethod?.method !== 'CREDIT') return;
  }

  function complete() {
    dispatch(
      setModalState({
        type: "success",
        show: true,
        message: t("depositToken.sendSuccess")
      })
    );
    closeModal()
  }

  function processingTransaction(transaction: string) {
    // dispatch(
    //   setModalState({
    //     type: "success",
    //     show: true,
    //     message: transaction
    //   })
    // );
  }

  function transactionError(messageError: string) {
    dispatch(
      setModalState({
        type: "error",
        show: true,
        message: messageError
      })
    );
    closeModal()
  }

  const handlePaymentMethod = async (data: IPaymentMethod) => {
    setLoading(true);

    const { network, method } = data;
    if (method === 'CRYPTO') {

      if (!await validateOwnerWalletAddress("TOKEN_PURCHASE", closeModal)) {
        setLoading(false)
        return;
      }

      if (!web3Api) {
        setLoading(false)
        setPaymentMethod(data)
        return;
      }

      await checkNetwork(web3Api, network?.chainId, (e: any) => {
        e ? setPaymentMethod(undefined) : setPaymentMethod(data)
        setLoading(false)
        return;
      })
    }

    if (method === 'CREDIT') {
      setLoading(false)
      setPaymentMethod(data)
    }
  }

  const handleConnectWallet = async (method: WalletType) => {
    setLoading(true)
    const network = paymentMethod?.network
    method === "metamask"
      ? connectMetamask(network?.chainId, (err: any) => {
        if (err) closeModal()
        setLoading(false)
      })
      : connectWalletConnect(network?.chainId, (err: any) => {
        if (err) closeModal()
        setLoading(false)
      })
  }

  function isRequiredConnectWallet() {
    return !web3Api && paymentMethod?.method === "CRYPTO";
  }

  function isShowBuyCrypto() {
    return web3Api && paymentMethod?.method === "CRYPTO"
  }

  function isShowBuyCredit() {
    return !xenoBuyForm && paymentMethod?.method === "CREDIT"
  }

  function isShowPayment() {
    return xenoBuyForm && paymentMethod?.method === "CREDIT"
  }

  function initCardTransaction(xenoBuyForm?: IXenoBuyForm) {
    return {
      lang: language || "jp",
      point: xenoBuyForm?.amount || 0,
      tokenId: xenoBuyForm && xenoBuyForm.tokenId || 4,
      amountUSD: xenoBuyForm?.amountUSD || 0,
      amountJPY: xenoBuyForm?.amountJPY || 0
    };
  }
  const walletCompanyOfToken = (tokenType: string) => mySettings?.companyWallets
    ?.find(companyWallet => MappingToken2WalletDevisions[tokenType] === companyWallet.division)
    ?.walletAddress || ""
  const handleCrypto = async (xenoDepositForm: IXenoDepositForm) => {
    setXenoDepositForm(xenoDepositForm);
    if (!xenoDepositForm || !paymentMethod?.network || paymentMethod?.method !== 'CRYPTO') return;

    setLoading(true);
    const network = paymentMethod.network

    if (web3Api && xenoDepositForm) {
      if (!web3Api || !xenoDepositForm) return;
      if (Number(xenoDepositForm.amount) <= 0) {
        dispatch(setModalState({ type: "error", show: true, message: t('depositToken.minAmount') }));
        return;
      }
      try {
        const tokens = network.token.filter((token: any) => token.code === xenoDepositForm.tokenType)
        if (tokens.length === 0) return;
        await _deposit(
          {
            contractAddress: tokens[0].address,
            chainId: network.chainId,
            from: String(wallet?.address),
            to: String(walletCompanyOfToken(xenoDepositForm.tokenType)),
            value: xenoDepositForm.amount,
            unit: xenoDepositForm.tokenType
          },
          web3Api,
          {
            transactionHash(hash: string, value?: string) {
              if (hash) {
                complete()

                // processingTransaction(hash)
              }
            },
            receipt(receipt: any) {
              if (receipt.blockHash) {
                // complete()
              }
            },
            error(error: any) {
              let messageError = error.code ? t('errors.' + error.code) : error.message
              messageError = ('errors.' + error.code) === messageError ? error.message : messageError
              transactionError(messageError)
            }
          }
        );
      } catch (error) {
        closeModal()
        console.log(error);
      }
    }
  }

  return <Modal
    className={`point-buy container-center-horizontal status-open ${isShowBuyCredit() && 'align_center'}`}
    onAfterClose={() => {
      setXenoDepositForm(undefined);
      setXenoBuyForm(undefined);
      onClose();
      dispatch(setStopBackScroll(false));
    }}
    isOpen={show}
    onAfterOpen={() => { dispatch(setStopBackScroll(true)); afterOpenModal(); }}
    onRequestClose={closeModal}
    contentLabel="Confirm Modal"
    style={modalStyles}
    id="modal"
  >
    {isLoading && <Loading />}
    {!isLoading && (<>
      {(!paymentMethod) && <PaymentMethodInput
        initValue={false}
        isTokenBuy={false}
        onClose={closeModal}
        onSubmit={handlePaymentMethod} />}
      {paymentMethod && (<>
        {isRequiredConnectWallet() && <ConnectWalletInput initValue={false} onClose={() => {
          closeModal()
        }} onSubmit={handleConnectWallet} />}

        {isShowBuyCrypto() && <XenoDepositInput
          initValue={xenoDepositForm}
          isConfirm={false}
          paymentMethod={paymentMethod}
          onClose={closeModal}
          onSubmit={handleCrypto} />}

        {isShowBuyCredit() && <XenoBuyInput
          initValue={xenoBuyForm}
          onClose={closeModal}
          onSubmit={(data: IXenoBuyForm) => {
            setXenoBuyForm(data);
          }} />}

        {isShowPayment() && <CardTransaction
          initValue={initCardTransaction(xenoBuyForm)}
          onClose={closeModal}
          onSubmit={() => {
          }} />}
      </>)}

    </>)}
  </Modal>
}
