import SaleTicket from "@components/organisms/common/SaleTicket";
import { useAppDispatch } from "@hook/index";
import { TicketInfo } from "@constants/NFTTicket";
import { useState } from "react";
import { useTranslation } from "next-export-i18n";
import BraveSaleTicket from "@components/organisms/common/BraveSaleTicket";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";

export interface Props {
    ticketInfo: TicketInfo[]
}
const UseTicket = (info: Props) => {
    const [modalTicket, setIsOpenTicket] = useState(false);
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);

    return (
        <div className="bg--red-img">
            <section className="lottery" id="lottery">
                <div className="content-inner">
                    <div className="two_icon_ttl">
                        <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                        <span dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.title2") }} />
                        <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    </div>
                    <img className="ticket_sumple_img" src="/img/bravefrontier-sale/ticket/ticket_sumple.png" alt="" />
                    <p className="sale_notice right_custom" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket_sample") }} />
                    {info.ticketInfo.map((info: TicketInfo, index) =>
                        <BraveSaleTicket initValue={modalTicket} onClose={() => setIsOpenTicket(false)} key={index} />
                    )}
                    <div className="item__split--plus">
                        <span className="mark_left"></span>
                        <h3 className="split-title" dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket_sub_title1") }} />
                        <span className="mark_right"></span>
                    </div>
                    <div className="lottery__table --tab-show">
                        <dl className="lottery__table__inner">
                            <dt>{t("bravefrontierSale.ticket_tier")}</dt>
                            <dt className={`brnone ${lang != "ja" && "en"}`}>{t("bravefrontierSale.ticket_rewards")}</dt>
                            {/* <dt className="row-end">排出率</dt> */}
                            <dd className="row-start --icon">1</dd>
                            {/* <dd>{t("bravefrontierSale.ticket_lineup1")}</dd> */}
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket1") }} />
                            {/* <dd className="row-end --icon grid_row_span_2">5.0%</dd> */}
                            <dd className="row-start --icon">2</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket2") }} />
                            <dd className="row-start --icon">3</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket3") }} />
                            {/* <dd className="row-end grid_row_span_3">28.0%</dd> */}
                            <dd className="row-start">4</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket4") }} />
                            <dd className="row-start">5</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket5") }} />
                            <dd className="row-start">6</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket6") }} />
                            {/* <dd className="row-end grid_row_span_2">4.0%</dd> */}
                            <dd className="row-start">7</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket7") }} />
                            <dd className="row-start">8</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket8") }} />
                            {/* <dd className="row-end grid_row_span_2">24.0%</dd> */}
                            <dd className="row-start">9</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket9") }} />
                            <dd className="row-start">10</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket10") }} />
                            {/* <dd className="row-end grid_row_span_2">38.0%</dd> */}
                            <dd className="row-start">11</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket11") }} />
                            <dd className="row-start">12</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket12") }} />
                            <dd className="row-start">13</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket13") }} />
                            <dd className="row-start">14</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket14") }} />
                            <dd className="row-start last">15</dd>
                            <dd className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.ticket15") }} />
                        </dl>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default UseTicket;

