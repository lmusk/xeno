import React, { memo } from "react";
import { NFTType } from "@constants/NFTType";
import { useRouter } from "next/router";

export const SidebarCategoryIcon = memo(() => {
  const router = useRouter();
  const pathShows = ["/", "/market"];
  if(!pathShows.includes(router.pathname)) return <></>
  return (
    <>
      <div className="btn  btn-ripple" onClick={() => router.push(`/market?type=${NFTType.XENO.id}`)}>
        <img src="/img/frame-icon/icon_xeno.png" alt="" />
      </div>
      <div className="btn  btn-ripple" onClick={() => router.push(`/market?type=${NFTType.WEAPON.id}`)}>
        <img src="/img/frame-icon/icon_wepon.png" alt="" />
      </div>
      <div className="btn  btn-ripple" onClick={() => router.push(`/market?type=${NFTType.CHARM.id}`)}>
        <img src="/img/frame-icon/icon_charm.png" alt="" />
      </div>
      <div className="btn  btn-ripple" onClick={() => router.push(`/market?type=${NFTType.NFT_ART.id}`)}>
        <img src="/img/frame-icon/icon_nftart.png" alt="" />
      </div>
    </>
  );
});
SidebarCategoryIcon.displayName = "SidebarCategoryIcon";
export default SidebarCategoryIcon;
