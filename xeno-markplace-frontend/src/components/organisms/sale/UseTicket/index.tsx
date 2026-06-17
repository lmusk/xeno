import SaleTicket from "@components/organisms/common/SaleTicket";
import { useAppDispatch } from "@hook/index";
import { TicketInfo } from "@constants/NFTTicket";
import { useState } from "react";
import { useTranslation } from "next-export-i18n";

export interface Props {
    ticketInfo: TicketInfo[]
}
const UseTicket = (info: Props) => {
    const [modalTicket, setIsOpenTicket] = useState(false);
    const { t } = useTranslation();

    return (
        <div className="bg--red-img">
            <section className="lottery pt20" id="lottery">
                <div className="content-inner">
                    <div className="two_icon_ttl mt100">
                        <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                        <span>{t("hikaruSale.more_ticket_ttl")}</span>
                        <img src="/img/final-sale/feature/XENO.svg" alt="" className="" />
                    </div>
                    <img className="ticket_sumple_img" src="/img/final-sale/feature/ticket_sumple.png" alt="" />
                    {info.ticketInfo.map((info: TicketInfo, index) =>
                        <SaleTicket initValue={modalTicket} onClose={() => setIsOpenTicket(false)} key={index} />
                    )}
                    <div className="item__split--plus">
                        <span className="mark_left"></span>
                        <h3 className="split-title">{t("hikaruSale.ticket_detail_ttl")}</h3>
                        <span className="mark_right"></span>
                    </div>
                    <div className="lottery__table --tab-show mt50">
                        <dl className="lottery__table__inner">
                            <dt>{t("hikaruSale.ticket_tier")}</dt>
                            <dt className="brnone">{t("hikaruSale.ticket_rewards")}</dt>
                            {/* <dt className="row-end">排出率</dt> */}
                            <dd className="row-start --icon">1</dd>
                            <dd>{t("hikaruSale.ticket_lineup1")}</dd>
                            {/* <dd className="row-end --icon grid_row_span_2">5.0%</dd> */}
                            <dd className="row-start">2</dd>
                            <dd>{t("hikaruSale.ticket_lineup2")}</dd>
                            <dd className="row-start">4</dd>
                            <dd>{t("hikaruSale.ticket_lineup3")}</dd>
                            {/* <dd className="row-end grid_row_span_3">28.0%</dd> */}
                            <dd className="row-start">5</dd>
                            <dd>{t("hikaruSale.ticket_lineup4")}</dd>
                            <dd className="row-start">6</dd>
                            <dd>{t("hikaruSale.ticket_lineup5")}</dd>
                            <dd className="row-start">7</dd>
                            <dd>{t("hikaruSale.ticket_lineup6")}</dd>
                            {/* <dd className="row-end grid_row_span_2">4.0%</dd> */}
                            <dd className="row-start">8</dd>
                            <dd>{t("hikaruSale.ticket_lineup7")}</dd>
                            <dd className="row-start">9</dd>
                            <dd>{t("hikaruSale.ticket_lineup8")}</dd>
                            {/* <dd className="row-end grid_row_span_2">24.0%</dd> */}
                            <dd className="row-start">10</dd>
                            <dd>{t("hikaruSale.ticket_lineup9")}</dd>
                            <dd className="row-start">11</dd>
                            <dd>{t("hikaruSale.ticket_lineup10")}</dd>
                            {/* <dd className="row-end grid_row_span_2">38.0%</dd> */}
                            <dd className="row-start">12</dd>
                            <dd>{t("hikaruSale.ticket_lineup11")}</dd>
                        </dl>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default UseTicket;

