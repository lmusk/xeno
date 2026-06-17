import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import { AxiosError } from "axios";
import {
  setModalState,
  setPageLoading,
  setStopBackScroll,
} from "@redux/slices/commonSlice";
import { useTranslation } from "next-export-i18n";
import { useRouter } from "next/router";
import { getTokens, selectTokens } from "@redux/slices/tokenSlice";
import AddPointForm from "@components/molecules/form/AddPointForm";
import BuyForm from "@components/molecules/form/BuyForm";
import CardTransactionInput from "@components/molecules/profile/form/CardTransactionInput";
import {
  getExchangeRateUSDJPY,
  selectExchangeRateUSDJPY,
  selectMySettings,
} from "@redux/slices/initialSlice";
import {
  MappingToken2WalletDevisions,
  roundUpNumbers,
  TokenTypes,
} from "@constants/utils";
import BigNumber from "bignumber.js";
import {
  selectWallet,
  selectWeb3Api,
  WalletType,
} from "@redux/slices/walletSlice";
import useConnectWallet from "@hook/useConnectWallet";
import { _deposit } from "@web3/depositToken";
import { TokenContract } from "@constants/network";
import { IPaymentMethod } from "@components/molecules/profile/form/PaymentMethodInput";
import { checkNetwork } from "@web3/featureWeb3";
import ConnectWalletInput from "@components/molecules/profile/form/ConnectWalletInput";
import Loading from "@components/organisms/common/Loading";
import { selectLanguage } from "@redux/slices/authSlice";
import SaleItemOpenForm from "@components/molecules/form/SaleItemOpenForm";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import { SaleInfo } from "@constants/NFTSale";
import { buyPack } from "@redux/slices/packSlice";
import { NFTDetail } from "@api/nftApi";

export interface Props {
  item: SaleInfo;
  initValue: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export type Step = "BUY" | "CONNECT_WALLET" | "ADD_POINT" | "CREDIT";

export default function BuySaleItemConfirm({
  initValue,
  onClose,
  onSuccess,
  item,
}: Props) {
  const [show, setShow] = useState(initValue);

  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const router = useRouter();
  const tokens = useAppSelector(selectTokens);
  const { data: mySettings } = useAppSelector(selectMySettings);

  const exchangeRateUSDJPY = useAppSelector(selectExchangeRateUSDJPY);
  const { data: wallet } = useAppSelector(selectWallet);
  const language = useAppSelector(selectLanguage);

  const web3Api = useAppSelector(selectWeb3Api);
  const { validateOwnerWalletAddress, connectMetamask, connectWalletConnect } =
    useConnectWallet();
  const [isLoading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<IPaymentMethod>();
  const [isDisableAddPoint, setDisableAddPoint] = useState(false);
  const [step, stepForm] = useState<Step>();
  const { data: user } = useAppSelector(selectCurrentUser);

  const feeTransaction = () =>
    mySettings?.tokenPurchaseFees?.find(
      (tokenPurchaseFee) => tokenPurchaseFee.tokenId === TokenTypes.EPOp
    )?.purchaseFee || 0;

  const missEPOp = () => {
    const sellingPrice = BigNumber(item.sellingPrice);
    const amount =
      tokens.data?.find((item) => item.id === TokenTypes.EPOp)?.totalAmount ||
      0;
    return sellingPrice.minus(amount).toNumber();
  };

  const isShowAddPointForm = () => !step && missEPOp() > 0;

  const isShowBuyForm = () => !step && missEPOp() <= 0;

  const isRequiredConnectWallet = () => step && step === "CONNECT_WALLET";

  const isCardTransactionForm = () => step && step === "CREDIT";
  useEffect(() => {
    return () => {
      stepForm(undefined);
      setDisableAddPoint(false);
    };
  }, []);

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function afterOpenModal() {
    dispatch(getTokens());
    dispatch(getExchangeRateUSDJPY());
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    setShow(false);
    stepForm(undefined);
    setDisableAddPoint(false);
    dispatch(setStopBackScroll(false));
  }

  function onBuy() {
    if (missEPOp() > 0) {
      return;
    }
    dispatch(
      buyPack({
        nftSalePackageId: item.nft_sale_package_id,
        error: (err: any) => {
          if (err instanceof AxiosError) {
            err.response?.data.errors.map((msg: { error_code: string }) => {
              if (msg.error_code === "C0315") {
                dispatch(setModalState({
                  type: "error",
                  show: true,
                  message: language === "en" ? 'Do not have enough tickets.' : 'チケット枚数が足りません。'
                }));
              } else if (user?.gameUserId == null) {
                dispatch(setModalState({
                  type: "error",
                  show: true,
                  message: language === "en" ? 'Open the game and link your accounts.' : 'ゲームを開き、アカウント連携を行ってください。'
                }));
              } else {
                dispatch(
                  setModalState({
                    type: "error",
                    show: true,
                    message: t(`errors.${msg.error_code}`),
                  })
                );
              }
            });
          } else {
            dispatch(
              setModalState({
                type: "error",
                show: true,
                message: err.message,
              })
            );
          }
        },
        success: (data: NFTDetail[]) => {
          closeModal();
          dispatch(
            openAppModal({
              children: (
                <SaleItemOpenForm
                  item={item}
                  nfts={data}
                  onClose={async (type) => {
                    dispatch(closeAppModal());
                    if (type === "SUCCESS") await router.reload();
                  }}
                />
              ),
              requestOpen: "NFTCardInfiniteScrolling",
              classWrapper: "nft-box-modal",
            })
          );
          dispatch(getTokens());
          onSuccess();
        },
        beforeCall: () => {
          dispatch(setPageLoading(true));
        },
        endCall: () => {
          dispatch(setPageLoading(false));
        },
      })
    );
  }

  function complete() {
    setLoading(false);
    stepForm(undefined);
    setDisableAddPoint(true);
    // onSuccess();
  }

  function processingTransaction(transaction: string) {
    dispatch(
      setModalState({
        type: "success",
        show: true,
        message: t("depositToken.sendSuccess"),
      })
    );
  }

  function transactionError(messageError: string) {
    setDisableAddPoint(false);

    console.log("transactionError: ", messageError);
    dispatch(
      setModalState({
        type: "error",
        show: true,
        message: messageError,
      })
    );
  }
  const walletCompanyOfToken = (tokenType: string) =>
    mySettings?.companyWallets?.find(
      (companyWallet) =>
        MappingToken2WalletDevisions[tokenType] === companyWallet.division
    )?.walletAddress || "";
  const handleCrypto = async (
    amount: number,
    token: TokenContract,
    paymentMethod: IPaymentMethod
  ) => {
    setLoading(true);
    setDisableAddPoint(true);
    const network = paymentMethod.network;

    if (!web3Api || !network) return;
    if (Number(amount) <= 0) {
      dispatch(
        setModalState({
          type: "error",
          show: true,
          message: t("depositToken.minAmount"),
        })
      );
      setLoading(false);
      return;
    }
    try {
      if (!token) return;
      await _deposit(
        {
          contractAddress: token.address,
          chainId: network.chainId,
          from: String(wallet?.address),
          to: String(walletCompanyOfToken(token.code)),
          value: amount,
          unit: token.code,
        },
        web3Api,
        {
          transactionHash(hash: string, value?: string) {
            if (hash) {
              complete();
              processingTransaction(hash);
            }
          },
          receipt(receipt: any) {
            if (receipt.blockHash) {
              // complete();
            }
          },
          error(error: any) {
            console.log("error: ", error);
            let messageError = error.code
              ? t("errors." + error.code)
              : error.message;
            messageError =
              "errors." + error.code === messageError
                ? error.message
                : messageError;
            transactionError(messageError);
          },
        }
      );
    } catch (error) {
      closeModal();
      console.log(error);
    }
  };

  const handleConnectWallet = async (method: WalletType) => {
    setLoading(true);
    const network = paymentMethod?.network;
    method === "metamask"
      ? await connectMetamask(network?.chainId, (err: any) => {
        if (err) {
          // closeModal()
        }
        setLoading(false);
        stepForm(undefined);
      })
      : await connectWalletConnect(network?.chainId, (err: any) => {
        if (err) {
          // closeModal()
        }
        setLoading(false);
        stepForm(undefined);
      });
  };

  async function handlePurchase(data: IPaymentMethod) {
    setLoading(true);
    setPaymentMethod(data);
    const { network } = data;

    if (!(await validateOwnerWalletAddress("TOKEN_PURCHASE", closeModal))) {
      setLoading(false);
      return;
    }

    if (!web3Api) {
      setLoading(false);
      stepForm("CONNECT_WALLET");
      return;
    }

    await checkNetwork(web3Api, network?.chainId, (e: any) => {
      e ? stepForm("CONNECT_WALLET") : stepForm(undefined);
      setLoading(false);
      return;
    });

    const tokens = data.network?.token;
    if (!tokens || tokens?.length < 0) {
      setLoading(false);
      return;
    }
    const token = tokens[0];
    handleCrypto(missEPOp(), token, data);
    setLoading(false);
  }

  return (
    <Modal
      // @ts-ignore
      parentSelector={() => document.querySelector("#modals")}
      id="modal"
      portalClassName={
        !isCardTransactionForm() ? "add-point-confirm sm_modal" : ""
      }
      isOpen={show}
      onAfterClose={onClose}
      onAfterOpen={afterOpenModal}
      onRequestClose={closeModal}
      contentLabel="Confirm Modal"
      style={modalStyles}
      className={`container-center-horizontal status-open ${isCardTransactionForm() && "align_center"
        }`}
    >
      {isLoading && <Loading />}
      {!isLoading && (
        <div className="modal modal-center mt_0to25vh">
          {isShowAddPointForm() && (
            <AddPointForm
              initValue={{
                sellingPrice: item.sellingPrice,
                saleFlag: item.saleFlag,
              }}
              onPurchase={(data: IPaymentMethod) => {
                if (data.method === "CREDIT") {
                  stepForm("CREDIT");
                } else handlePurchase(data);
              }}
              disableSubmit={isDisableAddPoint}
              onSubmit={onBuy}
              onClose={closeModal}
            />
          )}

          {isRequiredConnectWallet() && (
            <ConnectWalletInput
              initValue={false}
              onClose={() => {
                closeModal();
              }}
              onSubmit={handleConnectWallet}
            />
          )}

          {isShowBuyForm() && (
            <BuyForm
              initValue={{
                nftId: item.nftId,
                sellingPrice: item.sellingPrice,
                saleFlag: item.saleFlag,
                // imageUri: item.imageUri,
                // serialId: item.serialId
              }}
              onSubmit={onBuy}
              onClose={onClose}
            />
          )}

          {isCardTransactionForm() && (
            <CardTransactionInput
              initValue={{
                lang: language || "jp",
                point: missEPOp(),
                tokenId: TokenTypes.EPOp,
                amountUSD: BigNumber(missEPOp())
                  .plus(
                    BigNumber(missEPOp())
                      .multipliedBy(feeTransaction())
                      .div(100)
                  )
                  .toNumber(),
                amountJPY: roundUpNumbers(
                  1,
                  1,
                  BigNumber(exchangeRateUSDJPY.data?.rate ?? 0)
                    .multipliedBy(missEPOp())
                    .plus(
                      BigNumber(exchangeRateUSDJPY.data?.rate ?? 0)
                        .multipliedBy(missEPOp())
                        .multipliedBy(feeTransaction())
                        .div(100)
                    )
                    .toNumber(),
                  BigNumber
                ),
              }}
              onClose={(userReject) => {
                stepForm(undefined);
                if (userReject !== "quit") {
                  dispatch(getTokens());
                }
              }}
              onSubmit={() => { }}
            />
          )}
        </div>
      )}
    </Modal>
  );
}
