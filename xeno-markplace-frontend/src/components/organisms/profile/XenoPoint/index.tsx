import { useEffect, useState } from "react";
import XenoBuy from "@components/organisms/modal/XenoBuy";
import { useTranslation } from "next-export-i18n";
import {useAppDispatch, useAppSelector} from "@hook/index";
import {getTokens, selectTokens} from "@redux/slices/tokenSlice";
import {formatPointAmount} from "@constants/utils";
import {useRouter} from "next/router"; 

const XenoPoint = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [modalIsOpenTokenPurchase, setIsOpenTokenPurchase] = useState(false);
  const { t } = useTranslation()
  const {data: tokens} = useAppSelector(selectTokens);
  const point = tokens?.find(item => item.id === 4)?.totalAmount || 0;
  const [canMakeRequest, setCanMakeRequest] = useState(true);

  useEffect(() => {
    if (!canMakeRequest) {
      // Set a timeout to re-enable requests after 5 minutes
      const timeout = setTimeout(() => {
        setCanMakeRequest(true);
      }, 5 * 60 * 1000); // 5 minutes in milliseconds

      // Clean up the timeout when the component unmounts
      return () => clearTimeout(timeout);
    }
  }, [canMakeRequest]);

  const handleClick = () => {
    if (canMakeRequest) {
      // Disable further requests temporarily
      setCanMakeRequest(false);
      dispatch(getTokens());
    }
  };

  return <div className="xenop">
    <div className="xenop__title-cnt">
      <div className="xenop__title-cnt--title-box">
        <div className="xenop__title-cnt--title-box--icon">
          <img className="xenop__title-cnt--title-box--icon--img"
               src="/img/mypage-pc-tytle-left.png" alt=""/>
        </div>
        <h2 className="xenop__title-cnt--title-box--title-text">{t("xenoPoint.title")}</h2>
        <div className="xenop__title-cnt--title-box--icon">
          <img className="xenop__title-cnt--title-box--icon--img"
               src="/img/mypage-pc-tytle-right.png" alt=""/>
        </div>
      </div>
      <div className="xenop__title-cnt--icon">
        <div className={`status_reload btn-ripple ${!canMakeRequest && 'no-drop'}`} onClick={handleClick}>
          <img src="/img/mypage/arrows-rotate.svg" alt=""/>
        </div>
        <div className="xenop__title-cnt--icon--img-box hoverdown_popup">
          <img className="xenop__title-cnt--icon--img-box--img" src="/img/support/icon_question.svg" alt=""/>
          <p className="support-popup">
            {t("xenoPoint.info_pop")}
          </p>
        </div>
      </div>
    </div>
    <div className="xenop__cnt">
      <div className="xenop__cnt--xp-coin">
        <div className="xenop__cnt--xp-coin--icon">
          <div className="xenop__cnt--xp-coin--icon--box">
            <img className="xenop__cnt--xp-coin--icon--box--img" src="/img/frame-icon/icon_marketmoney.png" alt=""/>
          </div>
          <p>{t("xenoPoint.Market_Money")}</p>
        </div>
        <p>|</p>
        <div className="xenop__cnt--xp-coin--count">
          <p className="xenop__cnt--xp-coin--count--text">{formatPointAmount(point)}</p>
        </div>
      </div>
      <div className="xenop__cnt--buy">
        <div className="xenop__cnt--buy--button" onClick={() => setIsOpenTokenPurchase(true)}>
          <img className="xenop__cnt--buy--button--img" src="/img/btn-buy.png" alt=""/>
          <p className="xenop__cnt--buy--button--text">{t("xenoPoint.buy")}</p>
          <XenoBuy initValue={modalIsOpenTokenPurchase} onClose={() => setIsOpenTokenPurchase(false)} />
        </div>
      </div>
    </div>
  </div>
}

export default XenoPoint
