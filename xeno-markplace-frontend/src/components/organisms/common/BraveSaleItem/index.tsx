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

const BraveSaleItem = ({ info }: Props) => {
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
        className={`chara_contents round${info.nft_sale_package_id}`}
      >
        {info.nft_sale_package_id == 20 &&
          <img className="pack" src="/img/bravefrontier-sale/pack/pack1.png" />
        }
        {info.nft_sale_package_id == 21 &&
          <img className="pack" src="/img/bravefrontier-sale/pack/pack1.png" />
        }
        {info.nft_sale_package_id == 22 &&
          <img className="pack bottom" src="/img/bravefrontier-sale/pack/pack3.png" />
        }
        {info.nft_sale_package_id == 23 &&
          <img className="pack bottom" src="/img/bravefrontier-sale/pack/pack4.png" />
        }
        {info.nft_sale_package_id == 24 &&
          <img className="pack bottom" src="/img/bravefrontier-sale/pack/pack5.png" />
        }
        <div className={`cnt_body`}>
          <p className={`ttl`}>
            {t(`bravefrontierSale.pack_title${info.nft_sale_package_id}`)}
          </p>
          <p className={`txt mt5`}>
            {t(`bravefrontierSale.pack_content${info.nft_sale_package_id}`)}
          </p>
          <p className={`txt pack_detail`}>
            {t(`bravefrontierSale.pack_detail${info.nft_sale_package_id}`)}
          </p>

          {(info.nft_sale_package_id != 20 && info.nft_sale_package_id != 21) &&
            <div className="sale-caption">
              {info.nft_sale_package_id == 22 &&
                <img src="/img/bravefrontier-sale/pack/spack3.png" />
              }
              {info.nft_sale_package_id == 23 &&
                <img src="/img/bravefrontier-sale/pack/spack4.png" />
              }
              {info.nft_sale_package_id == 24 &&
                <img src="/img/bravefrontier-sale/pack/spack5.png" />
              }
              <div>
                {t(`bravefrontierSale.caption${info.nft_sale_package_id}`)}
              </div>
            </div>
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
            <div className={`price_alert ${lang}`}>
              <p className={`${lang}`}>
                {t("bravefrontierSale.remaining")} <span>
                  {/* {packageBalance.data ? packageBalance.data : ""} */}
                  9
                </span>/9 {t("bravefrontierSale.genesis_limit2")}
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
            {t("bravefrontierSale.spin_gacha")}
            <img
              src="/img/final-sale/feature/arrow_right.png"
              alt=""
              className=""
            />
          </button>
          <p>{t("bravefrontierSale.footerContent")}</p>
        </div>
      </li>
    </>
  );
};

export default BraveSaleItem;
