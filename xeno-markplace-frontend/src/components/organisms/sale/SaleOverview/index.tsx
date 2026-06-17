import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";
import { getSaleTerm } from "../../../../functions/isSaleTerm";

const SaleOverview = () => {
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);
    let saleTerm = getSaleTerm()

    return (
        <div className="info">
            <div className="content-inner">
                {saleTerm &&
                    <div className={`info-time ${lang != "ja" && "en"}`}>
                        <span className="sp_top">{t("hikaruSale.sale_start")}
                            <span className="sp">&nbsp;―&nbsp;</span>
                        </span>
                        <span className="pc"> ― </span>
                        <span>{t("hikaruSale.sale_end")}</span>
                    </div>}
                {!saleTerm &&
                    <div className={`info-time ${lang != "ja" && "en"}`}>
                        <span dangerouslySetInnerHTML={{ __html: t("hikaruSale.sale_end_txt") }} />
                    </div>
                }
                <div className="leaves_deco">
                    <img src="/img/final-sale/feature/leave.png" alt="" className="pc" />
                    <img src="/img/final-sale/feature/leave_sp.png" alt="" className="sp" />
                    <h2 className={`large-title ${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("hikaruSale.sale_catch") }} />
                </div>
                <p className="decoration_txt" dangerouslySetInnerHTML={{ __html: t("hikaruSale.decoration_text") }} />
                <p className="lottery__lead-text" dangerouslySetInnerHTML={{ __html: t("hikaruSale.lottery_lead_text") }} />
            </div>
        </div>
    );
};
export default SaleOverview;
