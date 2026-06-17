import React, { memo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectAuthToken } from "@redux/slices/authSlice";
import PCXENOp from "@components/molecules/common/pc/PCXENOp";
import { selectTokens } from "@redux/slices/tokenSlice";
import LogoutConfirm from "@components/organisms/common/LogoutConfirm";
import { useRouter } from "next/router";
import { useTranslation } from "next-export-i18n";
import { selectMarketNFT } from "@redux/slices/nftSlice";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import EntryStep from "@components/organisms/modal/EntryModal";
import MobileLogo from "@components/atoms/mobile/MobileLogo";
import MobileXENOp from "@components/molecules/common/mobile/MobileXENOp";
import Hamburger from "@components/atoms/Hamburger";
import XenoBuy from "@components/organisms/modal/XenoBuy";
import MobileHeaderAppear from "@components/molecules/common/mobile/MobileHeaderAppear";
import { selectMarketActiveNFT } from "@redux/slices/initialSlice";
import { getNFTType, NFTType } from "@constants/NFTType";

export interface Props {
  excludes?: {};
}

export const Header = memo(({ excludes }: Props) => {
  const isConnected = !!useAppSelector(selectAuthToken);
  const { data: tokens } = useAppSelector(selectTokens);
  const [modalIsOpenTokenPurchase, setIsOpenTokenPurchase] = useState(false);
  const dispatch = useAppDispatch();

  const point = tokens?.find(item => item.id === 4)?.totalAmount || 0;
  const router = useRouter();
  const { t } = useTranslation();
  const nft = useAppSelector(selectMarketNFT);
  const activeNFT = useAppSelector(selectMarketActiveNFT);

  function onShowLogin() {
    dispatch(openAppModal({
      children: <EntryStep
        initStep={"ENTRY"}
        onClose={() => dispatch(closeAppModal())} />,
      requestOpen: "BuyAction",
      classWrapper: "login-out"
    }));
  }

  const getActiveNFT = () => {
    if (router.pathname === "/market/item/[id]") {
      const nftType = getNFTType(nft.data?.nftTypeId) || NFTType.XENO;
      if (nftType.code === NFTType.XENO.code && [1, 21].includes(nft.data?.details.character.rarity)) {
        return NFTType.XENO;
      } else if (nftType.code === NFTType.XENO.code) {
        return NFTType.GENESIS;
      }
      return nftType;
    } else {
      return activeNFT;
    }
  };

  return (
    <>
      <header className="header">
        <div className="page_bread_wrap">
          {["/market", "/market/item/[id]"].includes(router.pathname) &&
            <nav>
              <li className="bread_item" onClick={() => window.location.href = ("/")}>
                <span className="bread_item_text">TOP</span>
                <i className="arrow right"></i>
              </li>
              <li className="bread_item" onClick={() => window.location.href = (`/market?type=${getActiveNFT()?.id}`)}>
                <span className="bread_item_text">{getActiveNFT()?.code}</span>
                <i className="arrow right"></i>
              </li>
              {router.pathname === "/market/item/[id]" && <li className="bread_item">
                <span className="bread_item_text">{nft.data?.serialId}</span>
                <i className="arrow right"></i>
              </li>}
            </nav>}
        </div>

        {!["/login", "/entry", "/contact-us"].includes(router.pathname) && <>
          {!isConnected &&
            <div className="login-btn btn btn-ripple" onClick={onShowLogin}>
              <img src="/img/frame-icon/icon_logout.png" alt="" />
              <div>{t("sideBar.login")}</div>
            </div>}
          {isConnected && <div className="header-right-content">
            <PCXENOp onClick={() => {
              setIsOpenTokenPurchase(true);
            }} amount={point} />
            <div className="logout-btn btn btn-ripple"
                 onClick={() => {
                   dispatch(openAppModal({
                     children: <LogoutConfirm
                       onClose={() => dispatch(closeAppModal())} />,
                     requestOpen: "HeaderLogout",
                     classWrapper: "login-out"
                   }));
                 }}>
              <img src="/img/frame-icon/icon_logout.png" alt="" />
            </div>
          </div>}
        </>}
      </header>
      <input type="checkbox" id="menu-open" />
      <header className="mobile-header">
        <MobileLogo />
        {isConnected && <MobileXENOp onClick={() => {
          setIsOpenTokenPurchase(true);
        }} amount={point} />}
        <Hamburger />
      </header>
      <XenoBuy initValue={modalIsOpenTokenPurchase} onClose={() => setIsOpenTokenPurchase(false)} />
      <MobileHeaderAppear />
    </>
  );
});
Header.displayName = "Header";
export default Header;
