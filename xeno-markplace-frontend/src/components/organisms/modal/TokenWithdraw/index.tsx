import Modal from "react-modal";
import {modalStyles} from "@constants/modal";
import {useEffect, useState} from "react";
import {setModalState, setPageLoading, setStopBackScroll} from "@redux/slices/commonSlice";
import {getTokens, selectTokens, selectWithdrawToken, withdrawToken} from "@redux/slices/tokenSlice";
import {useAppDispatch, useAppSelector} from "@hook/index";
import TokenWithdrawConfirm from "@components/molecules/profile/form/TokenWithdrawConfirm";
import TokenWithdrawInput, {ITokenWithdrawForm} from "@components/molecules/profile/form/TokenWithdrawInput";
import {useTranslation} from "next-export-i18n";
import useConnectWallet from "@hook/useConnectWallet";
import Loading from "@components/organisms/common/Loading";

export interface Props {
  initValue: boolean;
  onClose: () => void;
}

export default function TokenWithdraw({initValue, onClose}: Props) {
  const dispatch = useAppDispatch();
  const [dataForm, setDataForm] = useState<ITokenWithdrawForm>();
  const {data: tokens} = useAppSelector(selectTokens);
  const executeWithdrawToken = useAppSelector(selectWithdrawToken);
  const [isLoading, setLoading] = useState(false);

  const {validateOwnerWalletAddress} = useConnectWallet()

  const {t} = useTranslation();
  const [show, setShow] = useState(initValue);

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  useEffect(() => {
    dispatch(setPageLoading(executeWithdrawToken.loading));
    if (!executeWithdrawToken.loading && executeWithdrawToken.error?.errors?.length > 0) {
      dispatch(setModalState({
        type: "error",
        show: true,
        message: executeWithdrawToken.error.errors[0].error_message
      }));
    }
    if (!executeWithdrawToken.loading && !executeWithdrawToken.error && executeWithdrawToken.data) {
      dispatch(getTokens());
      closeModal();
    }
  }, [executeWithdrawToken]);

  async function afterOpenModal() {
    setLoading(true)
    // references are now sync'd and can be accessed.
    await validateOwnerWalletAddress("TOKEN_WITHDRAW", closeModal)

    setLoading(false)
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    setShow(false);
    dispatch(setStopBackScroll(false));
  }

  const handle = async (dtForm: ITokenWithdrawForm) => {
    if (!dtForm) return;
    const dataGXE = tokens?.find(item => item.tokenCode === "GXE");
    const dataUXE = tokens?.find(item => item.tokenCode === "UXE");
    if (dtForm.tokenType === "GXE" && dataGXE && (dtForm.pointAmount > dataGXE.earnAmount || dtForm.pointAmount > dataGXE.totalAmount)) {
      dispatch(setModalState({type: "error", show: true, message: t('withdrawToken.validateAmount')}));
      return;
    }

    if (dtForm.tokenType === "UXE" && dataUXE && ((dtForm.pointAmount || 0) > dataUXE.earnAmount || (dtForm?.pointAmount || 0) > dataUXE.totalAmount)) {
      dispatch(setModalState({type: "error", show: true, message: t('withdrawToken.validateAmount')}));
      return;
    }

    try {
      const e = await dispatch(withdrawToken({
        networkId: dtForm.networkId,
        tokenId: dtForm.tokenId,
        pointAmount: dtForm?.pointAmount || 0,
        tokenAmount: dtForm?.tokenAmount || 0
      })).unwrap()
      closeModal()
      complete()
    } catch (e) {
      closeModal()
    }

  };

  function complete() {
    dispatch(
      setModalState({
        type: "success",
        show: true,
        message: t("withdrawToken.sendSuccess")
      })
    );
    closeModal()
  }

  return <>
    <Modal
      className={[!dataForm? "point-withdraw" : "point-withdraw-confirm", "container-center-horizontal status-open align_center"].join(" ")}

      isOpen={show}
      onAfterClose={() => {
        setDataForm(undefined);
        onClose();
      }}
      onAfterOpen={afterOpenModal}
      onRequestClose={closeModal}
      contentLabel="Confirm Modal"
      style={modalStyles}
      id="modal"
    >
      {isLoading && <Loading/>}
      {!isLoading && (<>
        {!dataForm && <TokenWithdrawInput
          onClose={closeModal}
          onSubmit={(data: ITokenWithdrawForm) => {
            setDataForm(data);
          }}/>}

        {dataForm && <TokenWithdrawConfirm
          initValue={dataForm}
          onClose={closeModal}
          onSubmit={handle}/>
        }
      </>)}
    </Modal>

  </>;
}
