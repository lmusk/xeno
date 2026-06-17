import React from "react";
import { SaleInfo } from "@constants/NFTSale";
import { NFTDetail } from "@api/nftApi";

export interface Props {
  item: SaleInfo;
  nfts: NFTDetail[];
  onClose?: (type?: "SUCCESS") => void;
}

const SaleItemOpenForm = ({ item, nfts, onClose }: Props) => {
  const nftsExceptLast = nfts.slice(0, nfts.length - 1);
  return (
    <div className="bl_saleItem">
      <img
        className="bg-img"
        src="/img/nft-box/bg_sale_result.jpg"
        alt="Sale Background"
      />

      <div className="bl_saleItem-contents">
        <div className="nftbox-modal-inner mxw_1000">
          <div className="img-wrapper">
            <img
              className="eff_a"
              src="/img/nft-box/eff_a.png"
              alt="Effect A"
            />
            <img
              className="eff_b"
              src="/img/nft-box/eff_b.png"
              alt="Effect B"
            />
            <img
              className="eff_c"
              src="/img/nft-box/eff_c.png"
              alt="Effect C"
            />

            {item.nftListCount === 10 && (
              <div className="el_grid">
                {nftsExceptLast.map((nft) => (
                  <div className="nft-img" key={nft.id}>
                    <img
                      className="icon_l"
                      src="/img/nft-box/icon_nft.png"
                      alt="NFT Icon"
                    />
                    <img
                      src={nft.localImageUri2}
                      alt={nft.name || "NFT Image"}
                    />
                  </div>
                ))}
              </div>
            )}

            <div className={`special-item ${item.nft_sale_package_id === 15 && "only"}`}>
              <div className={`nft-img`}>
                <img
                  className="icon_l"
                  src="/img/nft-box/icon_nft.png"
                  alt="NFT Icon"
                />
                {item.nft_sale_package_id == 15 && <img
                  src={nfts[0].localImageUri2}
                  alt={nfts[0].name || "Special NFT Image"}
                />}
                {item.nft_sale_package_id == 16 && <img
                  src={nfts[10].localImageUri2}
                  alt={nfts[10].name || "Special NFT Image"}
                />}
              </div>
              {item.nftListCount === 10 && <p className="ttl">SPECIAL</p>}
            </div>
          </div>
        </div>

        <div className="dialog-footer">
          <button
            className={`btn negative opening_board_close_btn ${item.nft_sale_package_id === 15 && "only"}`}
            onClick={() => onClose?.()}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaleItemOpenForm;