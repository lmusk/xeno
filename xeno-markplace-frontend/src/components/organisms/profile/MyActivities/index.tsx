import {useAppDispatch, useAppSelector} from "@hook/index";
import {getMarketTransactions, selectUserMarketTransactions} from "@redux/slices/userMarketSlice";
import {useEffect} from "react";
import {IMarketTransaction} from "@api/userMarketApi";
import {Props} from "@components/organisms/profile/MyHistories/type";
import {useRouter} from "next/router";
import {formatDateTime, formatPointAmount, TOKENS} from "@constants/utils";
import { useTranslation } from "next-export-i18n";

const MyActivities = ({numOfTransactions}: Props) => {
  const {error, loading, data: transactionsData} = useAppSelector(selectUserMarketTransactions)
  const dispatch = useAppDispatch();
  const router = useRouter()
  const {t} = useTranslation();

  const divisionText = (division: string) => {
    switch (division) {
      case "LIST":
        return t("activities.list")
      case "PRICE_CHANGE":
        return t("activities.price_change")
      case "REVOKE":
        return t("activities.revoke")
      case "BUY":
        return t("activities.buy")
      case "SELL":
        return t("activities.sell")
      default:
        return ""
    }
  }

  useEffect(() => {
    dispatch(getMarketTransactions({page: 1, pageSize: numOfTransactions}));
  }, []);

  const renderActivities = () => (
    !loading && !error && transactionsData && transactionsData.data.length > 0 && transactionsData.data
      .map(({createdAt, status, division, price, tokenId}: IMarketTransaction, index: number) => (
        <div key={index} className="market-history__cnt--list">
          <div className="market-history__cnt--list--box-first">
            <p className="market-history__cnt--list--box--text">{formatDateTime(createdAt, true)}</p>
          </div>
          <div className="market-history__cnt--list--box">
            <p className='market-history__cnt--list--box--text static-size green-text'>{t("activities.success")}</p>
          </div>
          <div className="market-history__cnt--list--box">
            <p
              className='market-history__cnt--list--box--text static-size'>{divisionText(division)}</p>
          </div>
          <div className="market-history__cnt--list--box">
            <p className="market-history__cnt--list--box--text">{formatPointAmount(price)}</p>
          </div>
          <div className="market-history__cnt--list--box-last" style={{minWidth: '80px'}}>
            <p className="market-history__cnt--list--box--text">{TOKENS[tokenId] ? t("activities." + tokenId) : ''}</p>
          </div>
        </div>
      ))
  )

  return <>
    <div className="market-history">
      <div className="market-history__title-cnt">
        <div className="market-history__title-cnt--title-box">
          <div className="market-history__title-cnt--title-box--icon">
            <img className="market-history__title-cnt--title-box--icon--img" src="/img/mypage-pc-tytle-left.png" alt=""/>
          </div>
          <h2 className="market-history__title-cnt--title-box--title-text">{t("myActivities.title")}</h2>
          <div className="market-history__title-cnt--title-box--icon">
            <img className="market-history__title-cnt--title-box--icon--img" src="/img/mypage-pc-tytle-right.png" alt=""/>
          </div>
        </div>
        <div className="market-history__title-cnt--button" >
          <div className="market-history__title-cnt--button--box  btn-ripple circle-btn" onClick={() => router.push('/profile/activities')}>
            <p className="market-history__title-cnt--button--box--text">{t("myActivities.viewAll")}</p>
          </div>
        </div>
      </div>

      <div className="market-history__cnt">{renderActivities()}</div>

      <div className="button-cnt-sp market-history-sp-btn">
        <div className="button-cnt-sp--button btn-ripple circle-btn" onClick={() => router.push('/profile/activities')}>
          <p className="button-cnt-sp--button--text">{t("myActivities.viewAll")}</p>
        </div>
      </div>
    </div>
  </>
}

export default MyActivities
