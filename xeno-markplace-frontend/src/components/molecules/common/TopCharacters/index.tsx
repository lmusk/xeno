import XenoPlate from "@components/molecules/common/XenoPlate";
import { useTranslation } from "next-export-i18n";
import { getXENORarity, getXENORarityFromGPassiveUnit } from "@constants/XENORarity";
import { getXENOClass } from "@constants/XENOClass";
import {
  IMarketNFTArtParams,
  IMarketNFTCharacterParams, IMarketNFTCharmParams, IMarketNFTWeaponParams,
  MarketNFTCharacter,
  MarketNFTCharm
} from "@api/marketNftSearchApi";
import { INFTType, NFTType } from "@constants/NFTType";
import WeaponPlate from "@components/molecules/common/WeaponPlate";
import { getWEAPONRarity } from "@constants/WEAPONRarity";
import React from "react";
import CharmPlate from "@components/molecules/common/CharmPlate";
import NFTArtPlate from "@components/molecules/common/NFTArtPlate";
import { getCharmRarity } from "@constants/CHARMRarity";
import { selectLanguage } from "@redux/slices/authSlice";
import { useAppSelector } from "@hook/index";
import Image from "next/image";
import { getCharmParts } from "@constants/CHARMParts";
import { getNFTARTRarity } from "../../../../constants/NFTARTRarity";
import { useSessionStorage } from "react-use";

export interface Props {
  items: any[];
  title: string,
  loading: boolean,
  activeNFT: INFTType
}

export default function TopCharacters({ items, title, loading, activeNFT }: Props) {
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);
  const [_, setXenoParams] = useSessionStorage<IMarketNFTCharacterParams>("market-xeno-params", {
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const [artParams, setArtParams] = useSessionStorage<IMarketNFTArtParams>("market-art-params", {
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const [charmParams, setCharmParams] = useSessionStorage<IMarketNFTCharmParams>("market-charm-params", {
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const [weaponParams, setWeaponParams] = useSessionStorage<IMarketNFTWeaponParams>("market-weapon-params", {
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const linkDetail = () => {
    if (activeNFT.code === NFTType.XENO.code) {
      setXenoParams({
        page: 1,
        pageSize: 10,
        order: "-created_at",
        rarity: ["1", "21"]
      });
      window.location.href = (`/market`);
    } else if (activeNFT.code === NFTType.GENESIS.code) {
      setXenoParams({
        page: 1,
        pageSize: 10,
        order: "-created_at",
        rarity: ["15", "14", "13", "12", "11", "20"]
      });
      window.location.href = (`/market`);
    } else {
      if (activeNFT.code === NFTType.NFT_ART.code) {
        setArtParams({
          page: 1,
          pageSize: 10,
          order: "-created_at"
        });
      }
      if (activeNFT.code === NFTType.WEAPON.code) {
        setWeaponParams({
          page: 1,
          pageSize: 10,
          order: "-created_at"
        });
      }
      if (activeNFT.code === NFTType.CHARM.code) {
        setCharmParams({
          page: 1,
          pageSize: 10,
          order: "-created_at"
        });
      }
      window.location.href = (`/market?type=${activeNFT.id}`);
    }
  };
  return <>
    <div className="list-container__list">
      <div className="list-container__show-all-label">
        <a href="javascript:void(0)" onClick={linkDetail}>{t("marketTop.view_more")}</a>
      </div>

      <div className="list-content">
        <div className="list-content-bg"></div>
        <div className="list-content--content">
          <div className="list-content--content--title-cnt">
            <div className="list-content--content--title-cnt--Tbox">
              <div className="list-content--content--title-cnt--Tbox--line"></div>
              <h2 className="list-content--content--title-cnt--Tbox--title">{title}</h2>
            </div>
          </div>

          <div className="scroll-top">
            <div className="list-content__items">
              {loading && <>
                <div className="list-content__item skeleton">
                  <Image className="xeno-plate guardian-card" src="/img/xeno-plate@1x.png" alt=""
                         width={260}
                         height={380}
                         sizes="100vw"
                         style={{
                           height: "auto",
                           display: "block"
                         }} />
                </div>
                <div className="list-content__item skeleton">
                  <Image className="xeno-plate guardian-card" src="/img/xeno-plate@1x.png" alt=""
                         width={260}
                         height={380}
                         sizes="100vw"
                         style={{
                           height: "auto",
                           display: "block"
                         }} />
                </div>
                <div className="list-content__item skeleton">
                  <Image className="xeno-plate guardian-card" src="/img/xeno-plate@1x.png" alt=""
                         width={260}
                         height={380}
                         sizes="100vw"
                         style={{
                           height: "auto",
                           display: "block"
                         }} />
                </div>
                <div className="list-content__item skeleton">
                  <Image className="xeno-plate guardian-card" src="/img/xeno-plate@1x.png" alt="" width={260}
                         height={380}
                         sizes="100vw"
                         style={{
                           height: "auto",
                           display: "block"
                         }} />
                </div>
              </>}

              {!loading && <>
                {(activeNFT.code === NFTType.XENO.code || activeNFT.code === NFTType.GENESIS.code) && items.map((nftItem: MarketNFTCharacter, index) => {
                  return nftItem?.details.character && <div key={index} className="list-content__item">
                    <XenoPlate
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
                      }} />
                  </div>;
                })}
                {activeNFT.code === NFTType.WEAPON.code && items.map((nftItem, index) => {
                  return nftItem.details.weapon && <div key={index} className="list-content__item">
                    <WeaponPlate item={{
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
                    }} />
                  </div>;
                })}
                {activeNFT.code === NFTType.CHARM.code && items.map((nftItem: MarketNFTCharm, index) => {
                  return nftItem.details.charm && <div key={index} className="list-content__item">
                    <CharmPlate item={{
                      ownerUserId: nftItem.ownerUserId,
                      nftId: nftItem.nftId,
                      serialId: nftItem?.serialId,
                      name: language === "en" ? nftItem.details.charm?.nameEn : nftItem.details.charm?.nameJp,
                      rarity: getCharmRarity(nftItem.details.charm?.rarity)?.code,
                      parts: getCharmParts(nftItem.details.charm?.parts.toString(), t)?.code,
                      series: language === "en" ? nftItem.details.charm?.series.nameEn : nftItem.details.charm?.series.nameJp,
                      sellingPrice: nftItem.sellingPrice,
                      imageUri1: nftItem.localImageUri1,
                      imageUri2: nftItem.localImageUri2
                    }} />
                  </div>;
                })}
                {activeNFT.code === NFTType.NFT_ART.code && items.map((nftItem, index) => {
                  return <div key={index} className="list-content__item">
                    <NFTArtPlate item={{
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
                    }} />
                  </div>;
                })}
              </>}
            </div>
          </div>
        </div>
      </div>
    </div>
  </>;
}
