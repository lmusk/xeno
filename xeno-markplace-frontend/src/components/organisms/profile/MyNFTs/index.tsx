import React, { useEffect, useState } from "react";
import NFTCardGrid from "@components/molecules/common/NFTCardGrid";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { getUserNftQuantities, getUserNFTs, selectUserNftQuantities, selectUserNfts } from "@redux/slices/userNftSlice";
import InventoryMenu from "@components/molecules/profile/InventoryMenu";
import MobileNFTCardGrid from "@components/molecules/common/mobile/MobileNFTCardGrid";
import { useTranslation } from "next-export-i18n";
import { INFTType, NFTType } from "@constants/NFTType";
import { useRouter } from "next/router";
import useConnectWallet from "@hook/useConnectWallet";
import { openWalletConnect } from "@redux/slices/walletSlice";
import { useSessionStorage } from "react-use";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import MediaQuery from "react-responsive";
import { setStopBackScroll } from "@redux/slices/commonSlice";

const MyNTFs = () => {
  const { requiredConnectWallet } = useConnectWallet();
  const router = useRouter();
  const [activeNFT, setActiveNFT] = useSessionStorage<INFTType>("mypage-nfts", NFTType.XENO);
  const nfts = useAppSelector(selectUserNfts);
  const nftQuantities = useAppSelector(selectUserNftQuantities);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const [params, setParams] = useState<{ nftType: INFTType, page: number, pageSize: number }>(
    { nftType: NFTType.NONE, page: 1, pageSize: 15 }
  );

  const [data, setData] = useState<INftItem[]>([]);

  useEffect(() => {
    if (!nfts.loading && !nfts.error) {
      let dataNfts: INftItem[] = [];
      if (params?.page && params?.page === 1) dataNfts = nfts.data?.data || [];
      if (params?.page && params?.page > 1 && nfts.data?.data) dataNfts = [...data, ...(nfts.data?.data || [])];
      setData(dataNfts);
    }
  }, [nfts]);

  useEffect(() => {
    if (params?.page && params?.page === 1) setData([]);
    if (params.nftType && params.nftType !== NFTType.NONE) {
      dispatch(getUserNFTs(params));
    }
  }, [params]);

  useEffect(() => {
    dispatch(getUserNftQuantities());
  }, []);

  useEffect(() => {
    setParams({ ...params, nftType: activeNFT, page: 1 });
  }, [activeNFT]);

  async function handleShowNftDeposit() {
    await requiredConnectWallet({
      type: "NFT_DEPOSIT",
      onRequiredConnectWallet: () => dispatch(openWalletConnect(true)),
      onOwnerWalletAddress: () => router.push("/profile/nft-deposit")
    });
  }

  return <>
    <div className="inventory">
      <div className="inventory__title-cnt">
        <div className="inventory__title-cnt--title-box">
          <div className="inventory__title-cnt--title-box--icon">
            <img className="inventory__title-cnt--title-box--icon--img" src="/img/mypage-pc-tytle-left.png" alt="" />
          </div>
          <h2 className="inventory__title-cnt--title-box--title-text">{t("nft.inventory")}</h2>
          <div className="inventory__title-cnt--title-box--icon">
            <img className="inventory__title-cnt--title-box--icon--img" src="/img/mypage-pc-tytle-right.png" alt="" />
          </div>
          <div className="info_icon"
               onClick={() => {
                dispatch(setStopBackScroll(true));
                dispatch(openAppModal({
                  children: <div className="dialog info">
                    <div className="dialog-content">
                      <div className="dialog-header">
                        <div className="dialog-title">{t("inventoryInfo.title")}</div>
                      </div>
                      <div className="dialog-section left">
                        <p className="text">{t("inventoryInfo.text1")}</p>
                        <p className="text">{t("inventoryInfo.text2")}</p>
                        <p className="text">{t("inventoryInfo.text3")}</p>
                      </div>
                      <div className="dialog-footer">
                        <div className="dialog-row center">
                          <button className="btn negative"
                                  onClick={() =>{
                                    dispatch(closeAppModal());
                                    dispatch(setStopBackScroll(false));
                                  }}>{t("inventoryInfo.close")}</button>
                        </div>
                      </div>
                    </div>
                  </div>,
                  requestOpen: "MyNFTs",
                  classWrapper: ""
                }))
               }}>
            <img src="../img/support/icon_info.svg" alt="" />
          </div>

        </div>
        <div className="inventory__title-cnt--button">
          <div className="inventory__title-cnt--button--box btn-ripple circle-btn"
               onClick={handleShowNftDeposit}>
            <p className="inventory__title-cnt--button--box--text">{t("nft.available")}</p>
          </div>
        </div>
      </div>
    </div>
    <InventoryMenu
      activeCode={params?.nftType || activeNFT}
      items={nftQuantities.data?.data || []}
      loading={nftQuantities.loading}
      handlePageClick={(index, nftType) => {
        setActiveNFT(nftType);
      }}
    />
    <MediaQuery minWidth={599}>
      <NFTCardGrid
        fetching={nfts.loading}
        loading={nfts.loading && params.page === 1}
        items={data}
        nextPage={() => {
          if ((nfts?.data?.data || []).length === params.pageSize
            && (params.page + 1) <= (nfts.data?.totalPages || 0)) {
            setParams({ ...params, page: params.page + 1 });
          }
        }}
      />
    </MediaQuery>
    <MediaQuery maxWidth={600}>
      <MobileNFTCardGrid
        fetching={nfts.loading}
        loading={nfts.loading && params.page === 1}
        items={data}
        nextPage={() => {
          if ((nfts?.data?.data || []).length === params.pageSize
            && (params.page + 1) <= (nfts.data?.totalPages || 0)) {
            setParams({ ...params, page: params.page + 1 });
          }
        }}
      />
    </MediaQuery>
  </>;
};
export default MyNTFs;
