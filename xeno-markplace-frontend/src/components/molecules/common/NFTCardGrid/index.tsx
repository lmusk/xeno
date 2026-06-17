import React from "react";
import NFTCardInfiniteScrolling from "@components/molecules/common/NFTCardInfiniteScrolling";

export interface Props {
  items: INftItem[];
  nextPage: () => void;
  loading?: boolean;
  fetching: boolean;
}

export default function NFTCardGrid({ items, nextPage, loading, fetching }: Props) {
  return <>
    <div className="card active">
      <div className="card__cnt">
        <div className="card__cnt--box">
          <div className="card__cnt--box--row">
            {loading && <>
              {Array(7).fill(0).map((_, index) => <div key={index} className="card-xeno skeleton">
                <img className="card-xeno--img" src="/img/holding-item-list/icon_no_item.png" alt="" />
              </div>)}
            </>}
            {!loading && <>
              <NFTCardInfiniteScrolling
                items={items}
                nextPage={nextPage} />
              {(!loading && (!items || items.length === 0)) && <>
                {Array(7).fill(0).map((_, index) => <div key={index} className="card-xeno">
                  <img className="card-xeno--img" src="/img/holding-item-list/icon_no_item.png" alt="" />
                </div>)}
              </>}
            </>}
            {fetching && <div className="card-xeno skeleton">
              <img className="card-xeno--img" src="/img/holding-item-list/icon_no_item.png" alt="" />
            </div>}
            {Array(7).fill(0).map((_, index) => <div key={index} className="card-xeno-unnone"/>)}
          </div>
        </div>
      </div>
    </div>
  </>;
}
