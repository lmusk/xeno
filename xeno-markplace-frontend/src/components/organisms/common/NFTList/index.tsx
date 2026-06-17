import React, {useEffect} from 'react';
import {ITableNftData} from "@components/molecules/profile/InventoryMenu/data";

const ApListNFT = ({nfts}: ITableNftData) => {
  console.log('nfts', nfts)
  return (
    <>
      <div className="x6727">
        <div className="x44">
          {
            // !loading &&
            nfts?.map((value: any, index: number) => {
              if (value.id === null) {
                return (
                  <div key={index} className="x44-item"></div>);
              }
              return (
                <div key={index} className="x44-item"></div>
              );
            })
          }
        </div>
      </div>
    </>
  );
}
export default ApListNFT
