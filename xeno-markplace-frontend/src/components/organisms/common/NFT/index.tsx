import { useAppDispatch, useAppSelector } from "@hook/index";
import { useEffect } from "react";
import { Props } from "@components/organisms/common/NFT/type";
import NFTCharm from "@components/molecules/common/NFTCharm";
import NFTCharacter from "@components/molecules/common/NFTCharacter";
import NFTArt from "@components/molecules/common/NFTArt";
import NFTWeapon from "@components/molecules/common/NFTWeapon";
import { getNFTType, NFTType } from "@constants/NFTType";
import { getMarketNft, selectMarketNFT } from "../../../../redux/slices/nftSlice";
import PageNotFound from "@components/organisms/common/PageNotFound";
import { InactiveUsers } from "@constants/InactiveUsers";

const NFT =
  ({ itemId }: Props) => {

    const nft = useAppSelector(selectMarketNFT);
    const dispatch = useAppDispatch();

    useEffect(() => {
      if (!itemId || Number.isNaN(Number(itemId))) return;
      dispatch(getMarketNft({ nftId: itemId }));
    }, [itemId]);

    if (nft.loading || !nft.currentRequestId) return <></>;

    if (Number.isNaN(Number(itemId))
      || (!nft.loading && nft.error && nft.error.errors.length > 0 && nft.error.errors[0].error_code === "C0401")) {
      return <PageNotFound />;
    }
    // TODOいつかはDBから取得する際に凍結ユーザの情報を除外する。初期表やスクロールに影響がある。
    if(InactiveUsers.includes(nft.data.ownerUserId)){
      return <div></div>
    }
    if (getNFTType(nft.data?.nftTypeId).code === NFTType.CHARM.code) {
      return <NFTCharm nft={nft.data} />;
    }
    if (getNFTType(nft.data?.nftTypeId).code === NFTType.XENO.code) {
      return <NFTCharacter nft={nft.data} />;
    }
    if (getNFTType(nft.data?.nftTypeId).code === NFTType.NFT_ART.code) {
      return <NFTArt nft={nft.data} />;
    }
    if (getNFTType(nft.data?.nftTypeId).code === NFTType.WEAPON.code) {
      return <NFTWeapon nft={nft.data} />;
    }
    return (
      <></>
    );
  };
export default NFT;
