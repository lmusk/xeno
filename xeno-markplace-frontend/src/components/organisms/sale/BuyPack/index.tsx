import SaleItem from "@components/organisms/common/SaleItem";
import { SaleInfo } from "@constants/NFTSale";
import { useTranslation } from "next-export-i18n";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";

export interface Props {
    saleInfo: SaleInfo[]
}
const BuyPack = (info: Props) => {
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);
    return (
        <section className="lottery-rate">
            <div className="container_full">
                <ul className="chara_list_area">
                    {info.saleInfo.map((info: SaleInfo, index) =>
                        <SaleItem info={info} key={index} />
                    )}
                </ul>
            </div>
            <div className="content-inner">
                <div className="two_icon_ttl mt170">
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    <span dangerouslySetInnerHTML={{ __html: t("hikaruSale.hikaru_collaboration_sale_details") }} />
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                </div>
                <div className="item__split">
                    <span className="mark_left"></span>
                    <h3 className="split-title is-letter">{t("hikaruSale.contents_hikaru_gacha")}</h3>
                    <span className="mark_right"></span>
                </div>
                <div className="lottery-rate__table2">
                    <dl className="lottery-rate__table__column --head">
                        <dt></dt>
                        <dt>{t("hikaruSale.hikaru_genesis_5")}</dt>
                        <dt>{t("hikaruSale.hikaru_xeno")}</dt>
                        <dt>{t("hikaruSale.xeno")}</dt>
                    </dl>
                    <div className="lottery-rate__table2__inner" id="table-pack1">
                        <dl className="lottery-rate__table__column">
                            <dd className="--gray">{t("hikaruSale.one_time")}</dd>
                            <dd className="--disabled">—</dd>
                            <dd className="">10%</dd>
                            <dd>90%</dd>
                        </dl>
                        <dl className="lottery-rate__table__column">
                            <dd className="--gray">{t("hikaruSale.ten_times")}</dd>
                            <dd className="none-flex"><div className="small">0.3%<br /><span className="refer">{t("hikaruSale.limited_16")}</span></div></dd>
                            <dd className="none-flex"><div className="small">-<br /><span className="refer" dangerouslySetInnerHTML={{ __html: t("hikaruSale.others_1_airdrop_guaranteed") }} /></div></dd>
                            <dd>99.7%</dd>
                        </dl>
                    </div>
                </div>
                <p className="txt_notice">{t("hikaruSale.gacha_notice")}</p>
                <div className="plus_slit_wrap mb__20">
                    <div className="item__split--plus">
                        <span className="mark_left"></span>
                        <h3 className="split-title" dangerouslySetInnerHTML={{ __html: t("hikaruSale.airdrop_1_hikaru_xeno") }} />
                        <span className="mark_right"></span>
                    </div>
                </div>
                <div className="airdrop num02 yellow">
                    <div className="imgWrapper">
                        <img className="chara_hikaru" src="/img/final-sale/feature/hikaru_samurai_g5s.png" alt="" />
                    </div>
                    <div>
                        <p>{t("hikaruSale.overall_benefits_for_the_top_total_purchasers")}</p>
                        <p>{t("hikaruSale.overall_benefits_description_1")}</p>
                        <p dangerouslySetInnerHTML={{ __html: t("hikaruSale.overall_benefits_description_2") }} />
                    </div>
                </div>
                <div className="plus_slit_wrap mb__20" id="airdrop_2">
                    <div className="item__split--plus">
                        <span className="mark_left"></span>
                        <h3 className="split-title" dangerouslySetInnerHTML={{ __html: t("hikaruSale.airdrop_2_hikaru_xeno") }} />
                        <span className="mark_right"></span>
                    </div>
                </div>
                <div className="airdrop num02 yellow">
                    <div className="imgWrapper">
                        <img className="chara_hikaru2" src="/img/final-sale/feature/base_samurai_hikaru.png" alt="" />
                    </div>
                    <div>
                        <p>{t("hikaruSale.benefits_for_the_top_purchasers_every_3_days")}</p>
                        <p>{t("hikaruSale.purchasers_description")}</p>
                        <img className="airdrop_table" src={`/img/final-sale/feature/${lang == "ja" ? "airdrop_table" : "airdrop_table_en"}.jpg`} alt="" />
                        <p className="notice">{t("hikaruSale.notice_red_model")}</p>
                    </div>
                </div>
                <p className="notice_txt">{t("hikaruSale.notice_txt")}</p>
            </div>
        </section>
    );
};
export default BuyPack;
