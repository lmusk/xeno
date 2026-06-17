import React, { useEffect } from "react";
import { MarketNFTArt } from "@api/marketNftSearchApi";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";
import { useInView } from "react-intersection-observer";
import NFTArtPlate from "@components/molecules/common/NFTArtPlate";
import { getNFTARTRarity } from "@constants/NFTARTRarity";
import { getXENORarity } from "@constants/XENORarity";

export interface Props {
  items: MarketNFTArt[];
  loading: boolean;
  fetching: boolean;
  nextPage: () => void;

}

const ArtPlateItems =
  ({ items = [], loading, fetching, nextPage }: Props) => {
    const language = useAppSelector(selectLanguage);
    const { t } = useTranslation();
    const options = {};
    const [ref, inView] = useInView(options);
    useEffect(() => {
      if (inView) {
        nextPage();
      }
    }, [inView]);
    return <>
      <div className="xeno_plate-container">
        {loading && <>
          <div className="skeleton xeno-plate">
            <img className="img" src="/img/xeno-plate@1x.png" alt="" />
          </div>
          <div className="skeleton xeno-plate">
            <img className="img" src="/img/xeno-plate@1x.png" alt="" />
          </div>
          <div className="skeleton xeno-plate">
            <img className="img" src="/img/xeno-plate@1x.png" alt="" />
          </div>
          <div className="skeleton xeno-plate">
            <img className="img" src="/img/xeno-plate@1x.png" alt="" />
          </div>
          <div className="skeleton xeno-plate">
            <img className="img" src="/img/xeno-plate@1x.png" alt="" />
          </div>
        </>}
        {!loading && <>
          {items && items.length > 0 && items.map((nftItem, index) => {
            const lastElement = index === items.length - 1;
            return <NFTArtPlate ref={lastElement ? ref : null} key={index} item={{
              id: nftItem.id,
              ownerUserId: nftItem.ownerUserId,
              nftId: nftItem.nftId,
              serialId: nftItem.serialId,
              name: nftItem.name,
              rarity: getNFTARTRarity(nftItem?.details.art?.rarity)?.code,
              class: getXENORarity(nftItem?.details.art?.rarity)?.icon,
              sellingPrice: nftItem.sellingPrice,
              imageUri1: nftItem.localImageUri1,
              imageUri2: nftItem.localImageUri2
            }} />;
          })}
        </>}
        {fetching && <div className="skeleton xeno-plate">
          <img className="img" src="/img/xeno-plate@1x.png" alt="" />
        </div>}
      </div>
    </>;
  };
export default ArtPlateItems;
