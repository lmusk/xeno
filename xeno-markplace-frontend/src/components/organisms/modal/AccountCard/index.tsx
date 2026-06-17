import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { setModalState, setStopBackScroll } from "@redux/slices/commonSlice";
import { useTranslation } from "next-export-i18n";
import Loading from "@components/organisms/common/Loading";
import AccountCardInput from "@components/molecules/profile/form/AccountCardInput";
import { selectFincode } from "@redux/slices/fincodeSlice";
export interface Props {
  initValue: boolean;
  onClose: () => void;
  complete: () => void;
}
export default function AccountCard({ initValue, onClose, complete }: Props) {
  const { t } = useTranslation();

  const [isLoading, setLoading] = useState(false);
  const [show, setShow] = useState(initValue);
  const dispatch = useAppDispatch();

  useEffect(() => {
    setShow(initValue);
  }, [initValue]);

  function afterOpenModal() {
    // references are now sync'd and can be accessed.
    dispatch(setStopBackScroll(true))
  }

  function closeModal() {
    setLoading(false);
    setShow(false);
    dispatch(setStopBackScroll(false));
  }


  return <Modal
    className="container-center-horizontal status-open credit_card_modal"
    onAfterClose={onClose}
    isOpen={show}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    contentLabel="Confirm Modal"
    style={modalStyles}
    id="modal"
  >
    {isLoading && <Loading />}
    {!isLoading && (<>
      <AccountCardInput
        complete={complete}
        onCloseModal={onClose}
        onSubmit={() => { }} />
    </>)}
  </Modal>;
}
