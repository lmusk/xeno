import { useAppDispatch, useAppSelector } from "@hook/index";
import { memo, useEffect } from "react";
import { clearUserInfo, getUserInfo } from "@redux/slices/userMeSlice";
import { selectAuthToken, selectAuthUser, selectLanguage, setLanguage } from "@redux/slices/authSlice";
import { useRouter } from "next/router";
import { useSelectedLanguage } from "next-export-i18n";
import {
  getExchangeRateUSDJPY,
  getMySettings
} from "@redux/slices/initialSlice";
import useInterval from "@hook/useInterval";
import { getTokens, selectTokens } from "@redux/slices/tokenSlice";
import { closeAppModal, selectAppModal } from "@redux/slices/modalSlice";

export interface Props {
  checkLogin?: boolean;
}

const InitialLoad =
  memo(({ checkLogin }: Props) => {
    const isConnected = !!useAppSelector(selectAuthToken);
    const router = useRouter();
    const authUser = useAppSelector(selectAuthUser);
    const dispatch = useAppDispatch();
    const { lang, setLang } = useSelectedLanguage();
    const language = useAppSelector(selectLanguage);
    const appModal = useAppSelector(selectAppModal);
    const tokens = useAppSelector(selectTokens);
    const { pathname, query: sQuery, asPath } = router;

    useEffect(() => {
      if (router.isReady) {
        if (language) {
          router.push({
            pathname: pathname,
            query: { ...router.query, lang: language }
          }, asPath, { locale: language });
        } else {
          dispatch(setLanguage(lang));
        }
      }
    }, [router.isReady]);

    useEffect(() => {
      if (checkLogin) {
        if (!authUser.loading && !isConnected && router.pathname !== "/login") {
          router.push({
            pathname: "/login"
          });
        }
      }
      if (isConnected && ["/login", "/entry", "/signup"].includes(router.pathname)) {
        const { redirect = "/profile/dashboard" } = router.query;
        router.replace({
          pathname: redirect as string
        });
      } else if (isConnected && appModal?.requestOpen === "BuyAction" && appModal?.show) {
        dispatch(closeAppModal());
      }

      if (!authUser.loading) {
        if (isConnected) {
          dispatch(getTokens());
          dispatch(getUserInfo());
          dispatch(getMySettings());
          dispatch(getExchangeRateUSDJPY());
        } else {
          dispatch(clearUserInfo());
        }
      }
    }, [isConnected]);

    useEffect(() => {
      if (!authUser.loading) {
        if (isConnected) {
          if (!tokens.loading) {
            dispatch(getTokens());
          }
        }
      }
    }, [authUser.loading]);
    return <></>;
  });
InitialLoad.displayName = "InitialLoad";

export default InitialLoad;
