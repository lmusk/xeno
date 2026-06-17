import React, { useEffect } from "react";
import { MarketNFTCharm } from "@api/marketNftSearchApi";
import CharmPlate from "@components/molecules/common/CharmPlate";
import { getCharmRarity } from "@constants/CHARMRarity";
import { getCharmParts } from "@constants/CHARMParts";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";
import { useInView } from "react-intersection-observer";

export interface Props {
  items: MarketNFTCharm[];
  loading: boolean;
  fetching: boolean;
  nextPage: () => void;
}

const CharmPlateItems =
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
          {items && items.length > 0 && items.map((nftItem: MarketNFTCharm, index) => {
            const lastElement = index === items.length - 1;
            return nftItem.details.charm
              && <CharmPlate ref={lastElement ? ref : null}
                             key={index}
                             item={{
                               ownerUserId: nftItem.ownerUserId,
                               nftId: nftItem.nftId,
                               serialId: nftItem.serialId,
                               name: language === "en" ? nftItem.details.charm?.nameEn : nftItem.details.charm?.nameJp,
                               rarity: getCharmRarity(nftItem.details.charm?.rarity)?.code,
                               parts: getCharmParts(nftItem.details.charm?.parts.toString(), t)?.code,
                               series: language === "en" ? nftItem.details.charm?.series.nameEn : nftItem.details.charm?.series.nameJp,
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
export default CharmPlateItems;
