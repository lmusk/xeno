import { memo, useEffect, useRef, useState } from "react";
import { IProps } from "./type";
import { shortEmail, truncate } from "@constants/utils";
import { useTranslation } from "next-export-i18n";
import { useRouter } from "next/router";
import { isMobile } from "react-device-detect";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { GXEPartners } from "@constants/GXEPartners";
import { GXEHolders } from "@constants/GXEHolders";

const UserInfo = memo(({ data }: IProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const { userId, isPartner, username, email, walletAddress, hasPaymentCard } = data;
  const hoverBox = useRef<HTMLInputElement>(null)
  const gxeImg = useRef<HTMLImageElement>(null)
  const lang = useAppSelector(selectLanguage);
  const [isJoined, setIsJoined] = useState(false)
  const [isGXEHolder, setIsGXEHolder] = useState(false)
 
  window.onclick = function (event) {
    if (event.target != gxeImg.current && hoverBox.current?.classList.contains("sp_active")) {
      hoverBox.current?.classList.remove('sp_active')
    }
  }

  function spHover(): void {
    if (isMobile) {
      hoverBox.current?.classList.toggle('sp_active')
    }
  }

  function isSameWalletAddress(list: string[], walletAddress: string): boolean{
    for(let txt of list){
      if(txt.toUpperCase() == walletAddress.toUpperCase()){
        return true
      }
    }
    return false
  }

  useEffect(() => {
    if (!!userId && GXEPartners.includes(userId)) {
      setIsJoined(true)
    }
    if(!!walletAddress && isSameWalletAddress(GXEHolders, walletAddress)) {
      setIsGXEHolder(true)
    }
  }, [userId])

  return (
    <div className="user-name">
      <div className="user-name__inner">
        <div className="user-name__name-box">
          <p className="user-name__name-box--user-text"><span style={{ whiteSpace: "pre" }}>{t("userMe.email_address")}</span> ： {email && shortEmail(email) || t('userMe.unregistered')}</p>
          <p className="user-name__name-box--user-text"><span style={{ whiteSpace: "pre" }}>{t("userMe.wallet_address")}</span> ： {walletAddress && truncate(walletAddress, 13) || t('userMe.unregistered')}</p>
          <p className="user-name__name-box--user-text"><span style={{ whiteSpace: "pre" }}>{t("userMe.credit_card")}</span> ： {hasPaymentCard && t('userMe.registered') || t('userMe.unregistered')}</p>
        </div>
        <div className="user-name__emblem-box">
          <div className="user-name__emblem-box--img-box hoverdown_popup">
            <img className={`user-name__emblem-box--img-box--img ${!isPartner && 'opacity_02'}`} src="../img/gxe2@1x.png" alt="" onClick={() => spHover()} ref={gxeImg} />
            <div className="support-popup" ref={hoverBox}>
              <p className={`ttl ${lang == "en" && "en"} white_txt`}>{t("userMe.GXEpopupTtl")}</p>
              {/* GXEのフラグで表示切替する場合：isGXEHolder、セールに参加で表示切り替えする場合は：isJoined */}
              <p className={`condition ${lang == "en" && "en"} ${isPartner && 'white_txt'}`}>{t("userMe.GXEpopup_holder")}</p>
              <p className={`condition ${lang == "en" && "en"} ${isPartner && 'white_txt'}`}>{t("userMe.GXEpopup_participation")}</p>
              <p className={`condition ${lang == "en" && "en"} ${isPartner && 'white_txt'}`}>{t("userMe.GXEpopup_3")}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="user-name__inner">
        <div className={`${(!(email && walletAddress) ? "user-name__edit-box " : "")}`}>
          <div className="user-name__edit-box--img-box  btn-ripple" onClick={() => router.push("/profile/settings")}>
            <img className="user-name__edit-box--img-box--img" src="../img/icon/icon_edit.svg" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
});
UserInfo.displayName = "UserInfo";
export default UserInfo;
