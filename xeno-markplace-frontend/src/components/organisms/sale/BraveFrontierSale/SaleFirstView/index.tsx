import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";

const SaleFirstView = () => {
    const language = useAppSelector(selectLanguage);

    return (
        <div className="fv">
            <img className="pc" src={`/img/bravefrontier-sale/fv/brave_view_pc.jpg`} alt="" />
            <img className="sp" src={`/img/bravefrontier-sale/fv/brave_view_sp.jpg`} alt="" />
        </div>
    );
};
export default SaleFirstView;
