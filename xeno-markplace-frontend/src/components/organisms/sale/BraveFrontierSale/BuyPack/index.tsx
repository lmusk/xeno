import BraveSaleItem from "@components/organisms/common/BraveSaleItem";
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
            <div className="content-inner">
                <div className="two_icon_ttl">
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    {/* <span dangerouslySetInnerHTML={{ __html: t("hikaruSale.hikaru_collaboration_sale_details") }} /> */}
                    <span dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.title3") }} />
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                </div>
                <ul className="chara_list_area">
                    {info.saleInfo.map((info: SaleInfo, index) =>
                         index === 2 ?
                      <>
                        <div className="break"></div>
                        <BraveSaleItem info={info} key={index} />
                      </> :
                      <BraveSaleItem info={info} key={index} />
                    )}
                </ul>
            </div>
            <div className="content-inner">
                <div className="two_icon_ttl">
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    {/* <span dangerouslySetInnerHTML={{ __html: t("hikaruSale.hikaru_collaboration_sale_details") }} /> */}
                    <span dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.title4") }} />
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                </div>
                <div className="item__split">
                    <span className="mark_left"></span>
                    <h3 className="split-title" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_sub_title1") }} />
                    <span className="mark_right"></span>
                </div>
                <div className="table_wrapper">
                    <div className="lottery-rate__table2">
                        <dl className="lottery-rate__table__column --head">
                            <dt></dt>
                            <dt dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_lineup1") }} />
                            <dt dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_lineup2") }} />
                            <dt dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_lineup3") }} />
                            <dt className="column">
                                {t("bravefrontierSale.pack_lineup4")}
                                <span>
                                    {t("bravefrontierSale.vargas")}
                                    <br />{t("bravefrontierSale.selena")}
                                    <br />{t("bravefrontierSale.eze")}
                                </span>
                            </dt>
                            <dt dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_lineup5") }} />
                        </dl>
                        <div className="lottery-rate__table2__inner" id="table-pack1">
                            <dl className="lottery-rate__table__column">
                                <dd className="--gray" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_genre1") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="none-flex" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack3") }} />
                                <dd dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack8") }} />
                            </dl>
                            <dl className="lottery-rate__table__column">
                                <dd className="--gray" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_genre2") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="none-flex" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack4") }} />
                                <dd dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack8") }} />
                            </dl>
                            <dl className="lottery-rate__table__column">
                                <dd className="--gray" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_genre3") }} />
                                <dd className="none-flex" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack2") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="--disabled none-flex" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack5") }} />
                                <dd dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack9") }} />
                            </dl>
                            <dl className="lottery-rate__table__column">
                                <dd className="--gray" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_genre4") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="none-flex" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack2") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="--disabled none-flex" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack6") }} />
                                <dd dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack8") }} />
                            </dl>
                            <dl className="lottery-rate__table__column">
                                <dd className="--gray" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_genre5") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="--disabled" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack1") }} />
                                <dd className="none-flex" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack2") }} />
                                <dd className="--disabled none-flex" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack7") }} />
                                <dd dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack8") }} />
                            </dl>
                        </div>
                    </div>
                </div>
                <p className="sale_notice sp_left" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_notice") }} />
                {/* <p className="txt_notice">{t("hikaruSale.gacha_notice")}</p> */}
                <div className="plus_slit_wrap mb__20">
                    <div className="item__split--plus">
                        <span className="mark_left"></span>
                        <h3 className="split-title" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.pack_sub_title2") }} />
                        <span className="mark_right"></span>
                    </div>
                </div>
                <img className="img_airdrop" src={`/img/bravefrontier-sale/airdrop/ticket_sumple${lang == "en" ? "_en" : (lang == "ar" ? "_ar" : "")}.png`} alt="" />
                {/* <div className="airdrop num02 yellow">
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
                <p className="notice_txt">{t("hikaruSale.notice_txt")}</p> */}
            </div>
        </section>
    );
};
export default BuyPack;
