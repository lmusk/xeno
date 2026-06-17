import Modal from "react-modal";
import {modalStyles} from "@constants/modal";
import {useEffect, useState} from "react";
import TokenBuyInput, {ITokenBuyForm} from "@components/molecules/profile/form/TokenBuyInput";
import TokenDepositInput, {ITokenDepositForm} from "@components/molecules/profile/form/TokenDepositInput";
import {useAppDispatch, useAppSelector} from "@hook/index";
import {getAccountsWallet, selectWallet, selectWeb3Api, WalletType} from "@redux/slices/walletSlice";
import {setModalState, setStopBackScroll} from "@redux/slices/commonSlice";
import {useTranslation} from "next-export-i18n";
import {_deposit} from "@web3/depositToken";
import Loading from "@components/organisms/common/Loading";
import {checkNetwork} from "@web3/featureWeb3";
import PaymentMethodInput, {IPaymentMethod} from "@components/molecules/profile/form/PaymentMethodInput";
import ConnectWalletInput from "@components/molecules/profile/form/ConnectWalletInput";
import useConnectWallet from "@hook/useConnectWallet";
import CardTransaction from "@components/molecules/profile/form/CardTransactionInput";
import { getTokens, getTokenTransactions, selectTokens } from "@redux/slices/tokenSlice";
import { MappingToken2WalletDevisions, TokenTypes } from "@constants/utils";
import { selectMySettings } from "@redux/slices/initialSlice";
import {selectLanguage} from "@redux/slices/authSlice";

export interface Props {
  initValue: boolean;
  onClose: () => void;
}

export default function TokenBuy({initValue, onClose}: Props) {
  const {t} = useTranslation();
  const {data: tokens} = useAppSelector(selectTokens);
  const {data: wallet} = useAppSelector(selectWallet);
  const { data: mySettings } = useAppSelector(selectMySettings);

  const dispatch = useAppDispatch();
  const web3Api = useAppSelector(selectWeb3Api);
  const language = useAppSelector(selectLanguage)

  const {validateOwnerWalletAddress, connectMetamask, connectWalletConnect} = useConnectWallet()
  const [isLoading, setLoading] = useState(false);
  const [show, setShow] = useState(initValue);
  const [paymentMethod, setPaymentMethod] = useState<IPaymentMethod>();
  const [tokenDepositForm, setTokenDepositForm] = useState<ITokenDepositForm>();
  const [tokenBuyForm, setTokenBuyForm] = useState<ITokenBuyForm>();

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(getAccountsWallet({web3Item: web3Api, type: wallet?.walletType}));
    dispatch(setStopBackScroll(true));

  }

  function closeModal() {
    setLoading(false);
    setShow(false);
    setPaymentMethod(undefined)
    dispatch(setStopBackScroll(false));
  }

  const handleCredit = (data: ITokenBuyForm) => {
    if (!tokenBuyForm || paymentMethod?.method !== 'CREDIT') return;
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
    console.log("transactionError: ", messageError)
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

    const {network, method} = data;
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
      ? connectMetamask(network?.chainId, (err:any) => {
        if (err) closeModal()
        setLoading(false)
      })
      : connectWalletConnect(network?.chainId, (err: any) => {
        if (err) closeModal()
        setLoading(false)
      })
  }
  const walletCompanyOfToken = (tokenType: string) => mySettings?.companyWallets
    ?.find(companyWallet => MappingToken2WalletDevisions[tokenType] === companyWallet.division)
    ?.walletAddress || ""
  const handleCrypto = async (tokenDepositForm: ITokenDepositForm) => {
    setTokenDepositForm(tokenDepositForm)
    if (!tokenDepositForm || !paymentMethod?.network || paymentMethod?.method !== 'CRYPTO') return;
    setLoading(true);
    const network = paymentMethod.network
    if (web3Api && tokenDepositForm) {
      if (!web3Api || !tokenDepositForm) return;
      if (Number(tokenDepositForm.amount) <= 0) {
        dispatch(setModalState({type: "error", show: true, message: t('depositToken.minAmount')}));
        return;
      }
      try {
        const tokens = network.token.filter((token: any) => token.code === tokenDepositForm.tokenType)
        if (tokens.length === 0) return;
        await _deposit(
          {
            contractAddress: tokens[0].address,
            chainId: network.chainId,
            from: String(wallet?.address),
            to: String(walletCompanyOfToken(tokenDepositForm.tokenType)),
            value: tokenDepositForm.amount,
            unit: tokenDepositForm.tokenType
          },
          web3Api,
          {
            transactionHash(hash: string, value?: string) {
              if (hash) {
                // processingTransaction(hash)
                complete()
              }
            },
            receipt(receipt: any) {
              if (receipt.blockHash) {
                // complete()
              }
            },
            error(error: any) {
              console.log("error: ", error)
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

  function findTokenId(tokenType: string) {
    return tokens?.find(item => item.tokenCode === tokenType)?.id;
  }

  function isRequiredConnectWallet() {
    return !web3Api && paymentMethod?.method === "CRYPTO";
  }

  function isShowTokenBuyCrypto() {
    return web3Api && paymentMethod?.method === "CRYPTO"
  }

  function isShowTokenBuyCredit() {
    return !tokenBuyForm && paymentMethod?.method === "CREDIT"
  }

  function isShowPayment() {
    return tokenBuyForm && paymentMethod?.method === "CREDIT"
  }

  function initCardTransaction(tokenBuyForm?: ITokenBuyForm) {
    return {
      lang: language || "jp",
      point: tokenBuyForm?.amount || 0,
      tokenId: TokenTypes[`${tokenBuyForm?.tokenType}`] || 0,
      amountUSD: tokenBuyForm?.amountUSD || 0,
      amountJPY: tokenBuyForm?.amountJPY || 0
    };
  }

  return <Modal
    className={"point-buy container-center-horizontal status-open align_center " + (isShowPayment() && 'credit_card_modal')}
    onAfterClose={() => {
      setTokenDepositForm(undefined);
      setTokenBuyForm(undefined);
      // dispatch(getTokens())
      onClose();
    }}
    isOpen={show}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    contentLabel="Confirm Modal"
    style={modalStyles}
    id="modal"
  >
    {isLoading && <Loading/>}
    {!isLoading && (<>

      {(!paymentMethod) && <PaymentMethodInput
        initValue={false}
        isTokenBuy={true}
        onClose={closeModal}
        onSubmit={handlePaymentMethod}/>}

      {paymentMethod && (<>
        {isRequiredConnectWallet() && <ConnectWalletInput initValue={false} onClose={() => {
          closeModal()
        }} onSubmit={handleConnectWallet}/>}

        {isShowTokenBuyCrypto() && <TokenDepositInput
          initValue={tokenDepositForm}
          paymentMethod={paymentMethod}
          onClose={closeModal}
          onSubmit={(data: ITokenDepositForm) => {
            handleCrypto(data);
          }}/>}

        {isShowTokenBuyCredit() && <TokenBuyInput
          initValue={tokenBuyForm}
          onClose={closeModal}
          onSubmit={(data: ITokenBuyForm) => {
            setTokenBuyForm(data);
          }}/>}

        {isShowPayment() && <CardTransaction
          initValue={initCardTransaction(tokenBuyForm)}
          onClose={(userReject) => {
            if (userReject !== "quit") {
              dispatch(getTokens());
              dispatch(getTokenTransactions({page: 1, page_size: 3}));
            }
            closeModal()
          }}
          onSubmit={() => {
          }}/>}
      </>)}

    </>)}
  </Modal>
}
