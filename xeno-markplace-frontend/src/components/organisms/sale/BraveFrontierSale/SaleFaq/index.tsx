import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";

const SaleFaq = () => {
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);

    return (
        <section className="faq_sec">
            <div className="content-inner mypage-contact">
                <div className="two_icon_ttl mt100">
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    <span>{t("hikaruSale.faqttl")}</span>
                    <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                </div>
                <div className="panel-group mt50">
                    <div className="panel tab-B is-show">
                        <div className="faq__accordion js-accordion-box">
                            <ul className="faq__list">
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q1")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a1")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q2")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a2")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q3")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p dangerouslySetInnerHTML={{ __html: t("hikaruSale.faq_a3") }} />
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q4")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p dangerouslySetInnerHTML={{ __html: t("hikaruSale.faq_a4") }} />
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q5")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a5")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q6")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a6")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q7")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a7")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q8")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a8")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q9")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p dangerouslySetInnerHTML={{ __html: t("hikaruSale.faq_a9") }} />
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q10")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a10")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q11")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a11")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q12")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a12")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q13")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a13")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q14")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a14")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q15")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a15")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q16")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a16")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className="faq__list__item">
                                    <h3 className={`faq__title js-accordion-trigger ${lang == "en" && "en"}`}>{t("hikaruSale.faq_q17")}</h3>
                                    <div className="faq__accordion__body">
                                        <div className="faq__accordion__body__inner">
                                            <div className="faq__accordion__answer">
                                                <p className={`mt0 ${lang == "en" && "en"}`}>{t("hikaruSale.faq_a17")}</p>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default SaleFaq;