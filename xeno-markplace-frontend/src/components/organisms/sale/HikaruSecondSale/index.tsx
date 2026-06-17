import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import React, { useEffect } from "react";
import { TicketInfo } from "@constants/NFTTicket";
import { SaleInfo } from "@constants/NFTSale";
import SaleOverview from "../SaleOverview";
import SaleFirstView from "../FirstView";
import SaleNotes from "../SaleNotes";
import BuyPack from "../BuyPack";
import UseTicket from "../UseTicket";
import SaleFaq from "../SaleFaq";
import SaleRanking from "../SaleRanking";
import NFTInformation from "../NFTInformation";
import GamePack from "../GamePack";

export interface Props {
    ticketInfo: TicketInfo[]
    saleInfo: SaleInfo[]
}
const HikaruSecondSale = (info: Props) => {
    useEffect(() => {
        // タブに対してクリックイベントを適用
        const tabs = document.getElementsByClassName("js-tab");
        for (let i = 0; i < tabs.length; i++) {
            tabs[i].addEventListener("click", tabSwitch, false);
        }

        // タブをクリックすると実行する関数
        function tabSwitch() {
            // タブのclassの値を変更
            document.getElementsByClassName("is-active")[0].classList.remove("is-active");
            // @ts-ignore
            this.classList.add("is-active");
            // コンテンツのclassの値を変更
            document.getElementsByClassName("is-show")[0].classList.remove("is-show");
            const arrayTabs = Array.prototype.slice.call(tabs);
            // @ts-ignore
            const index = arrayTabs.indexOf(this);
            document.getElementsByClassName("panel")[index].classList.add("is-show");
        };

        let activeIndex: number;
        const slideDownAccordion = (el: any) => {
            el.classList.add("--active");
            el.style.height = "auto";
            let h = el.offsetHeight;
            el.style.height = h + "px";
            el.animate([
                { height: 0 },
                { height: h + "px" }
            ], {
                duration: 300
            });
        };

        const slideUpAccordion = (el: any) => {
            el.classList.remove("--active");
            el.style.height = 0;
        };
        const accordionsDom = document.querySelectorAll(".js-accordion-box");
        accordionsDom.forEach((accordion) => {

            const activeClass = "--active";
            const accordionBtns = accordion.querySelectorAll(".js-accordion-trigger");
            accordionBtns.forEach((accordionBtn: any, index) => {
                accordionBtn.addEventListener("click", (e: any) => {
                    activeIndex = index;
                    e.target.parentNode.classList.toggle(activeClass);
                    let content: any;
                    if (accordionBtn.hasAttribute("data-accordion-target")) {
                        let selDom = accordionBtn.getAttribute("data-accordion-target")
                        if (selDom) {
                            content = document.getElementById(selDom);
                        }
                    } else {
                        content = accordionBtn.nextElementSibling;
                    }
                    if (e.target.parentNode.classList.contains(activeClass)) {
                        slideDownAccordion(content);
                    } else {
                        slideUpAccordion(content);
                    }
                    let container = accordion.closest(".scroll-control");
                    if (accordionBtn.parentNode !== null && accordionBtn.parentNode.classList.contains(activeClass) == false && container !== null) {
                        container.classList.remove(activeClass);

                    } else if (container !== null) {
                        container.classList.add(activeClass);
                    }
                });
            });
        });
    }, []);

    return (
        <div className="final-sale">
            <main>
                <SaleFirstView />
                <SaleOverview />
                <BuyPack saleInfo={info.saleInfo} />
                <SaleRanking />
                <NFTInformation />
                <UseTicket ticketInfo={info.ticketInfo} />
                {/* <PartnerInfo /> */}
                <GamePack />
                <SaleFaq />
                <SaleNotes />
            </main>
        </div>
    );
};
export default HikaruSecondSale;
