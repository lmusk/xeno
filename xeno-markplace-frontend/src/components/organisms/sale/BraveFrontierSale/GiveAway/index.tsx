import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";

const GiveAway = () => {
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);

    return <section className="notes">
        <div className="content-inner">
            <div className="two_icon_ttl" id="xeno_app">
                <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                <span className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.title1") }} />
                <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
            </div>
            {/* <p className={`svs3 ${lang == "en" && "en"}`} dangerouslySetInnerHTML={{ __html: t("hikaruSale.other2") }} /> */}
            {/* <p className="decoration_txt" dangerouslySetInnerHTML={{ __html: t("hikaruSale.decoration_text") }} />
            <p className="decoration_txt" dangerouslySetInnerHTML={{ __html: t("hikaruSale.decoration_text") }} />
            <p className="decoration_txt" dangerouslySetInnerHTML={{ __html: t("hikaruSale.decoration_text") }} /> */}
            <p className={`decoration_txt ${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.givaway_text1") }} />
            <p className={`decoration_txt ${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.givaway_text2") }} />
            <p className={`decoration_txt ${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.givaway_text3") }} />
            <div className="btns">
                <div className="btns-flex bottom">
                    <div className="bl_company">
                        <img className="logo" src="/img/bravefrontier-sale/logo/xeno_logo.png" alt="" />
                        <a className="btns-flex__item twitter_btn" href="https://twitter.com/PROJECTXENO_JP" target="_blank" rel="noopener noreferrer">
                            {lang == "ja" && <img src="/img/bravefrontier-sale/btn/btn_twitter.png" alt="" />}
                            {lang == "en" && <img src="/img/bravefrontier-sale/btn/btn_twitter_en.png" alt="" />}
                            {lang == "ar" && <img src="/img/bravefrontier-sale/btn/btn_twitter_ar.png" alt="" />}
                        </a>
                    </div>
                    <div className="bl_company">
                        <img className="logo" src="/img/bravefrontier-sale/logo/brave_logo.png" alt="" />
                        <a className="btns-flex__item twitter_btn" href="https://twitter.com/bfvs_jp" target="_blank" rel="noopener noreferrer">
                            {lang == "ja" && <img src="/img/bravefrontier-sale/btn/btn_twitter.png" alt="" />}
                            {lang == "en" && <img src="/img/bravefrontier-sale/btn/btn_twitter_en.png" alt="" />}
                            {lang == "ar" && <img src="/img/bravefrontier-sale/btn/btn_twitter_ar.png" alt="" />}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
}

export default GiveAway