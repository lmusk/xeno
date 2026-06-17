import React, {useEffect, useState} from "react";
import NFTCardInventory from "@components/molecules/common/NFTCardInventory";

export interface Props {
  items: INftItem[];
  nextPage: () => void;
  loading?: boolean;
}

export default function InventoryListCard({items, nextPage, loading}: Props) {

  return <div className="plate-content">
    {
      <NFTCardInventory
        items={items}
        nextPage={nextPage}
      />
    }
  </div>
}
