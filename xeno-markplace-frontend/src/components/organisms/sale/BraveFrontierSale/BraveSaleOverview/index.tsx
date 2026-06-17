import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";


const BraveSaleOverview = () => {
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);

    return (
        <div className="info">
            <div className="content-inner">
                <div className={`info-time`}>
                    <span>{t("braveFrontierSale.sale_start_txt") }</span>
                </div>
                
                <div className="leaves_deco">
                    <img src="/img/common/leave.png" alt="" className="pc" />
                    <img src="/img/common/leave_sp.png" alt="" className="sp" />
                    <h2 className={`large-title`} dangerouslySetInnerHTML={{ __html: t("braveFrontierSale.sale_catch") }} />
                </div>
            </div>
        </div>
    );
};
export default BraveSaleOverview;
