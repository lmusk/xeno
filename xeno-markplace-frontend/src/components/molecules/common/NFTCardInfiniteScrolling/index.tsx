import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { useRouter } from "next/router";
import { getNFTType, NFTType } from "@constants/NFTType";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import NFTBoxOpenForm from "@components/molecules/form/NFTBoxOpenForm";
import { selectLanguage } from "@redux/slices/authSlice";
import { getNFTBoxType } from "@constants/NFTBoxType";
import { selectCurrentUser } from "@redux/slices/userMeSlice";
import dayjs from 'dayjs';
import utc  from 'dayjs/plugin/utc'
import { useTranslation } from "next-export-i18n";
import { getExhibitionDate } from "../../../../functions/getExhibitionDate";
import { checkIsNftLocked } from "../../../../functions/isNftLocked";
dayjs.extend(utc)
export interface Props {
  items: INftItem[];
  nextPage: () => void;
  loading?: boolean;
}

export default function NFTCardInfiniteScrolling({
                                                   items,
                                                   nextPage,
                                                   loading
                                                 }: Props) {
  const { t } = useTranslation();
  const options = {};
  const [ref, inView] = useInView(options);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const language = useAppSelector(selectLanguage);
  const {data: user} = useAppSelector(selectCurrentUser);

  const isNFTBox = (item:INftItem) => getNFTType(item.nftTypeId).code === NFTType.NFT_BOX.code

  useEffect(() => {
    if (inView) {
      nextPage();
    }
  }, [inView]);

  const getIconNFT = (status: string): string => {
    switch (status) {
      case "LISTING":
        return language === "en" ? "/img/holding-item-list/listing_en.png" : "/img/holding-item-list/icon_listing.png";
      case "IMPORTING":
        return language === "en" ? "/img/holding-item-list/locked_en.png" : "/img/holding-item-list/locked_jp.png";
      case "WITHDRAWING":
        return language === "en" ? "/img/holding-item-list/export_en.png" : "/img/holding-item-list/export_jp.png";
      case "GAME_LOCK":
        return language === "en" ? "/img/holding-item-list/ingame_en.png" : "/img/holding-item-list/ingame_jp.png";
      default:
        return "";
    }
  };

  const linkToDetail = (item: INftItem) => {
    if (getNFTType(item.nftTypeId).code === NFTType.NFT_BOX.code) {
      dispatch(openAppModal({
        children: <NFTBoxOpenForm
          initValue={{
            nftId: item.id,
            imageUri: imageNFT(item),
            userTreasureChestId: item.userTreasureChestId,
            gameUserId: user?.gameUserId,
            boxType: item.boxType
          }}
          onClose={async (type) => {
            dispatch(closeAppModal());
            if (type === "SUCCESS") await router.reload();
          }}
        />,
        requestOpen: "NFTCardInfiniteScrolling",
        classWrapper: "nft-box-modal"
      }));
    } else {
      if (item.id) router.push(`/profile/inventory/item/${item.id}`);
      else router.push({
        pathname: `/profile/inventory/item`,
        query: {
          nft_type_id: item.nftTypeId,
          reference_id: item.referenceId
        }
      });
    }
  };
  const imageNFT = (item: INftItem) => {
    if (isNFTBox(item)) {
      if (item.boxType && getNFTBoxType(item.boxType)) return getNFTBoxType(item.boxType).image;
    }

    return item.localImageUri2;
  };
  return <>
    {items && items.length > 0 && items
      .map((item: INftItem, index) => {
        const lastElement = index === items.length - 1;
        var now = new Date();
        var limitDate = new Date(item.boxExpireTime)
        let isNftLocked = checkIsNftLocked(item.purchasedAt, false, user?.gxePartner)
        let isNftCreatedLocked = checkIsNftLocked(item.createdAt, true, user?.gxePartner)
        let exhibitFlag = false
        if(((!isNftLocked && !isNftCreatedLocked) || user?.exhibitControlFlag) && user?.gameUserId) {
          exhibitFlag = true
        }
        
        if (isNFTBox(item)) {
          if(!(now > limitDate)){
            return (
            <div  key={index}
                  className={`card-xeno have-text card-xeno-${index}-${item.id}`}
                  ref={lastElement ? ref : null} onClick={() => now > limitDate ? undefined: linkToDetail(item)}>
              <img className="card-xeno--img" src={imageNFT(item)} alt=""/>
  
              {item.boxExpireTime && <p className={`card-txt ${language}`}><img src="/img/nft-box/icon_clock.png" alt="" loading="lazy"/>
                {language === 'en'
                  ? dayjs(item.boxExpireTime).utc().format('Till MM/DD  HH:mm (UTC)')
                  : dayjs(item.boxExpireTime).format('MM/DD HH:mm (JST) 迄')}
              </p>}
  
            </div>)}
        }
        else return <div
          key={index}
          className={`card-xeno card-xeno-${index}-${item.id} ${(item.status === "OPEN" && item.isNft && !exhibitFlag) && 'have-text'}`}
          ref={lastElement ? ref : null} onClick={() => {item.isNft && linkToDetail(item)}}>
          <div className="card_img">
            <img className="card-xeno--img" src={imageNFT(item)} alt="" />
            {!item.isNft && <p className="support-popup">{t("mypageNftList.nonNftNotice")}</p>}
          </div>
          
          {(item.status === "OPEN" && item.isNft && !exhibitFlag) &&
            <p className={`card-txt ${language}`}><img src="/img/nft-box/icon_clock.png" alt="" loading="lazy"/>
             
              {language === 'en'
                ? dayjs(getExhibitionDate(item.purchasedAt, item.createdAt, user?.gxePartner)).utc().format('Till MM/DD  HH:mm (UTC)')
                : dayjs(getExhibitionDate(item.purchasedAt, item.createdAt, user?.gxePartner)).format('MM/DD HH:mm (JST) 迄')}
            </p>
          }
          
          {["LISTING", "IMPORTING", "WITHDRAWING", "GAME_LOCK"].includes(item.status) && (
            <div className="card-xeno--text-box">
              <img className="card-xeno--text-box--text" src={getIconNFT(item.status)} />
            </div>
          )}
          {item.isNft &&
            <div className={`card-xeno--icon ${(item.status === "OPEN" && !exhibitFlag) && "height_custom"}`}>
              <img className="card-xeno--icon--img" src="/img/holding-item-list/icon_nft.png" alt="" />
            </div>
          }
        </div>;
      })}
  </>;
}
