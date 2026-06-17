import Modal from "react-modal";
import { modalStyles } from "@constants/modal";
import { useEffect, useState } from "react";
import { NFT, NFTDetail } from "@api/nftApi";
import { useTranslation } from "next-export-i18n";
import useConnectWallet from "@hook/useConnectWallet";
import Loading from "@components/organisms/common/Loading";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useAppDispatch } from "@hook/index";

export interface Props {
  initShow: boolean;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: (data: NFTDetail) => void;
  data?: NFTDetail;
}

export default function NFTDepositConfirm({ initShow, isLoading, onClose, data, onConfirm }: Props) {
  const { validateOwnerWalletAddress } = useConnectWallet()

  const [show, setShow] = useState(initShow);
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  useEffect(() => {
    setShow(initShow);
  }, [initShow]);

  async function afterOpenModal() {
    validateOwnerWalletAddress("NFT_DEPOSIT", closeModal);
    dispatch(setStopBackScroll(true));
  }

  function closeModal() {
    dispatch(setStopBackScroll(false));
    setShow(false);
  }

  const onSubmit = async () => {
    if (data)
      onConfirm(data);
  };

  return <Modal
    className="container-center-horizontal nft_modal status-open"
    isOpen={show}
    onAfterClose={onClose}
    onAfterOpen={ afterOpenModal }
    onRequestClose={closeModal}
    style={modalStyles}
    id="modal"
  >
    {isLoading && <Loading />}
    <div className="modal">
      <div className="dialog nft_modal_content_wrap">
        <div className="dialog-content">
          <div className="dialog-section center">
            <div className="image_side">
              <div className="image_wrap">
                <img
                  src={data?.localImageUri2} />
              </div>
            </div>
          </div>
        </div>
        <div className="notice_text">
          <p className="en">{t('nftDeposit.lockMessage')}</p>
          <p className="en">{t("nftDepositConfirm.question")}</p>
        </div>
        <div className="dialog-footer">
          <div className="dialog-row center nft_modal_flex_gap_25">
            <button className="btn negative" onClick={closeModal}>{t("nftDepositConfirm.cancel")}</button>
            <button className="btn" onClick={() => data && onConfirm(data)}>{t("nftDepositConfirm.deposit")}</button>
          </div>
        </div>
      </div>
    </div>
  </Modal>;
}
