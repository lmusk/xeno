import { Props } from "@components/organisms/market/MarketTop/type";
import BuyNftboxConfirm from "@components/organisms/modal/BuyNftbox";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import React, { useEffect,useState } from "react";
import NewCharacters from "@components/molecules/common/TopCharacters";
import { useTranslation } from "next-export-i18n";
import { useAppDispatch, useAppSelector } from "@hook/index";
import {
  getGenesisNfts, getNftArts, getNftCharms, getNftWeapons,
  getPopularNfts,
  selectGenesisNfts, selectMarketNftArts, selectMarketNftCharms, selectMarketNftWeapons,
  selectPopularNfts
} from "@redux/slices/marketNftSearchSlice";
import { NFTType } from "@constants/NFTType";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import {selectAuthToken, selectLanguage} from "@redux/slices/authSlice";
import AlphaNotice from "@components/organisms/market/AlphaNotice";
import EntryStep from "@components/organisms/modal/EntryModal";
import { NFTBoxSale } from "@constants/NFTBoxSale";
import { getBoxSaleTerm, getSaleTerm } from "../../../../functions/isSaleTerm";
import { InactiveUsers } from "@constants/InactiveUsers";

const MarketTop =
  (props: Props) => {

    const { t } = useTranslation();
    const genesisNfts = useAppSelector(selectGenesisNfts);
    const popularNfts = useAppSelector(selectPopularNfts);
    const weapons = useAppSelector(selectMarketNftWeapons);
    const charms = useAppSelector(selectMarketNftCharms);
    const arts = useAppSelector(selectMarketNftArts);
    const language = useAppSelector(selectLanguage);
    const [modalIsOpenBuyNftbox, setIsOpenBuyNftbox] = useState(false);
    const isConnected = !!useAppSelector(selectAuthToken);

    const dispatch = useAppDispatch();
    const assetCdnHost = process.env.NEXT_PUBLIC_ASSET_CDN_HOST;

    useEffect(() => {
      dispatch(getGenesisNfts());
      dispatch(getPopularNfts());
      dispatch(getNftWeapons({
        page: 1,
        pageSize: 5,
        order: "-created_at"
      }));
      dispatch(getNftCharms({
        page: 1,
        pageSize: 5,
        order: "-created_at"
      }));
      dispatch(getNftArts({
        page: 1,
        pageSize: 5,
        order: "-created_at"
      }));

    }, []);

    let boxSaleInfo = getBoxSaleTerm()
    let saleTerm = getSaleTerm()

    return <div className="marketplace-top xeno-plate-wrapper">
      <div className="bg-top_mv">
        <div className="top_mv">
          <img className="top_mv_img top_mv_img__pc" src={`${assetCdnHost}/banner/top_banner_pc.png`} alt=""
               loading="lazy" />
          <img className="top_mv_img top_mv_img__sp" src={`${assetCdnHost}/banner/top_banner_pc.png`} alt=""
               loading="lazy" />
        </div>
      </div>
      <div className="top_mv">
        <img className="top_mv_img top_mv_img__pc" src={`${assetCdnHost}/banner/top_banner_pc.png`} alt=""
             loading="lazy" />
        <img className="top_mv_img top_mv_img__sp" src={`${assetCdnHost}/banner/top_banner_pc.png`} alt=""
             loading="lazy" />
      </div>
      {boxSaleInfo && (
        <div>
          <div className={`NFT-buyboxbunner ${boxSaleInfo.kinds} ${language === "ja" ? "" : "en"}`} onClick={() => {
            if (isConnected) {
              setIsOpenBuyNftbox(true);
            } else {
              dispatch(openAppModal({
                children: <EntryStep onClose={() => dispatch(closeAppModal())} />,
                requestOpen: "BuyAction",
                classWrapper: "login-out"
              }));
            }
          }}>
            {/* TODO バナーに文字を埋め込んでいるので今はコメントアウト */}
            {/* {language === "ja" && <p className="info">
              <span className="salseStart_ttl">{t("buyNftbox.buynftbox_banner_title")}</span>
              <span className="sale_date">
                {boxSaleInfo.salseDate}
              </span>
            </p>}
            {!(language === "ja") && <p className="info en">
              <span className="salseStart_ttl">{t("buyNftbox.buynftbox_banner_title")}</span>
              <span className={`sale_date ${language === "ja" ? "" : "en"}`}>
                {boxSaleInfo.salseDateEn}
              </span>
            </p>} */}
          </div>
          <div className="markettop-notice">{t("marketTop.buybox_notice")}</div>
          <BuyNftboxConfirm initValue={modalIsOpenBuyNftbox} onClose={() => setIsOpenBuyNftbox(false)} />
        </div>)}
      <div>
        {saleTerm && 
        <div className={`NFT-buyboxbunner sale-banner`} onClick={() => window.location.href = (`/hikaru-second-sale`)}>
          {language === "ja" ? <img src={`/img/frame-icon/banner_hikaru_sale_second.jpg`} alt="" /> : <img src={`/img/frame-icon/banner_hikaru_sale_second_en.jpg`} alt="" />}
        </div>}
        {/* <div className="markettop-notice">{t("marketTop.buybox_notice")}</div> */}
      </div>
      <section className="list-container">
        <NewCharacters
          loading={genesisNfts.loading}
          title={t("marketTop.section1")}
          // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
          items={genesisNfts && genesisNfts.data && genesisNfts.data.data.filter(item => InactiveUsers.includes(item.ownerUserId) == false) || []}
          activeNFT={NFTType.GENESIS}
        />
        <NewCharacters
          loading={popularNfts.loading}
          title={t("marketTop.section2")}
          // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
          items={popularNfts && popularNfts.data && popularNfts.data.data.filter(item => InactiveUsers.includes(item.ownerUserId) == false) || []}
          activeNFT={NFTType.XENO}
        />
        <NewCharacters
          loading={weapons.loading}
          title={t("marketTop.section3")}
          // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
          items={weapons && weapons.data && weapons.data.data.filter(item => InactiveUsers.includes(item.ownerUserId) == false) || []}
          activeNFT={NFTType.WEAPON}
        />
        <NewCharacters
          loading={charms.loading}
          title={t("marketTop.section4")}
          // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
          items={charms && charms.data && charms.data.data.filter(item => InactiveUsers.includes(item.ownerUserId) == false) || []}
          activeNFT={NFTType.CHARM}
        />
        <NewCharacters
          loading={arts.loading}
          title={t("marketTop.section5")}
          // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
          items={arts && arts.data && arts.data.data.filter(item => InactiveUsers.includes(item.ownerUserId) == false) || []}
          activeNFT={NFTType.NFT_ART}
        />
      </section>
    </div>;
  };
export default MarketTop;
