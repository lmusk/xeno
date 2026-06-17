import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import ContactUsJa from "@components/organisms/common/ContactUs/Ja";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import ContactUsEn from "@components/organisms/common/ContactUs/En";
import ContactUsAr from "@components/organisms/common/ContactUs/Ar";

const Page = () => {
  const language = useAppSelector(selectLanguage);

  return <MarketPlaceLayout>
    <div className="container mypage-contact block">
      {language === "ja" && <ContactUsJa />}
      {language === "en" && <ContactUsEn />}
      {language === "ar" && <ContactUsAr />}
    </div>
  </MarketPlaceLayout>
}

export default Page;
