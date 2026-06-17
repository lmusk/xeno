import GamesContactUsJa from "@components/organisms/common/GamesContactUs/Ja";
import GamesContactUsEn from "@components/organisms/common/GamesContactUs/En";
import GamesContactUsAr from "@components/organisms/common/GamesContactUs/Ar";

import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";

const Page = () => {
  const language = useAppSelector(selectLanguage);
  const queryParameters = new URLSearchParams(window.location.search);
  const langParam = queryParameters.get("lang")
  let contactEl = <GamesContactUsJa />
  if(langParam === "en") {
    contactEl = <GamesContactUsEn />
  }

  if(langParam === "ar") {
    contactEl = <GamesContactUsAr />
  }

  return (
    <div>
      <div className="container mypage-contact block">{contactEl}</div>
    </div>
  );
}

export default Page;
