import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectAuthToken } from "@redux/slices/authSlice";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import EntryStep from "@components/organisms/modal/EntryModal";
import SuccessDetailBuy from "@components/organisms/common/SuccessDetailBuy";
import BuySaleItemConfirm from "@components/organisms/modal/BuySaleItemConfirm";
import { SaleInfo } from "@constants/NFTSale";
import { useSelectedLanguage, useTranslation } from "next-export-i18n";
import { selectTokens } from "@redux/slices/tokenSlice";
import { getPackageContentBalance, selectPackageContentBalance } from "@redux/slices/packSlice";
import { formatPointAmount } from "@constants/utils";
import { getSaleTerm } from "../../../../functions/isSaleTerm";

export interface Props {
  info: SaleInfo;
}

const SaleItem = ({ info }: Props) => {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);
  const isConnected = !!useAppSelector(selectAuthToken);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { data: tokens } = useAppSelector(selectTokens);
  const packageBalance = useAppSelector(selectPackageContentBalance);
  const point = tokens?.find(item => item.id === 4)?.totalAmount || 0;
  const { lang } = useSelectedLanguage();
  let saleTerm = getSaleTerm()

  const hikaruGenesisPakcageNum = 16;
  useEffect(() => {
    dispatch(getPackageContentBalance({ nftSalePackageContentId: hikaruGenesisPakcageNum }));
  }, []);

  useEffect(() => {
    setShow(show);
  }, [show]);

  return (
    <>
      <li
        className={`chara_contents ${info.nftListCount == 1 ? "round1" : "round10"
          }`}
      >
        <div className={`cnt_body ${info.nft_sale_package_id == 15 && "margin"}`}>
          <p className={`ttl ${info.nft_sale_package_id == 15 && "lh_custom"}`}>
            {(lang === "ja" && info.nft_sale_package_id == 15) && "ヒカルガチャ 1回"}
            {(lang === "ja" && info.nft_sale_package_id == 16) && "ヒカルガチャ 10連"}
            {(lang !== "ja" && info.nft_sale_package_id == 15) && "Hikaru 1x Gacha"}
            {(lang !== "ja" && info.nft_sale_package_id == 16) && "Hikaru 10x Gacha"}
          </p>
          <p className={`txt mt10 ${info.nft_sale_package_id == 15 && "lh_custom"}`}>
            {(lang === "ja" && info.nft_sale_package_id == 15) && "獲得内容：XENO 1体"}
            {(lang === "ja" && info.nft_sale_package_id == 16) && "獲得内容：XENO 10体"}
            {(lang !== "ja" && info.nft_sale_package_id == 15) && "Content: 1 XENO"}
            {(lang !== "ja" && info.nft_sale_package_id == 16) && "Content: 10 XENOs"}
          </p>
          <p className={`txt ${info.nft_sale_package_id == 15}`}>
            {(lang === "ja" && info.nft_sale_package_id == 15) && "※10%の確率でヒカルXENO（サムライ）\n※ヒカル以外のXENOはクラスランダム"}
            {(lang === "ja" && info.nft_sale_package_id == 16) && "※確率でヒカルGENESIS 5（サムライ）"}
            {(lang !== "ja" && info.nft_sale_package_id == 15) && "*10% probability of winning Hikaru XENO (SAMURAI). \n*Class of XENOs other than Hikaru are randomly assigned."}
            {(lang !== "ja" && info.nft_sale_package_id == 16) && "*Hikaru GENESIS 5 (SAMURAI) available in a probability-based draw."}
          </p>
          {(lang === "ja" && info.nft_sale_package_id == 16) &&
            <img
              className="omake"
              src="/img/final-sale/feature/hikaru_pack_omake.png"
              alt=""
            />
          }
          {(lang !== "ja" && info.nft_sale_package_id == 16) &&
            <img
              className="omake"
              src="/img/final-sale/feature/hikaru_pack_omake_en.png"
              alt=""
            />
          }
        </div>
        <div className="cnt_footer">
          <div className="price_cnt_wrap">
            {lang === "ja" &&
              <img
                src="/img/final-sale/feature/price_mark.png"
                alt=""
                className="price_mark pc"
              />}
            {lang === "ja" &&
              <img
                src="/img/final-sale/feature/price_mark_sp.png"
                alt=""
                className="price_mark sp"
              />}
            {lang !== "ja" &&
              <img
                src="/img/final-sale/feature/price_mark_en.png"
                alt=""
                className="price_mark pc"
              />}
            <span className="price">
              <img src="/img/frame-icon/icon_marketmoney.png" alt="XENOp" />
              {info.sellingPrice} MM
            </span>
          </div>
          {info.isBonus && (
            <div className="price_alert">
              <p>
                {t("hikaruSale.genesis_limit")} <span>{packageBalance.data ? packageBalance.data : ""}</span>/16 {t("hikaruSale.genesis_limit2")}
              </p>
            </div>
          )}
          <button
            className={`buy_btn ${!saleTerm && "disable"}`}
            onClick={() => {
              if(!saleTerm) return false;
              if (isConnected) {
                setShow(true);
              } else {
                dispatch(
                  openAppModal({
                    children: (
                      <EntryStep onClose={() => dispatch(closeAppModal())} />
                    ),
                    requestOpen: "BuyAction",
                    classWrapper: "login-out",
                  })
                );
              }
            }}
          >
            {t("hikaruSale.spin_gacha")}
            <img
              src="/img/final-sale/feature/arrow_right.png"
              alt=""
              className=""
            />
          </button>
          <div className="limitCoin">
            <span className={`${lang != "ja" && "font_sm"}`}>▶︎ {t("hikaruSale.mm_in_possession")}</span>
            <img src="/img/frame-icon/icon_marketmoney.png" alt="XENOp" />
            <span>{formatPointAmount(point)}</span>
          </div>
          {isConnected && (
            <BuySaleItemConfirm
              initValue={show}
              item={info}
              onSuccess={() => {
                dispatch(
                  openAppModal({
                    children: (
                      <SuccessDetailBuy
                        onTop={() => router.push("/")}
                        onMyPage={() => router.push("/profile/dashboard")}
                      />
                    ),
                    requestOpen: "BuyAction",
                    classWrapper: "login-out",
                  })
                );
              }}
              onClose={() => {
                setShow(false);
              }}
            />
          )}
        </div>
      </li>
    </>
  );
};

export default SaleItem;
