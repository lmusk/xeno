import { Props } from "@components/organisms/market/MarketNFT/type";
import { useAppDispatch, useAppSelector } from "@hook/index";
import React, { useEffect, useState } from "react";
import FilterXeno from "../../modal/FilterXeno";
import FilterWeapon from "../../modal/FilterWeapon";
import FilterNFTArt from "../../modal/FilterNFTArt";
import FilterCharm from "../../modal/FilterCharm";
import { getNFTType, NFTType } from "@constants/NFTType";
import {
  getNftArts,
  getNftCharacters, getNftCharms, getNftWeapons,
  selectMarketNftArts,
  selectMarketNftCharacters, selectMarketNftCharms, selectMarketNftWeapons
} from "@redux/slices/marketNftSearchSlice";
import {
  IMarketNFTArtParams,
  IMarketNFTCharacterParams,
  IMarketNFTCharmParams,
  IMarketNFTWeaponParams, MarketNFTArt, MarketNFTCharacter, MarketNFTCharm, MarketNFTWeapon
} from "@api/marketNftSearchApi";
import { Portal } from "@components/atoms/Portal";
import CharmPlateItems from "@components/organisms/market/CharmPlateItems";
import XenoPlateItems from "@components/organisms/market/XenoPlateItems";
import WeaponPlateItems from "@components/organisms/market/WeaponPlateItems";
import ArtPlateItems from "@components/organisms/market/ArtPlateItems";
import { useRouter } from "next/router";
import Dropdown from "@components/atoms/Dropdown";
import { useTranslation } from "next-export-i18n";
import WeaponInfo from "../../modal/WeaponInfo";
import CharmInfo from "../../modal/CharmInfo";
import XenoInfo from "../../modal/XenoInfo";
import { useSessionStorage } from "react-use";
import { selectMarketActiveNFT, setMarketActiveNFT } from "@redux/slices/initialSlice";
import {setStopBackScroll} from "@redux/slices/commonSlice";
import { InactiveUsers } from "@constants/InactiveUsers";

const MarketNFT =
  (props: Props) => {
    const router = useRouter();
    const { t } = useTranslation();

    const characters = useAppSelector(selectMarketNftCharacters);
    const arts = useAppSelector(selectMarketNftArts);
    const charms = useAppSelector(selectMarketNftCharms);
    const weapons = useAppSelector(selectMarketNftWeapons);

    const activeNFT = useAppSelector(selectMarketActiveNFT)
    const dispatch = useAppDispatch();
    const [artParams, setArtParams] = useSessionStorage<IMarketNFTArtParams>("market-art-params", {
      page: 1,
      pageSize: 10,
      order: "-created_at"
    });
    const [xenoParams, setXenoParams] = useSessionStorage<IMarketNFTCharacterParams>("market-xeno-params", {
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

    const [showFilter, setShowFilter] = useState<boolean>(false);
    const [showFilterCharm, setShowFilterCharm] = useState<boolean>(false);
    const [showFilterWeapon, setShowFilterWeapon] = useState<boolean>(false);
    const [showFilterArt, setShowFilterArt] = useState<boolean>(false);
    const [modalXenoInfo, setModalXenoInfo] = useState(false);
    const [modalCharmInfo, setModalCharmInfo] = useState(false);
    const [modalWeaponInfo, setModalWeaponInfo] = useState(false);

    useEffect(() => {
      if (xenoParams.page > 1 && dataXenos.length === 0) return;
      if (xenoParams && activeNFT && (activeNFT.code === NFTType.XENO.code || activeNFT.code === NFTType.GENESIS.code) && !characters.loading && router.isReady) {
        dispatch(getNftCharacters(xenoParams));
      }

    }, [xenoParams, activeNFT]);

    useEffect(() => {
      if (artParams.page > 1 && dataArts.length === 0) return;

      if (artParams && activeNFT && activeNFT.code === NFTType.NFT_ART.code && !arts.loading && router.isReady) {
        dispatch(getNftArts(artParams));
      }
    }, [artParams, activeNFT]);

    useEffect(() => {
      if (weaponParams.page > 1 && dataWeapons.length === 0) return;

      if (weaponParams && activeNFT && activeNFT.code === NFTType.WEAPON.code && !weapons.loading && router.isReady) {
        dispatch(getNftWeapons(weaponParams));
      }
    }, [weaponParams, activeNFT]);

    useEffect(() => {
      if (charmParams.page > 1 && dataCharms.length === 0) return;

      if (charmParams && activeNFT && activeNFT.code === NFTType.CHARM.code && !charms.loading && router.isReady) {
        dispatch(getNftCharms(charmParams));
      }
    }, [charmParams, activeNFT]);

    const [dataXenos, setDataXenos] = useState<MarketNFTCharacter[]>([]);

    useEffect(() => {

      if (!characters.loading && !characters.error) {

        let dataTemp: MarketNFTCharacter[] = [];
        if (xenoParams?.page && xenoParams?.page === 1) dataTemp = characters.data?.data || [];
        if (xenoParams?.page && xenoParams?.page > 1 && characters.data?.data) dataTemp = [...dataXenos, ...(characters.data?.data || [])];
        // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
        setDataXenos(dataTemp.filter(item => InactiveUsers.includes(item.ownerUserId) == false));
      }
    }, [characters]);

    const [dataWeapons, setDataWeapons] = useState<MarketNFTWeapon[]>([]);

    useEffect(() => {

      if (!weapons.loading && !weapons.error) {

        let dataTemp: MarketNFTWeapon[] = [];
        if (weaponParams?.page && weaponParams?.page === 1) dataTemp = weapons.data?.data || [];
        if (weaponParams?.page && weaponParams?.page > 1 && weapons.data?.data) dataTemp = [...dataWeapons, ...(weapons.data?.data || [])];
        // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
        setDataWeapons(dataTemp.filter(item => InactiveUsers.includes(item.ownerUserId) == false));
      }
    }, [weapons]);

    const [dataCharms, setDataCharms] = useState<MarketNFTCharm[]>([]);

    useEffect(() => {

      if (!charms.loading && !charms.error) {

        let dataTemp: MarketNFTCharm[] = [];
        if (charmParams?.page && charmParams?.page === 1) dataTemp = charms.data?.data || [];
        if (charmParams?.page && charmParams?.page > 1 && charms.data?.data) dataTemp = [...dataCharms, ...(charms.data?.data || [])];
        // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
        setDataCharms(dataTemp.filter(item => InactiveUsers.includes(item.ownerUserId) == false));
      }
    }, [charms]);

    const [dataArts, setDataArts] = useState<MarketNFTArt[]>([]);

    useEffect(() => {

      if (!arts.loading && !arts.error) {

        let dataTemp: MarketNFTArt[] = [];
        if (artParams?.page && artParams?.page === 1) dataTemp = arts.data?.data || [];
        if (artParams?.page && artParams?.page > 1 && arts.data?.data) dataTemp = [...dataArts, ...(arts.data?.data || [])];
        // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する
        setDataArts(dataTemp.filter(item => InactiveUsers.includes(item.ownerUserId) == false));
      }
    }, [arts]);

    useEffect(() => {
      let actNFT = NFTType.XENO;
      if ([NFTType.XENO.id, NFTType.NFT_ART.id, NFTType.WEAPON.id, NFTType.CHARM.id, NFTType.GENESIS.id].includes(Number(router.query.type || "1"))) {
        actNFT = getNFTType(Number(router.query.type || "1"));
      }
      dispatch(setMarketActiveNFT(actNFT));

      if (actNFT.code === NFTType.XENO.code || actNFT.code === NFTType.GENESIS.code) {
        if (!xenoParams) {
          setXenoParams({
            page: 1,
            pageSize: 10,
            order: "-created_at",
            rarity: actNFT.code === NFTType.GENESIS.code ? ["15", "14", "13", "12", "11"] : ["1", "21"]
          });
        } else {
          if (!xenoParams.rarity || xenoParams.rarity.length === 0 || xenoParams.rarity.includes("1")) {
            dispatch(setMarketActiveNFT(NFTType.XENO));
          } else {
            dispatch(setMarketActiveNFT(NFTType.GENESIS));
          }
        }
      }

      return () => {
        clearLocalState();
      };
    }, [router.query.type]);

    useEffect(() => {
      // console.log("Market NFT", "OPEN", xenoParams, "activeNFT", activeNFT);
      if (xenoParams.page > 1 && dataXenos.length === 0) {
        setXenoParams({ ...xenoParams, page: 1 });
      }
      if (weaponParams.page > 1 && dataWeapons.length === 0) {
        setWeaponParams({ ...dataWeapons, page: 1 });
      }
      if (charmParams.page > 1 && dataCharms.length === 0) {
        setCharmParams({ ...dataCharms, page: 1 });
      }
      if (artParams.page > 1 && dataArts.length === 0) {
        setArtParams({ ...dataArts, page: 1 });
      }

      return () => {
        // console.log("Market NFT", "CLOSED", xenoParams, "activeNFT", activeNFT);
      };
    }, []);

    const clearLocalState = () => {
    };

    if (!activeNFT) return <></>;

    const dropdownSelected = (order: string) => {
      if (activeNFT.code === NFTType.CHARM.code) {
        return (order === "-created_at") ? (!charmParams?.order || charmParams?.order === order) : charmParams?.order === order;
      }
      if (activeNFT.code === NFTType.WEAPON.code) {
        return (order === "-created_at") ? (!weaponParams?.order || weaponParams?.order === order) : weaponParams?.order === order;
      }
      if (activeNFT.code === NFTType.NFT_ART.code) {
        return (order === "-created_at") ? (!artParams?.order || artParams?.order === order) : artParams?.order === order;
      }
      if (activeNFT.code === NFTType.XENO.code) {
        return (order === "-created_at") ? (!xenoParams?.order || xenoParams?.order === order) : xenoParams?.order === order;
      }
    };

    return <>
      <div className="xeno-marketplace-list-pc screen">
        <div className="content">
          <div className="bar">
            <Dropdown
              onChange={(value) => {
                setXenoParams({ ...xenoParams, order: value, page: 1 });
                setCharmParams({ ...charmParams, order: value, page: 1 });
                setWeaponParams({ ...weaponParams, order: value, page: 1 });
                setArtParams({ ...artParams, order: value, page: 1 });
              }}
              options={[
                {
                  label: "marketPlace.order_created_at",
                  value: "-created_at",
                  selected: dropdownSelected("-created_at")
                },
                {
                  label: "marketPlace.order_selling_price_desc",
                  value: "selling_price",
                  selected: dropdownSelected("selling_price")
                },
                {
                  label: "marketPlace.order_selling_price_asc",
                  value: "-selling_price",
                  selected: dropdownSelected("-selling_price")
                }
              ]}
            />

            <div id="modal-open" className="filter btn-ripple" onClick={() => {
              if (activeNFT.code === NFTType.CHARM.code)
                setShowFilterCharm(true);
              if (activeNFT.code === NFTType.XENO.code || activeNFT.code === NFTType.GENESIS.code)
                setShowFilter(true);
              if (activeNFT.code === NFTType.WEAPON.code)
                setShowFilterWeapon(true);
              if (activeNFT.code === NFTType.NFT_ART.code)
                setShowFilterArt(true);

              dispatch(setStopBackScroll(true))
            }}>
              <img className="icon-metro-filter" src="/img/icon-metro-filter@1x.png" alt="Icon metro-filter" />
              <label className="filters">{t("marketPlace.filters")}</label>
            </div>
          </div>
          <div className="x6651">
            <h1 className="marketplace-title xeno">{activeNFT.code}
              {activeNFT.code !== NFTType.NFT_ART.code &&
                <span className="img" onClick={() => {
                  if (activeNFT.code === NFTType.CHARM.code)
                    setModalCharmInfo(true);
                  if (activeNFT.code === NFTType.XENO.code || activeNFT.code === NFTType.GENESIS.code)
                    setModalXenoInfo(true);
                  if (activeNFT.code === NFTType.WEAPON.code)
                    setModalWeaponInfo(true);
                }} />
              }
            </h1>
            <div className="x12">
              {activeNFT.code === NFTType.CHARM.code
                && <CharmPlateItems
                  items={dataCharms}
                  fetching={weapons.loading}
                  loading={charms.loading && charmParams.page === 1}
                  nextPage={() => {
                    if ((charms?.data?.data || []).length === charmParams?.pageSize
                      && (charmParams.page + 1) <= (charms.data?.totalPages || 0)) {
                      setCharmParams({ ...charmParams, page: charmParams.page + 1 });
                    }
                  }}
                />
              }
              {(activeNFT.code === NFTType.XENO.code || activeNFT.code === NFTType.GENESIS.code)
                && <XenoPlateItems
                  items={dataXenos}
                  fetching={characters.loading}
                  loading={characters.loading && xenoParams.page === 1}
                  nextPage={() => {
                    if ((characters?.data?.data || []).length === xenoParams?.pageSize
                      && (xenoParams.page + 1) <= (characters.data?.totalPages || 0)) {
                      setXenoParams({ ...xenoParams, page: xenoParams.page + 1 });
                    }
                  }}
                />
              }
              {activeNFT.code === NFTType.WEAPON.code
                && <WeaponPlateItems
                  items={dataWeapons}
                  fetching={weapons.loading}
                  loading={weapons.loading && weaponParams.page === 1}
                  nextPage={() => {
                    if ((weapons?.data?.data || []).length === weaponParams?.pageSize
                      && (weaponParams.page + 1) <= (weapons.data?.totalPages || 0)) {
                      setWeaponParams({ ...weaponParams, page: weaponParams.page + 1 });
                    }
                  }}
                />
              }
              {activeNFT.code === NFTType.NFT_ART.code
                && <ArtPlateItems
                  items={dataArts}
                  fetching={weapons.loading}
                  loading={arts.loading && artParams.page === 1}
                  nextPage={() => {
                    if ((arts?.data?.data || []).length === artParams?.pageSize
                      && (artParams.page + 1) <= (arts.data?.totalPages || 0)) {
                      setArtParams({ ...artParams, page: artParams.page + 1 });
                    }
                  }}
                />
              }
            </div>
          </div>
        </div>
      </div>
      <Portal>
        {activeNFT.code === NFTType.CHARM.code
          && !charms.loading && <FilterCharm
            showFilterCharm={showFilterCharm}
            t={t}
            onClickShowFilter={(data) => setShowFilterCharm(data)}
            initValue={charmParams}
            onChange={(data) => {
              setCharmParams({
                ...{ ...data, page: 1, order: charmParams.order, pageSize: charmParams.pageSize }
              });
            }}
          />}
        {(activeNFT.code === NFTType.XENO.code || activeNFT.code === NFTType.GENESIS.code)
          && !characters.loading && <FilterXeno
          showFilter = {showFilter}
            t={t}
            onClickShowFilter={(data) => setShowFilter(data)}
            initValue={xenoParams}
            onChange={(data) => {
              if (!data.rarity || data.rarity.length === 0 || data.rarity.includes("1")) {
                dispatch(setMarketActiveNFT(NFTType.XENO));
              } else {
                dispatch(setMarketActiveNFT(NFTType.GENESIS));
              }
              setXenoParams({
                ...{ ...data, page: 1, order: xenoParams.order, pageSize: xenoParams.pageSize }
              });
            }}
          />}
        {activeNFT.code === NFTType.WEAPON.code
          && !weapons.loading && <FilterWeapon
            showFilterWeapon={showFilterWeapon}
            t={t}
            onClickShowFilter={(data) => setShowFilterWeapon(data)}
            initValue={weaponParams}
            onChange={(data) => {
              setWeaponParams({
                ...{ ...data, page: 1, order: weaponParams.order, pageSize: weaponParams.pageSize }
              });
            }}
          />}
        {activeNFT.code === NFTType.NFT_ART.code
          && !arts.loading && <FilterNFTArt
            showFilterArt={showFilterArt}
            t={t}
            onClickShowFilter={(data) => setShowFilterArt(data)}
            initValue={artParams}
            onChange={(data) => {
              setArtParams({
                ...{ ...data, page: 1, order: artParams.order, pageSize: artParams.pageSize }
              });
            }} />}
      </Portal>

      <XenoInfo initValue={modalXenoInfo} onClose={() => setModalXenoInfo(false)} />
      <WeaponInfo initValue={modalWeaponInfo} onClose={() => setModalWeaponInfo(false)} />
      <CharmInfo initValue={modalCharmInfo} onClose={() => setModalCharmInfo(false)} />
    </>;
  };
export default MarketNFT;
