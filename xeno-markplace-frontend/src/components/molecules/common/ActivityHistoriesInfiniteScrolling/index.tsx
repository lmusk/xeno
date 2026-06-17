import {useEffect} from "react";
import {useInView} from "react-intersection-observer";
import {formatDateWithSeparator, formatPointAmount, formatTime} from "@constants/utils";
import {useTranslation} from "next-export-i18n";
import {IMarketTransaction} from "@api/userMarketApi";
import {getNFTType} from "@constants/NFTType";

export interface Props {
  items: IMarketTransaction[];
  nextPage: () => void;
  loading?: boolean;
}

const ActivityHistoriesInfiniteScrolling = ({items, nextPage, loading}: Props) => {
    const options = {};
    const [ref, inView] = useInView(options);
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
      if (inView) {
        nextPage();
      }
    }, [inView]);

    return (
      <>
        {items &&
          items.map(({
                       createdAt,
                       division,
                       price,
                       serialId,
                       nftTypeId,
                     }, index) => {
            const lastElement = index === items.length - 1;
            return (
              <div
                key={index}
                className="grid-row"
              >
                <div className="cell history-a-cell-head">
                  <div className="data-time" ref={lastElement ? ref : null}>
                    <p>{formatDateWithSeparator(createdAt, '/')}</p>
                    <p>{formatTime(createdAt)}</p>
                  </div>
                </div>
                <div className="cell id_cell"><p>{serialId}</p></div>
                <div className="cell"><p>{getNFTType(nftTypeId).code}</p></div>
                <div className="cell"><p>{divisionText(division)}</p></div>
                <div className="cell"><p>{formatPointAmount(price)}</p></div>
              </div>
            )
          })}
      </>
    );
  }
;

export default ActivityHistoriesInfiniteScrolling;
