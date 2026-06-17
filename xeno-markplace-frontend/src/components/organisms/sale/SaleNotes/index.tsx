import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";

const SaleNotes = () => {
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);

    return (
        <section className="notes pt50 pb50">
            <div className="content-inner">
                <div className="dot-box mt0">
                    <img src="/img/final-sale/feature/side_deco.png" alt="" className="side_deco_left" />
                    <img src="/img/final-sale/feature/side_deco.png" alt="" className="side_deco_right" />
                    <div className="dot-box__header">
                        <h2 className="dot-box__title">{t("hikaruSale.notes_ttl")}</h2>
                    </div>
                    <div className="dot-box__body">
                        <ul className="note-list">
                            <li className={`mt0 ${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes1")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes2")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes3")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes4")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes5")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes6")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes7")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes8")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes9")}</li>
                        </ul>
                    </div>
                </div>
                <div className="dot-box">
                    <img src="/img/final-sale/feature/side_deco.png" alt="" className="side_deco_left" />
                    <img src="/img/final-sale/feature/side_deco.png" alt="" className="side_deco_right" />
                    <div className="dot-box__header">
                        <h2 className="dot-box__title">{t("hikaruSale.disclaimer_ttl")}</h2>
                    </div>
                    <div className="dot-box__body">
                        <ul className="note-list">
                            <li className={`mt0 ${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.disclaimer1")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.disclaimer2")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.disclaimer3")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.disclaimer4")}</li>
                        </ul>
                    </div>
                </div>
                <div className="two_icon_ttl mt100" id="xeno_app">
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    <span dangerouslySetInnerHTML={{ __html: t("hikaruSale.other1") }} />
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                </div>
                <p className={`svs3 ${lang =="en" && "en"}`} dangerouslySetInnerHTML={{ __html: t("hikaruSale.other2") }} />
                <p className="has_two_line mt50" dangerouslySetInnerHTML={{ __html: t("hikaruSale.other3") }} />
                <div className="btns">
                    <div className="btns-flex">
                        <a className="btns-flex__item" href="https://app.adjust.com/108jozwz" target="_blank" rel="noopener noreferrer">
                            <img src="/img/final-sale/feature/img_button1.png" alt="" />
                        </a>
                        <a className="btns-flex__item"
                            href="https://play.google.com/store/apps/details?id=com.epochstudio.xeno/" target="_blank" rel="noopener noreferrer">
                            <img src="/img/final-sale/feature/img_button2.png" alt="" />
                        </a>
                    </div>
                </div>
                <div className="two_icon_ttl mt200">
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    <span dangerouslySetInnerHTML={{ __html: t("hikaruSale.other1") }} />
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                </div>
                <p className={`svs3 ${lang =="en" && "en"}`} dangerouslySetInnerHTML={{ __html: t("hikaruSale.other4") }} />
                <div className="sn_btns mt50 pb200">
                    <div className="img_wrap">
                        <img src="/img/final-sale/feature/twitter.png" alt="" />
                    </div>
                    <div className="img_wrap">
                        <img src="/img/final-sale/feature/discord.png" alt="" />
                    </div>
                </div>
            </div>
        </section>
    );
};
export default SaleNotes;
