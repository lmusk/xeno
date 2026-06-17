import { useAppDispatch, useAppSelector } from "@hook/index";
import { useEffect } from "react";
import MypageNFTCharacter from "../../../molecules/common/MypageNFTCharacter";
import { Props } from "./type";
import { selectMySettings } from "../../../../redux/slices/initialSlice";
import MypageNFTCharm from "../../../molecules/common/MypageNFTCharm";
import MypageNFTArt from "../../../molecules/common/MypageNFTArt";
import MypageNFTWeapon from "../../../molecules/common/MypageNFTWeapon";
import { getNFTType, NFTType } from "../../../../constants/NFTType";
import MypageNFTBox from "../../../molecules/common/MypageNFTBox";
import { getUserNft, selectUserNFT } from "../../../../redux/slices/nftSlice";
import PageLoading from "@components/organisms/common/PageLoading";
import PageNotFound from "@components/organisms/common/PageNotFound";
import { selectCurrentUser } from "@redux/slices/userMeSlice";

const MypageNFT =
  ({ itemId, nftTypeId, referenceId }: Props) => {

    const nft = useAppSelector(selectUserNFT);
    const dispatch = useAppDispatch();
    const mySettings = useAppSelector(selectMySettings);
    const rate = mySettings?.data?.marketPlaceFees && (mySettings?.data?.marketPlaceFees?.tradeFee + mySettings?.data?.marketPlaceFees?.royalities) || 0;
    const authUser = useAppSelector(selectCurrentUser)

    useEffect(() => {
      dispatch(getUserNft({ nftId: itemId, nftTypeId, referenceId }));
    }, [itemId]);

    if (!nftTypeId && !itemId && !referenceId) return <PageNotFound />;

    if (nft.loading) return <PageLoading />;
    if (!nft.data) return <PageNotFound />;

    if (getNFTType(nft.data?.nftTypeId).code === NFTType.XENO.code) {
      return <MypageNFTCharacter nft={nft.data} rate={rate}
                                 onReload={() => dispatch(getUserNft({ nftId: itemId, nftTypeId, referenceId }))}
      />;
    }
    if (getNFTType(nft.data?.nftTypeId).code === NFTType.CHARM.code) {
      return <MypageNFTCharm nft={nft.data} rate={rate}
                             onReload={() => dispatch(getUserNft({ nftId: itemId, nftTypeId, referenceId }))}/>;
    }
    if (getNFTType(nft.data?.nftTypeId).code === NFTType.NFT_ART.code) {
      return <MypageNFTArt nft={nft.data} rate={rate}
                           onReload={() => dispatch(getUserNft({ nftId: itemId, nftTypeId, referenceId }))}/>;
    }
    if (getNFTType(nft.data?.nftTypeId).code === NFTType.WEAPON.code) {
      return <MypageNFTWeapon nft={nft.data} rate={rate}
                              onReload={() => dispatch(getUserNft({ nftId: itemId, nftTypeId, referenceId }))}/>;
    }
    if (getNFTType(nft.data?.nftTypeId).code === NFTType.NFT_BOX.code) {
      return <MypageNFTBox nft={nft.data} rate={rate}
                           onReload={() => dispatch(getUserNft({ nftId: itemId, nftTypeId, referenceId }))}/>;
    }
    return (
      <PageNotFound />
    );
  };
export default MypageNFT;
