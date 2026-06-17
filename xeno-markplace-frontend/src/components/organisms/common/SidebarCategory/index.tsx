import { memo } from "react";
import { useTranslation } from "next-export-i18n";
import { NFTType } from "@constants/NFTType";
import { useRouter } from "next/router";

export const SidebarCategory = memo(() => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathShows = ["/", "/market"];
  if(!pathShows.includes(router.pathname)) return <></>
  return (
    <>
      <div className="side-header">
        <div className="text">{t("common.category")}</div>
      </div>
      <div className="side-content">
        <div className="row"
             onClick={() => router.push(`/market?type=${NFTType.XENO.id}`)}>
          <div className="icon">
            <img src="/img/frame-icon/icon_xeno.png" alt="" />
          </div>
          <div className="text">XENO</div>
        </div>
        <div className="row" onClick={() => router.push(`/market?type=${NFTType.WEAPON.id}`)}>
          <div className="icon">
            <img src="/img/frame-icon/icon_wepon.png" alt="" />
          </div>
          <div className="text">WEAPON</div>
        </div>
        <div className="row" onClick={() => router.push(`/market?type=${NFTType.CHARM.id}`)}>
          <div className="icon">
            <img src="/img/frame-icon/icon_charm.png" alt="" />
          </div>
          <div className="text">CHARM</div>
        </div>
        <div className="row" onClick={() => router.push(`/market?type=${NFTType.NFT_ART.id}`)}>
          <div className="icon">
            <img src="/img/frame-icon/icon_nftart.png" alt="" />
          </div>
          <div className="text">NFT-ART</div>
        </div>
      </div>
    </>
  );
});
SidebarCategory.displayName = "SidebarCategory";
export default SidebarCategory;
