import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectModalState, setShow, setStopBackScroll } from "@redux/slices/commonSlice";
import Success from "@components/organisms/modal/Success";
import Failed from "@components/organisms/modal/Failed";
import {useTranslation} from "next-export-i18n";

const StatusModal = () => {
  const {t} = useTranslation()
  const modalState = useAppSelector(selectModalState);
  const dispatch = useAppDispatch();

  return (
    <>
      <Success
        title={t('common.success')}
        message={modalState.message}
        initValue={modalState.show && modalState.type === "success"}
        onClose={() => {
          dispatch(setShow(false))
          dispatch(setStopBackScroll(false));
          modalState.onClose?.()
        }} />
      <Failed
        title={t('common.error')}
        message={modalState.message}
        initValue={modalState.show && modalState.type === "error"}
        onClose={() => {
          dispatch(setShow(false))
          dispatch(setStopBackScroll(false));
          modalState.onClose?.()
        }} />
    </>
  );
};

export default StatusModal;
