import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";
import Link from "next/link";

const NFTInformation = () => {
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);

    return (
        <div className="bg--red-img">
            <section className="lottery pt20" id="lottery">
                <div className="content-inner">
                    <div className="two_icon_ttl mt170">
                        <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                        <span dangerouslySetInnerHTML={{ __html: t("hikaruSale.hikaru_genesis_about_3_models") }} />
                        <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    </div>
                    <img className="ticket_sumple_img" src="/img/final-sale/feature/hikaru_3.png" alt="" />
                    <div className="item__split--plus">
                        <span className="mark_left"></span>
                        <h3 className="split-title">{t("hikaruSale.how_to_obtain")}</h3>
                        <span className="mark_right"></span>
                    </div>
                    <div className="lottery-rate__table3">
                        <dl className="lottery-rate__table__column --head">
                            {/* <dt className="lottery-rate__table3--title --none"></dt> */}
                            <dt dangerouslySetInnerHTML={{ __html: t("hikaruSale.red_version") }} />
                            <dt dangerouslySetInnerHTML={{ __html: t("hikaruSale.black_version") }} />
                            <dt dangerouslySetInnerHTML={{ __html: t("hikaruSale.yellow_version") }} />
                        </dl>
                        <div className="lottery-rate__table3__inner">
                            <dl className="lottery-rate__table__column">
                                <dd className={`column ${lang =="en" && "en"}`}>
                                    <p>{t("hikaruSale.airdrops_for_the_top_1st_3rd_purchasers")}</p>
                                    <button>
                                        <Link href={"#airdrop_2"}>{t("hikaruSale.more_details")}</Link>
                                        <span></span>
                                    </button>
                                </dd>
                                <dd className={`column ${lang =="en" && "en"}`}>
                                    <p>{t("hikaruSale.obtainable_with_a_certain_probability_from_a_10x_gacha")}</p>
                                </dd>
                                <dd className={`column ${lang =="en" && "en"}`}>
                                    <p>{t("hikaruSale.obtainable_with_a_certain_probability_from_a_10x_gacha")}
                                        <br />{t("hikaruSale.obtainable_with_a_certain_probability_from_hikaru_ticket")}
                                        <br />{t("hikaruSale.8th_period_gxe_partner_drawing_benefit")}
                                    </p>
                                </dd>
                            </dl>
                        </div>
                    </div>
                    <p className="txt_center f15">{t("hikaruSale.about3_notice")}</p>
                </div>
            </section>
        </div>
    );
};
export default NFTInformation;

