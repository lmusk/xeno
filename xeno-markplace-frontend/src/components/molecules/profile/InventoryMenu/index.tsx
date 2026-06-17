import React from "react";
import { Props } from "./data";
import { NFTType } from "@constants/NFTType";
import {useRouter} from "next/router";
import { useTranslation } from "next-export-i18n";

const InventoryMenu = ({ handlePageClick, items, activeCode }: Props) => {
  const router = useRouter();
  const {t} = useTranslation();
  return (
    <div className="category">
      {
        Object.entries(NFTType)
          .filter(([key, value], index) => value !== NFTType.NONE && value !== NFTType.GENESIS )
          .map(([key, value], index) => {
            const typeMapping = items?.find(x => x.nftTypeCode === value.code);
            return <div key={index}
                        className={`category__cnt ${((!activeCode && index === 0) || activeCode.code === value.code) ? "active" : ""} btn-ripple`}
                        onClick={() => handlePageClick(0, {
                          id: typeMapping?.nftTypeId || value.id,
                          code: value.code,
                          icon: value.icon
                        })}>
              <div className="category__cnt--box">
                <div className="category__cnt--box--text-box">
                  <p className="category__cnt--box--text-box--text">{value.code}</p>
                </div>
                <div className="category__cnt--box--icon-box">
                  <img className="category__cnt--box--icon-box--img" src={value.icon} alt="" />
                </div>
                <div className="category__cnt--box--count-box">
                  <p
                    className="category__cnt--box--count-box--text">{typeMapping?.quantity || 0}</p>
                </div>
              </div>
            </div>
          })
      }
      {/*<div className="category__button">*/}
      {/*  <div className="category__button--cnt btn-ripple circle-btn" onClick={() => router.push('/profile/inventory')}>*/}
      {/*    <p className="category__button--cnt--text">{t("nft.viewAll")}</p>*/}
      {/*  </div>*/}
      {/*</div>*/}
    </div>
  );
};
export default InventoryMenu;
