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
                        <h2 className="dot-box__title" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes_ttl") }} />
                    </div>
                    <div className="dot-box__body">
                        <ul className="note-list">
                            {/* <li className={`mt0 ${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes1")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.notes2")}</li> */}
                            <li className={`mt0 ${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes1") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes2") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes3") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes4") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes5") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes6") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes7") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes8") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.notes9") }} />
                        </ul>
                    </div>
                </div>
                <div className="dot-box">
                    <img src="/img/final-sale/feature/side_deco.png" alt="" className="side_deco_left" />
                    <img src="/img/final-sale/feature/side_deco.png" alt="" className="side_deco_right" />
                    <div className="dot-box__header">
                        <h2 className="dot-box__title" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.disclaimer_ttl") }} />
                    </div>
                    <div className="dot-box__body">
                        <ul className="note-list">
                            {/* <li className={`mt0 ${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.disclaimer1")}</li>
                            <li className={`${lang =="en" && "en"}`} data-content="・">{t("hikaruSale.disclaimer2")}</li> */}
                            <li className={`mt0 ${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.disclaimer1") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.disclaimer2") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.disclaimer3") }} />
                            <li className={`${lang == "en" && "en"}`} data-content="・" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.disclaimer4") }} />
                        </ul>
                    </div>
                </div>
                <div className="two_icon_ttl mt100" id="xeno_app">
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    <span dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.title5") }} />
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                </div>
                <p className={`svs3 ${lang == "en" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.other1") }} />
                <p className="has_two_line mt50" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.other2") }} />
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
                <div className="two_icon_ttl">
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    <span dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.title6") }} />
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                </div>
                <p className={`svs3 ${lang == "en" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.other3") }} />
                <div className="sn_btns pb200">
                    <a href="https://twitter.com/PROJECTXENO_JP" className="img_wrap" target="_blank" rel="noopener noreferrer">
                        <img src="/img/bravefrontier-sale/btn/btn_x.png" alt="" />
                    </a>
                    <a href="https://discord.com/invite/G4bk9nhJpG" className="img_wrap" target="_blank" rel="noopener noreferrer">
                        <img src="/img/final-sale/feature/discord.png" alt="" />
                    </a>
                </div>
            </div>
        </section>
    );
};
export default SaleNotes;
