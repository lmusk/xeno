import React, { useEffect } from "react";
import { MarketNFTCharacter } from "@api/marketNftSearchApi";
import { useInView } from "react-intersection-observer";
import XenoPlate from "@components/molecules/common/XenoPlate";
import { getXENORarity, getXENORarityFromGPassiveUnit } from "@constants/XENORarity";
import { getXENOClass } from "@constants/XENOClass";

export interface Props {
  items: MarketNFTCharacter[];
  loading: boolean;
  fetching: boolean;
  nextPage: () => void;
}

const XenoPlateItems =
  ({ items = [], loading, fetching, nextPage }: Props) => {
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
          {items && items.length > 0 && items.map((nftItem: MarketNFTCharacter, index) => {
            const lastElement = index === items.length - 1;
            return nftItem.details.character && <XenoPlate
              ref={lastElement ? ref : null}
              key={index}
              item={{
                name: nftItem.name,
                ownerUserId: nftItem.ownerUserId,
                nftId: nftItem.nftId,
                serialId: nftItem.serialId,
                rarity: getXENORarityFromGPassiveUnit(nftItem?.details?.character.gPassiveUnit, nftItem?.details?.character.collaboration).code,
                rarityIcon: getXENORarityFromGPassiveUnit(nftItem?.details?.character.gPassiveUnit, nftItem?.details?.character.collaboration).icon,
                class: getXENOClass(nftItem?.details.character?.class).code,
                classIcon: getXENOClass(nftItem?.details.character?.class).icon,
                level: nftItem?.details.character.level,
                earn: nftItem?.details.character.earn,
                earnLv: nftItem?.details.character.earnLevel,
                potential: nftItem?.details.character.potential,
                sellingPrice: nftItem.sellingPrice,
                imageUri2: nftItem.localImageUri2,
                imageUri1: nftItem.localImageUri1,
                passiveSkill1Id: nftItem?.details.character?.passiveSkill1?.passiveId,
                passiveSkill2Id: nftItem?.details.character?.passiveSkill2?.passiveId,
                passiveRerollCount: nftItem.details.character?.passiveRerollCount,
                specialCardId: nftItem?.details.character?.specialSkill?.specialCardId,
                specialLevel: nftItem?.details.character?.specialSkill?.specialLevel,
                getToken: nftItem?.details.character?.getToken,
                tokenLimit: nftItem?.details.character?.tokenLimit,
                passiveLevel1: nftItem?.details.character?.passiveLevel1,
                passiveLevel2: nftItem?.details.character?.passiveLevel2,
                gPassiveUnit: nftItem?.details.character?.g_passive_unit,
                updatedAt: nftItem?.updatedAt
              }} />;
          })}
        </>}
        {fetching && <div className="skeleton xeno-plate">
          <img className="img" src="/img/xeno-plate@1x.png" alt="" />
        </div>}
      </div>
    </>;
  };
export default XenoPlateItems;
