import { useRouter } from "next/router";
import { memo, useEffect } from "react";
import { useLanguageQuery } from "next-export-i18n";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectLanguage, setLanguage } from "@redux/slices/authSlice";
import { setStopBackScroll } from "@redux/slices/commonSlice";

const LocaleSwitcher = memo((props: any) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [query] = useLanguageQuery();
  const { pathname, query: sQuery, asPath } = router;

  const newQuery = query?.lang === "en" ? "ja" : "en";

  if (props.iconBtn)
    return <>
      <div className="btn btn-ripple" onClick={() => {
        dispatch(setLanguage(newQuery));
        router.push({
          pathname: pathname,
          query: {...router.query, lang: newQuery }
        }, asPath, { locale: newQuery });
      }}>
        <img src="/img/frame-icon/icon_language.png" alt="" />
      </div>
    </>;

  return <>
    <div className="large-btn  btn-ripple" onClick={() => {
      dispatch(setLanguage(newQuery));
      dispatch(setStopBackScroll(false));
      router.push({
        pathname: pathname,
        query: {...router.query, lang: newQuery }
      }, asPath, { locale: newQuery });
    }}>
      <div className="text">{query?.lang === "en" ? "Language：English" : "言語：日本語"}</div>
      <div className="select-language"></div>
    </div>
  </>;
});
LocaleSwitcher.displayName = "LocaleSwitcher";
export default LocaleSwitcher;
