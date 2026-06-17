import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";


const SaleOverview = () => {
    const { t } = useTranslation();
    const lang = useAppSelector(selectLanguage);

    const sliders = document.querySelectorAll(".slider-001");

    sliders.forEach((slider, cont_slider) => {
        let slideIndex = 1;
        let slides = slider.querySelectorAll(".slide-001");
        let prev = document.createElement("span");
        prev.classList.add("prev-001");
        prev.innerHTML = "&#10094;";
        slider.append(prev);
        let next = document.createElement("span");
        next.classList.add("next-001");
        next.innerHTML = "&#10095;";
        slider.append(next);

        let dots = document.createElement("div");
        dots.classList.add("dots");
        slider.append(dots);

        slides.forEach((slide, cont_slide) => {
            let dot = document.createElement("span");
            dot.classList.add("dot");
            dots.append(dot);
            dot.addEventListener("click", (e) => {
                slideIndex = cont_slide + 1;
                slides.forEach((slide, idx) => {
                    (slide as HTMLElement).style.left = `-${(slideIndex - 1) * 100}%`;
                });
            });

            let numberText = document.createElement("div");
            numberText.classList.add("numbertext");
            numberText.innerText = `${cont_slide + 1}/${slides.length}`;
            slide.insertAdjacentElement("afterbegin", numberText);
        });

        next.addEventListener("click", (e) => {
            slideIndex = slideIndex === slides.length ? 1 : slideIndex + 1;
            slides.forEach((slide) => {
                (slide as HTMLElement).style.left = `-${(slideIndex - 1) * 100}%`;
            });
        });

        prev.addEventListener("click", (e) => {
            slideIndex = slideIndex === 1 ? slides.length : slideIndex - 1;
            slides.forEach((slide) => {
                (slide as HTMLElement).style.left = `-${(slideIndex - 1) * 100}%`;
            });
        });
    });



    return (
        <div className="info">
            <div className="content-inner">
                <div className={`info-time ${lang != "ja" && "en"}`}>
                    {/* <span className="sp_top">{t("hikaruSale.sale_start")}
                        <span className="sp">&nbsp;―&nbsp;</span>
                    </span>
                    <span className="pc"> ― </span>
                    <span>{t("hikaruSale.sale_end")}</span> */}
                    <span className={`${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.sale_prestart") }} />
                </div>
                <div className="game_sumple">
                    <img src="/img/bravefrontier-sale/game_sumple/game_sumple1.jpg" alt="" />
                    <img src="/img/bravefrontier-sale/game_sumple/game_sumple2.jpg" alt="" />
                    <img src="/img/bravefrontier-sale/game_sumple/game_sumple3.jpg" alt="" />
                </div>

                <div className="slider-001">
                    <div className="slide-001">
                        <div className="slide-content-001"><img src="/img/bravefrontier-sale/game_sumple/game_sumple1.jpg" /></div>
                        {/* <div className="slide-caption-001">slide-01</div> */}
                    </div>
                    <div className="slide-001">
                        <div className="slide-content-001"><img src="/img/bravefrontier-sale/game_sumple/game_sumple2.jpg" /></div>
                        {/* <div className="slide-caption-001">slide-02</div> */}
                    </div>
                    <div className="slide-001">
                        <div className="slide-content-001"><img src="/img/bravefrontier-sale/game_sumple/game_sumple3.jpg" /></div>
                        {/* <div className="slide-caption-001">slide-03</div> */}
                    </div>
                </div>

                {/* {!saleTerm &&
                    <div className={`info-time ${lang != "ja" && "en"}`}>
                        <span dangerouslySetInnerHTML={{ __html: t("hikaruSale.sale_end_txt") }} />
                    </div>
                } */}
                <div className="leaves_deco">
                    <img src="/img/final-sale/feature/leave.png" alt="" className="pc" />
                    <img src="/img/final-sale/feature/leave_sp.png" alt="" className="sp" />
                    {/* <h2 className={`large-title ${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("hikaruSale.sale_catch") }} /> */}
                    <h2 className={`large-title ${lang != "ja" && "en"}`} dangerouslySetInnerHTML={{ __html: t("bravefrontierSale.sale_catch") }} />
                </div>
            </div>
        </div>
    );
};
export default SaleOverview;
