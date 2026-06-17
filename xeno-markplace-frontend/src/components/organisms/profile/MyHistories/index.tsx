import { useEffect, useState } from "react";
import { getUserNftTransactions, selectUserNftTransactions } from "@redux/slices/userNftSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { Props } from "./type";
import { getTokenTransactions, selectTokenTransactions } from "@redux/slices/tokenSlice";
import { useRouter } from "next/router";
import classNames from "classnames";
import { formatDateTime, formatPointAmount, shortSaleName, TOKENS, upperCaseFirstLetter } from "@constants/utils";
import { useTranslation } from "next-export-i18n";
import { selectAuthUser } from "@redux/slices/authSlice";

type Tab = "TOKEN" | "NFT"

const getClassNameForStatus = (status: string | undefined): string => {
  switch (status) {
    case "SUCCESS":
      return "green-text";
    case "FAILED":
      return "red-text";
    default:
      return "blue-text";
  }
};

export default function MyHistories({ numOfTransactions }: Props) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { data: authUser } = useAppSelector(selectAuthUser);

  const router = useRouter();
  const [tabSelected, setTabSelected] = useState<Tab>("TOKEN");

  const { error: tokenError, loading: tokenLoading, data: tokenData } = useAppSelector(selectTokenTransactions);
  const { error: nftError, loading: nftLoading, data: nftData } = useAppSelector(selectUserNftTransactions);

  const selectToken = () => {
    setTabSelected("TOKEN");
  };

  const selectNFT = () => {
    setTabSelected("NFT");
  };

  const typeText = (type: string): string => {
    switch (type) {
      case "Deposit":
        return t("histories.nft_import")
      case "Withdraw":
        return t("histories.nft_export")
      case "Buy":
        return t("histories.type_buy")
      case "Sell":
        return t("histories.type_sell")
      default:
        return type
    }
  }

  const divisionText = (division: string): string => {
    switch (division) {
      case "Purchase":
        return t("histories.purchase");
      case "Withdraw":
        return t("histories.withdraw");
      case "Used":
        return t("histories.used");
      case "Earn":
        return t("histories.earn");
      case "Game_charge":
        return t("histories.Game_charge");
      default:
        return division;
    }
  };

  const statusText = (status: string | undefined): (string | undefined) => {
    switch (status) {
      case "SUCCESS":
        return t("histories.success");
      case "PROCESSING":
        return t("histories.processing");
      case "FAILED":
        return t("histories.failed");
      default:
        return status;
    }
  };

  useEffect(() => {
    if (authUser) {
      dispatch(getTokenTransactions({ page: 1, page_size: numOfTransactions }));
      dispatch(getUserNftTransactions({ page: 1, page_size: numOfTransactions }));
    }
  }, [authUser]);

  const renderTokens = () => (
    !tokenLoading && !tokenError && tokenData && tokenData.data.length > 0 && tokenData.data
      .map(({ division, depositStatus, withdrawStatus, status, tokenId, tokenCode, ...others }) => (
        {
          division: upperCaseFirstLetter(division),
          status: status ?? depositStatus ?? withdrawStatus,
          tokenCode: TOKENS[tokenId] ? t("histories." + tokenId) : "",
          ...others
        }
      ))
      .map(({ createdAt, status, division, amount, tokenCode }, index) => (
        <div key={index} className="money-history__cnt--point">
          <div className="money-history__cnt--point--box-first">
            <p className="money-history__cnt--point--box--text">{formatDateTime(createdAt, true)}</p>
          </div>
          <div className="money-history__cnt--point--box">
            <p
              className={classNames("money-history__cnt--point--box--text", getClassNameForStatus(status))}>{statusText(status)}</p>
          </div>
          <div className="money-history__cnt--point--box" style={{ minWidth: "50px" }}>
            <p
              className="money-history__cnt--point--box--text">{divisionText(division)}</p>
          </div>
          <div className="money-history__cnt--point--box">
            <p className="money-history__cnt--point--box--text">{formatPointAmount(amount)}</p>
          </div>
          <div className="money-history__cnt--point--box-last" style={{ minWidth: "80px" }}>
            <p className="money-history__cnt--point--box--text">{tokenCode}</p>
          </div>
        </div>
      ))
  );

  const renderNfts = () => (
    !nftLoading && !nftError && nftData && nftData.data.length > 0 && nftData.data
      .map(({ createdAt, status, type, amount, token, saleId }, index) => (
        <div key={index} className="money-history__cnt--sale">
          <div className="money-history__cnt--sale--box-first">
            <p className="money-history__cnt--sale--box--text">{formatDateTime(createdAt, true)}</p>
          </div>
          <div className="money-history__cnt--sale--box">
            <p
              className={classNames("money-history__cnt--sale--box--text", getClassNameForStatus(status))}>{statusText(status)}</p>
          </div>
          <div className="money-history__cnt--sale--box" style={{ minWidth: '70px' }}>
            <p className="money-history__cnt--sale--box--text blue-text">
              {typeText(saleId ? shortSaleName(type) : upperCaseFirstLetter(type))}
            </p>
          </div>
          <div className="money-history__cnt--sale--box" style={{ minWidth: '45px' }}>
            <p className="money-history__cnt--sale--box--text">{amount ? formatPointAmount(amount) : '----'}</p>
          </div>
          <div className="money-history__cnt--sale--box-last" style={{ minWidth: '30px' }}>
            <p className="money-history__cnt--sale--box--text">{token ?? '----'}</p>
          </div>
        </div>
      ))
  );

  return (
    <div className="money-history">
      <div className="money-history__title-cnt">
        <div className="money-history__title-cnt--title-box">
          <div className="money-history__title-cnt--title-box--icon">
            <img className="money-history__title-cnt--title-box--icon--img" src="/img/mypage-pc-tytle-left.png"
              alt="" />
          </div>
          <h2 className="money-history__title-cnt--title-box--title-text">{t("histories.title")}</h2>
          <div className="money-history__title-cnt--title-box--icon">
            <img className="money-history__title-cnt--title-box--icon--img" src="/img/mypage-pc-tytle-right.png"
              alt="" />
          </div>
        </div>
        <div className="money-history__title-cnt--button">
          <div className="money-history__title-cnt--button--box  btn-ripple circle-btn"
            onClick={() => router.push("/profile/histories")}>
            <p className="money-history__title-cnt--button--box--text">{t("histories.view_all")}</p>
          </div>
        </div>
      </div>

      <div className="money-history__cnt">
        <div className="money-history__cnt--button">
          <div id="point"
            className={classNames("money-history__cnt--button--cnt1", tabSelected === "TOKEN" && "active")}
            onClick={selectToken}>
            <p className="money-history__cnt--button--cnt1--text">{t("histories.point")}</p>
          </div>
          <div id="sale" className={classNames("money-history__cnt--button--cnt3", tabSelected === "NFT" && "active")}
            onClick={selectNFT}>
            <p className="money-history__cnt--button--cnt3--text">{t("histories.nft_sale")}</p>
          </div>
        </div>
        <div className="mh_cnt_wrap">
          {tabSelected === "TOKEN" && renderTokens()}
          {tabSelected === "NFT" && renderNfts()}
        </div>
      </div>

      <div className="button-cnt-sp">
        <div className="button-cnt-sp--button btn-ripple circle-btn" onClick={() => router.push("/profile/histories")}>
          <p className="button-cnt-sp--button--text">{t("histories.view_all")}</p>
        </div>
      </div>
    </div>
  );
}
