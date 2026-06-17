import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";

const BraveFirstView = () => {
    const language = useAppSelector(selectLanguage);

    return (
        <div className="first_view">
            <img className="pc" src={`/img/bravefrontier-sale/brave_view_pc.jpg`} alt="" />
        </div>
    );
};
export default BraveFirstView;
