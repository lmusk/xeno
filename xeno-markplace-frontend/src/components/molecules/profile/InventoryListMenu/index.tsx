import React from "react";
import { Props } from "./data";
import { NFTType } from "@constants/NFTType";

const InventoryListMenu = ({ handlePageClick, items }: Props) => {

  return (
    <div className="inventory-menu">
      {
        Object.entries(NFTType)
          .map(([key, value], index) => {
            const typeMapping = items.find(x => x.nftTypeCode === value.code);
            return <div key={index} className="inventory-menu-btn"
                        onClick={() => handlePageClick(0, {
                          id: typeMapping?.nftTypeId || value.id,
                          code: value.code,
                          icon: value.icon
                        })}
            >
              <p>{value.code}</p>
              <div className="xeno-icon"></div>
              <p>{typeMapping?.quantity || 0}</p>
            </div>
          })
      }
    </div>
  );
};
export default InventoryListMenu;
