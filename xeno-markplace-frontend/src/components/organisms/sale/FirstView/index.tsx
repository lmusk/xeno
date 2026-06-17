import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";

const SaleFirstView = () => {
    const language = useAppSelector(selectLanguage);

    return (
        <div className="fv">
            <img className="pc" src={`/img/final-sale/feature/mv${language == "ja" ? "" : "_en"}.jpg`} alt="" />
            <img className="sp" src={`/img/final-sale/feature/mv_sp${language == "ja" ? "" : "_en"}.jpg`} alt="" />
        </div>
    );
};
export default SaleFirstView;
