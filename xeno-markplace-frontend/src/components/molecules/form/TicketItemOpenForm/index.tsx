import React from "react";

interface NFTInfo {
  imageUri?: string;
}
export interface Props {
  item: NFTInfo;
  onClose?: (type?: "SUCCESS") => void;
}
const TicketItemOpenForm = ({ item, onClose }: Props) => {
  return (
    <div className="bl_saleItem">
      <img
        className="bg-img"
        src="/img/nft-box/bg_sale_result.jpg"
        alt="effect"
      />
      <div className="bl_saleItem-contents">
        <div className="nftbox-modal-inner mxw_1000">
          <div className="img-wrapper">
            <img className="eff_a" src="/img/nft-box/eff_a.png" alt="" />
            <img className="eff_b" src="/img/nft-box/eff_b.png" alt="" />
            <img className="eff_c" src="/img/nft-box/eff_c.png" alt="" />
            <div className="special-item only">
              <div className="nft-img">
                {/* <img className="icon_l" src="/img/nft-box/icon_nft.png" alt="" /> */}
                <img src={item.imageUri} alt="NFT" />
              </div>
            </div>
          </div>
        </div>
        <div className="dialog-footer">
          <button
            className="btn negative opening_board_close_btn only"
            onClick={async () => {
              onClose?.();
              // await router.push(`/profile/inventory/item/${ticket?.id}`);
            }}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketItemOpenForm;
