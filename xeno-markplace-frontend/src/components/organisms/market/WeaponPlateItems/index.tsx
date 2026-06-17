import React, { useEffect } from "react";
import { MarketNFTWeapon } from "@api/marketNftSearchApi";
import WeaponPlate from "@components/molecules/common/WeaponPlate";
import { getWEAPONRarity } from "@constants/WEAPONRarity";
import { getXENOClass } from "@constants/XENOClass";
import { useInView } from "react-intersection-observer";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";

export interface Props {
  items: MarketNFTWeapon[];
  loading: boolean;
  fetching: boolean;
  nextPage: () => void;
}

const WeaponPlateItems =
  ({ items = [], loading, fetching, nextPage }: Props) => {
    const language = useAppSelector(selectLanguage);
    const {t} = useTranslation();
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
            return nftItem.details.weapon && <WeaponPlate ref={lastElement ? ref : null} key={index} item={{
              ownerUserId: nftItem.ownerUserId,
              nftId: nftItem.nftId,
              serialId: nftItem.serialId,
              name: language === "en" ? nftItem.details.weapon?.nameEn : nftItem.details.weapon?.nameJp,
              rarity: getWEAPONRarity(nftItem.details.weapon?.rarity)?.code,
              class: getXENOClass(nftItem.details.weapon?.class)?.code,
              classIcon: getXENOClass(nftItem.details.weapon?.class)?.icon,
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
export default WeaponPlateItems;
