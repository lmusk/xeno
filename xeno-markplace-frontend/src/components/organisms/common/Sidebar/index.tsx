import {useState, useEffect} from "react";
import React, { memo } from "react";
import LocaleSwitcher from "@components/molecules/common/LocaleSwitcher";
import BuyNftboxConfirm from "@components/organisms/modal/BuyNftbox";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectAuthToken, selectLanguage, setLanguage } from "@redux/slices/authSlice";
import { shortWalletAddress } from "@constants/utils";
import { useLanguageQuery, useTranslation } from "next-export-i18n";
import Logo from "@components/atoms/Logo";
import { useRouter } from "next/router";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import { NFTType } from "@constants/NFTType";
import Link from "next/link";
import { useSessionStorage } from "react-use";
import { IMarketNFTCharacterParams } from "@api/marketNftSearchApi";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import EntryStep from "@components/organisms/modal/EntryModal";
import { INFTBoxSale, NFTBoxSale } from "@constants/NFTBoxSale";
import { getBoxSaleTerm, getSaleTerm } from "../../../../functions/isSaleTerm";

export interface Props {
}

export const Sidebar = memo(() => {
  const router = useRouter();
  const [modalIsOpenBuyNftbox, setIsOpenBuyNftbox] = useState(false);
  const [saleInfo_result, setSaleInfo_result] = useState<INFTBoxSale>()
  const currentUser = useAppSelector(selectCurrentUser);
  const isConnected = !!useAppSelector(selectAuthToken);
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);
  const [query] = useLanguageQuery();
  const { pathname, query: sQuery, asPath } = router;
  const [_, setXenoParams] = useSessionStorage<IMarketNFTCharacterParams>("market-xeno-params",{
    page: 1,
    pageSize: 10,
    order: "-created_at"
  });
  const dispatch = useAppDispatch();

  let boxSaleInfo = getBoxSaleTerm()
  let saleTerm = getSaleTerm()

  return (
    <>
      <div className="side">
        <Logo />
        <label htmlFor="menu-open" className="sb-btn"></label>

        <div className="side-content">
          <div className="btn-wrap">
            <div className="large-btn btn-ripple" onClick={() => router.push("/")}>
              <div className="text">{t("sideBar.marketTop")}</div>
            </div>
            <div className="btn-info">{t("sideBar.marketTop")}</div>
          </div>
          <div className="btn-wrap">
            <div className="large-btn btn-ripple"
                 onClick={() => isConnected ? router.push("/profile/dashboard") : router.push("/entry")}>
              <div>{t("sideBar.mypage")}</div>
            </div>
            <div className="btn-info">{t("sideBar.mypage")}</div>
          </div>
          <div className="btn-wrap">
            <div className="large-btn btn-ripple">
              <div className="text">{t("sideBar.nft_category")}</div>
            </div>
            <div className="btn-box">
              <div className="btn-wrap" onClick={() => {
                setXenoParams({
                  page: 1,
                  pageSize: 10,
                  order: "-created_at",
                  rarity: ["1", "21"]
                })
                window.location.href = `/market`
              }}>
                <div className="row">
                  <div className="icon">
                    <img src="/img/frame-icon/icon_xeno.png" alt="" />
                  </div>
                  <div className="text">XENO</div>
                </div>
                <div className="btn-info">XENO</div>
              </div>
              <div className="btn-wrap" onClick={() => {
                setXenoParams({
                  page: 1,
                  pageSize: 10,
                  order: "-created_at",
                  rarity: ["15", "14", "13", "12", "11", "20"]
                })
                window.location.href =`/market`
              }}>
                <div className="row">
                  <div className="icon">
                    <img src="/img/frame-icon/icon_genesis.png" alt="" />
                  </div>
                  <div className="text">GENESIS</div>
                </div>
                <div className="btn-info">GENESIS</div>
              </div>
              <div className="btn-wrap" onClick={() => window.location.href = (`/market?type=${NFTType.WEAPON.id}`)}>
                <div className="row">
                  <div className="icon">
                    <img src="/img/frame-icon/icon_wepon.png" alt="" />
                  </div>
                  <div className="text">WEAPON</div>
                </div>
                <div className="btn-info">WEAPON</div>
              </div>
              <div className="btn-wrap" onClick={() => window.location.href = (`/market?type=${NFTType.CHARM.id}`)}>
                <div className="row">
                  <div className="icon">
                    <img src="/img/frame-icon/icon_charm.png" alt="" />
                  </div>
                  <div className="text">CHARM</div>
                </div>
                <div className="btn-info">CHARM</div>
              </div>
              <div className="btn-wrap" onClick={() => window.location.href = (`/market?type=${NFTType.NFT_ART.id}`)}>
                <div className="row">
                  <div className="icon">
                    <img src="/img/frame-icon/icon_nftart.png" alt="" />
                  </div>
                  <div className="text">NFT-ART</div>
                </div>
                <div className="btn-info">NFT-ART</div>
              </div>
            </div>
          </div>
          <div className="btn-wrap">
            <div className="large-btn btn-ripple">
              <div className="text">
                {query?.lang === "en" ? "Language:English" : query?.lang === "ja" ? "言語：日本語" : "اللغة:العربية"}
              </div>
            </div>
            <div className="btn-box">
              <div className="btn-wrap" onClick={() => {
                  dispatch(setLanguage('ja'));
                  router.push({
                    pathname: pathname,
                    query: {...router.query, lang: 'ja' }
                  }, asPath, { locale: 'ja' });
                }}>
                <div className="row">
                  <div className="text">JP</div>
                </div>
                <div className="btn-info">日本語</div>
              </div>
              <div className="btn-wrap" onClick={() => {
                  dispatch(setLanguage('en'));
                  router.push({
                    pathname: pathname,
                    query: {...router.query, lang: 'en' }
                  }, asPath, { locale: 'en' });
                }}>
                <div className="row">
                  <div className="text">EN</div>
                </div>
                <div className="btn-info">English</div>
              </div>
              <div className="btn-wrap" onClick={() => {
                  dispatch(setLanguage('ar'));
                  router.push({
                    pathname: pathname,
                    query: {...router.query, lang: 'ar' }
                  }, asPath, { locale: 'ar' });
                }}>
                <div className="row">
                  <div className="text">AR</div>
                </div>
                <div className="btn-info">العربية</div>
              </div>
            </div>
          </div>
          <div className="btn-wrap">
            <div className="large-btn negative">
              <div className={`btn-text ${language === "en" ? "en-longtext" : ""}`}>
                {t("sideBar.shop")}<br />
                <span className="btn-sub-text">Coming Soon</span>
              </div>
            </div>
            <div className="btn-info">{t("sideBar.shop")}</div>
          </div>
          {boxSaleInfo!= null &&
          <div className="btn-wrap">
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
            <div className="btn-info">{t("sideBar.nft_box")}</div>
          </div>}
          {saleTerm &&
          <div className="btn-wrap">
            <div className="sale-banner" onClick={() => window.location.href = (`/hikaru-second-sale`)}>
              {language === "ja" ? <img src={`/img/frame-icon/banner_hikaru_sale_second.jpg`} alt="" /> : <img src={`/img/frame-icon/banner_hikaru_sale_second_en.jpg`} alt="" />}
            </div>
            <div className="btn-info">{t("sideBar.hikaru_sale_second")}</div>
          </div>}
        </div>
        <div className="side-footer">
          <div className="btn-wrap btn-border">
            <div className="large-btn btn-ripple" onClick={() => router.push("/contact-us")}>
              <div>{t("sideBar.contact_us")}</div>
            </div>
            <div className="btn-info">{t("sideBar.contact_us")}</div>
          </div>
          <div className="sns-btn-wrapper">
            <div className="btn-wrap">
              <div className="btn  btn-ripple sns">
                <img src="/img/frame-icon/icon-twitter.png" alt="" />
              </div>
              <div className="btn-info">TWITTER</div>
            </div>
            <div className="btn-wrap">
              <div className="btn  btn-ripple sns">
                <img src="/img/frame-icon/icon-discord.png" alt="" />
              </div>
              <div className="btn-info">DISCORD</div>
            </div>
          </div>
          {isConnected && <>
            <div className="text f9"><span>{t("userMe.email_address")}</span>：{currentUser.data?.email}</div>
            <div className="text f9">
              <span>{t("userMe.wallet_address")}</span>：{shortWalletAddress(currentUser.data?.walletAddress || "")}
            </div>
          </>}
        </div>
      </div>

      <div className="side-hidden">
        <div className="logo">
          <Link href="/"><img src="/img/frame-icon/icon_xeno_logo.png" alt="" /></Link>
        </div>
        <label htmlFor="menu-open" className="sb-btn"></label>
        <div className="btns">
          <div className="btn-wrap">
            <div className="btn  btn-ripple" onClick={() => router.push("/")}>
              <img src="/img/frame-icon/icon_to_mypage.png" alt="" />
            </div>
            <div className="btn-info">{t("sideBar.marketTop")}</div>
          </div>
          <div className="btn-wrap">
            <div className="btn  btn-ripple"
                 onClick={() => isConnected ? router.push("/profile/dashboard") : router.push("/entry")}>
              <img src="/img/frame-icon/icon_mypage.png" alt="" />
            </div>
            <div className="btn-info">{t("sideBar.mypage")}</div>
          </div>
          <div className="btn-wrap">
            <div className="btn  btn-ripple">
              <img src="/img/frame-icon/icon_market.png" alt="" />
            </div>
            <div className="btn-box">
              <div className="btn-wrap">
                <div className="btn  btn-ripple" onClick={() => {
                  setXenoParams({
                    page: 1,
                    pageSize: 10,
                    order: "-created_at",
                    rarity: ["1", "21"]
                  })
                  window.location.href = (`/market`)
                }}>
                  <img src="/img/frame-icon/icon_xeno.png" alt="" />
                </div>
                <div className="btn-info">XENO</div>
              </div>
              <div className="btn-wrap">
                <div className="btn  btn-ripple" onClick={() => {
                  setXenoParams({
                    page: 1,
                    pageSize: 10,
                    order: "-created_at",
                    rarity: ["15", "14", "13", "12", "11", "20"]
                  })
                  window.location.href = (`/market`)
                }}>
                  <img src="/img/frame-icon/icon_genesis.png" alt="" />
                </div>
                <div className="btn-info">GENESIS</div>
              </div>
              <div className="btn-wrap">
                <div className="btn  btn-ripple" onClick={() => window.location.href = (`/market?type=${NFTType.WEAPON.id}`)}>
                  <img src="/img/frame-icon/icon_wepon.png" alt="" />
                </div>
                <div className="btn-info">WEAPON</div>
              </div>
              <div className="btn-wrap">
                <div className="btn  btn-ripple" onClick={() => window.location.href = (`/market?type=${NFTType.CHARM.id}`)}>
                  <img src="/img/frame-icon/icon_charm.png" alt="" />
                </div>
                <div className="btn-info">CHARM</div>
              </div>
              <div className="btn-wrap">
                <div className="btn  btn-ripple" onClick={() => window.location.href = (`/market?type=${NFTType.NFT_ART.id}`)}>
                  <img src="/img/frame-icon/icon_nftart.png" alt="" />
                </div>
                <div className="btn-info">NFT-ART</div>
              </div>
            </div>
          </div>
          <div className="btn-wrap">
            <div className="btn btn-ripple">
              <img src="/img/frame-icon/icon_language.png" alt="" />
            </div>
            <div className="btn-box" >
              <div className="btn-wrap">
                <div className="btn  btn-ripple" onClick={() => {
                  dispatch(setLanguage('ja'));
                  router.push({
                    pathname: pathname,
                    query: {...router.query, lang: 'ja' }
                  }, asPath, { locale: 'ja' });
                }}>
                  <div className="row">
                    <div className="text">JP</div>
                  </div>
                </div>
                <div className="btn-info">日本語</div>
              </div>
              <div className="btn-wrap">
                <div className="btn  btn-ripple" onClick={() => {
                  dispatch(setLanguage('en'));
                  router.push({
                    pathname: pathname,
                    query: {...router.query, lang: 'en' }
                  }, asPath, { locale: 'en' });
                }}>
                  <div className="row">
                    <div className="text">EN</div>
                  </div>
                </div>
                <div className="btn-info">English</div>
              </div>
              <div className="btn-wrap">
                <div className="btn  btn-ripple" onClick={() => {
                  dispatch(setLanguage('ar'));
                  router.push({
                    pathname: pathname,
                    query: {...router.query, lang: 'ar' }
                  }, asPath, { locale: 'ar' });
                }}>
                  <div className="row">
                    <div className="text">AR</div>
                  </div>
                </div>
                <div className="btn-info">العربية</div>
              </div>
            </div>
          </div>
          <div className="btn-wrap">
            <div className="btn  negative">
              {query?.lang === "ja" && <img className="shop-icon " src="/img/frame-icon/icon_shop.png" alt="" />}
              {query?.lang === "en" && <img className="shop-icon " src="/img/frame-icon/icon_shop.png" alt="" />}
              {query?.lang === "ar" && <img className="shop-icon " src="/img/frame-icon/icon_shop.png" alt="" />}
            </div>
            <div className="btn-info">
              {t("sideBar.shop")}
            </div>
          </div>
          {boxSaleInfo != null &&
          <div className="btn-wrap">
            <div className="btn btn-ripple hikaru" onClick={() => {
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
              <img src="/img/frame-icon/icon_box.png" alt="" />
            </div>
            <div className="btn-info">{t("sideBar.nft_box")}</div>
            <BuyNftboxConfirm initValue={modalIsOpenBuyNftbox} onClose={() => setIsOpenBuyNftbox(false)}/>
          </div>}
          {saleTerm &&
          <div className="btn-wrap">
            <div className="btn sale" onClick={() => window.location.href = (`/hikaru-second-sale`)}>
              <img className="sale-icon" src="/img/filter-icon/collaboration/icon_hikaru_01_1_006_lg.png" alt="" />
            </div>
            <div className="btn-info">
              {t("sideBar.hikaru_sale_second")}
            </div>
          </div>}
        </div>
        
        <div className="btns">
          <div className="btn-wrap btn-border">
            <div className="btn  btn-ripple" onClick={() => router.push("/contact-us")}>
              <img src="/img/frame-icon/icon_question.png" alt="" />
            </div>
            <div className="btn-info">{t("sideBar.contact_us")}</div>
          </div>
          <div className="btn-wrap"
               onClick={() => router.push(language === "ja" ? "https://twitter.com/PROJECTXENO_JP" : "https://twitter.com/PROJECTXENO_GLB")}>
            <div className="btn  btn-ripple sns">
              <img src="/img/frame-icon/icon-twitter.png" alt="" />
            </div>
            <div className="btn-info">TWITTER</div>
          </div>
          <div className="btn-wrap" onClick={() => router.push("https://discord.com/invite/G4bk9nhJpG")}>
            <div className="btn  btn-ripple sns">
              <img src="/img/frame-icon/icon-discord.png" alt="" />
            </div>
            <div className="btn-info">DISCORD</div>
          </div>
        </div>
      </div>
    </>
  );
});
Sidebar.displayName = "Sidebar";
export default Sidebar;
