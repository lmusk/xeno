import React from "react";
import MobileNFTCardInfiniteScrolling from "@components/molecules/common/mobile/MobileNFTCardInfiniteScrolling";

export interface Props {
  items: INftItem[];
  nextPage: () => void;
  loading?: boolean;
  fetching: boolean;
}

export default function MobileNFTCardGrid({ items, nextPage, loading, fetching }: Props) {

  return <>
    <div className="card-sp">
      <div className="card-sp--cnt">
        <div className="card-sp--cnt--box active">
          {loading && <>
            {Array(4).fill(0).map((_, index) => <div key={index} className="card-sp--cnt--box--img-box skeleton">
              <img className="card-sp--cnt--box--img-box--img" src="/img/holding-item-list/icon_no_item.png" alt="" />
            </div>)}
          </>}

          {!loading && <>
            <MobileNFTCardInfiniteScrolling
              loading={loading}
              items={items}
              nextPage={nextPage}
            />
            {(!loading && (!items || items.length === 0)) && <>
              {Array(8).fill(0).map((_, index) => <div key={index} className="card-sp--cnt--box--img-box">
                <img className="card-sp--cnt--box--img-box--img" src="/img/holding-item-list/icon_no_item.png" alt="" />
              </div>)}
            </>}
          </>}
          {fetching && <div className="card-sp--cnt--box--img-box skeleton">
            <img className="card-sp--cnt--box--img-box--img" src="/img/holding-item-list/icon_no_item.png" alt="" />
          </div>}
        </div>
      </div>
    </div>
  </>;
}
