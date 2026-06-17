import { useAppDispatch } from "@hook/index";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useTranslation } from "next-export-i18n";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import Link from "next/link";

const GamePack = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const lang = useAppSelector(selectLanguage);

    return (
        <div className="gxe">
            <div className="has_two_line mt50 lg">
                <p dangerouslySetInnerHTML={{ __html: t("hikaruSale.hikaru_packes_are_also_available_at_the_project_xeno") }} />
            </div>
            {lang == "ja" ? <img className="game_pack_img" src="/img/final-sale/feature/game_hikaru_pack.jpg" alt="" />
                : <img className="game_pack_img" src="/img/final-sale/feature/game_hikaru_pack_en.jpg" alt="" />}

            <p className="decoration_txt" dangerouslySetInnerHTML={{ __html: t("hikaruSale.this_pack_is_valuable_that_100_guaranteed_to_win_hikaru_xeno") }} />
            <p className="txt" dangerouslySetInnerHTML={{ __html: t("hikaruSale.hikaru_collaboration_xeno_sold_in_the_in_app_shop") }} />
            <button className={`link_btn ${lang == "en" && "en"}`} onClick={() => {
                dispatch(setStopBackScroll(false));
            }}>
                <Link href={"#xeno_app"} dangerouslySetInnerHTML={{ __html: t("hikaruSale.xeno_app_link_text") }} />
                <span></span>
            </button>
        </div>
    );
};
export default GamePack;
