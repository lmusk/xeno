import {memo, useEffect, useState} from "react"
import {useAppDispatch, useAppSelector} from "@hook/index"
import {useTranslation} from "next-export-i18n";
import NFTDepositConfirm from "@components/organisms/modal/NFTDepositConfirm";
import {setModalState} from "@redux/slices/commonSlice";
import {selectCurrentUser} from "@redux/slices/userMeSlice";
import {selectWallet, selectWeb3Api, WalletType} from "@redux/slices/walletSlice";
import Loading from "@components/organisms/common/Loading";
import ConnectWalletInput from "@components/molecules/profile/form/ConnectWalletInput";
import MyNFTDeposits from "@components/molecules/profile/MyNftDesposits";
import useConnectWallet from "@hook/useConnectWallet";
import {depositNft, ownerNftTokenIds} from "@web3/nftToken";
import {getNftTokens, selectNFTTokens} from "@redux/slices/nftSlice";
import {NFTDetail} from "@api/nftApi";
import {useRouter} from "next/navigation";
import { selectMySettings } from "@redux/slices/initialSlice";
import { MappingToken2WalletDevisions, supportNetworksOfNetworkId } from "@constants/utils";
import { checkNetwork } from "@web3/featureWeb3";

export type Step = 'SHOW' | 'CONNECT_WALLET' | 'CONFIRM'

const NFTDeposit = memo(
  () => {
    const {t} = useTranslation();
    const router = useRouter();
    const dispatch = useAppDispatch();
    const {data: user} = useAppSelector(selectCurrentUser);
    const web3Api = useAppSelector(selectWeb3Api);
    const nftTokens = useAppSelector(selectNFTTokens);
    const { data: mySettings } = useAppSelector(selectMySettings);

    const {requiredConnectWallet, connectMetamask, connectWalletConnect} = useConnectWallet()

    const {data: wallet} = useAppSelector(selectWallet);

    const [step, setStep] = useState<Step>()

    const [isLoading, setLoading] = useState(false)

    const [isLoadingNft, setLoadingNft] = useState(false)

    const [nftConfirm, setNftConfirm] = useState<NFTDetail>()
    const [modalIsOpenNFTDepositConfirm, setIsOpenNFTDepositConfirm] = useState(false)

    const isRequiredConnectWallet = () => step && (step === "CONNECT_WALLET");
    const isShowNFTS = () => step && (step === "SHOW");
    const isShowNFTConfirm = () => step && (step === "CONFIRM");

    useEffect(() => {
      web3Api &&  requiredConnectWallet({
        type: "NFT_DEPOSIT",
        onRequiredConnectWallet: () => setStep("CONNECT_WALLET"),
        onOwnerWalletAddress: () =>  setStep("SHOW"),
        onError: () => setStep("SHOW")
      })
    }, [web3Api])

    useEffect( () => {
      isShowNFTS() && loadNft()
    }, [step])

    const loadNft = async () => {
      setLoadingNft(true)
      // @ts-ignore
      await checkNetwork(web3Api, supportNetworksOfNetworkId(2).chainId, (e: any) => {

      })

      web3Api && ownerNftTokenIds(web3Api).then((data:string[]) => {
        dispatch(getNftTokens({nftTokenIds: data})).unwrap().finally(()=>setLoadingNft(false))
      })
    }

    const handleConnectWallet = async (method: WalletType) => {
      setLoading(true)
      method === "metamask"
        ? connectMetamask(process.env.NEXT_PUBLIC_NETWORK, (err:any) => {
          setStep("SHOW")
          setLoading(false)
        })
        : connectWalletConnect(process.env.NEXT_PUBLIC_NETWORK, (err: any) => {
          setStep("SHOW")
          setLoading(false)
        })
    }

    function showNftDepositConfirm(nft: NFTDetail) {
      setNftConfirm(nft)
      setIsOpenNFTDepositConfirm(true)
    }

    function complete() {
      setIsOpenNFTDepositConfirm(false)

      dispatch(
        setModalState({
          type: "success",
          show: true,
          message: t("nftDeposit.sendSuccess")
        })
      );
      loadNft()
      setLoadingNft(false)

    }

    function transactionError(messageError: string) {
      console.log("transactionError: ", messageError)
      setIsOpenNFTDepositConfirm(false)
      dispatch(
        setModalState({
          type: "error",
          show: true,
          message: messageError
        })
      );
      setLoadingNft(false)
    }
    const walletCompanyOfToken = (tokenType: string) => mySettings?.companyWallets
      ?.find(companyWallet => MappingToken2WalletDevisions[tokenType] === companyWallet.division)
      ?.walletAddress || ""
    function handleConfirmNFT(nft: NFTDetail) {
      setLoadingNft(true)
      depositNft({
          from: String(wallet?.address),
          to: walletCompanyOfToken("NFT_DEPOSIT"),
          value: nft.nftTokenId,
          unit: "XENO_NFT",
        }, web3Api, {
          transactionHash(transactionHash: any) {
            if (transactionHash) {
            complete()
          }},
          receipt(receipt: any) {
            // if (receipt.blockHash) {
            //   complete()
            // }
          },
          error(error: any) {
            console.log(error)
            let messageError = error.code ? t('errors.' + error.code) : error.message
            messageError = ('errors.' + error.code) === messageError ? error.message : messageError
            transactionError(messageError)
          }
        })
    }
    return (
      <>
        {isLoading && <Loading/>}
        {!isLoading && (<>
          {isRequiredConnectWallet() && <ConnectWalletInput initValue={false}
                                                            onClose={() => {  router.push('/profile/dashboard')}}
                                                            onSubmit={handleConnectWallet}/>}
          <MyNFTDeposits initValue={nftTokens.data || []}
                                         isLoading={isLoadingNft}
                                         onConfirm={showNftDepositConfirm}/>

          <NFTDepositConfirm initShow={modalIsOpenNFTDepositConfirm}
                             data={nftConfirm}
                             isLoading={isLoadingNft}
                             onConfirm={(data) => handleConfirmNFT(data)}
                             onClose={() => setIsOpenNFTDepositConfirm(false)}/>
        </>)}
      </>
    )
  })


NFTDeposit.displayName = "NFTDeposit"
export default NFTDeposit
