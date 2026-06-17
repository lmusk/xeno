import {memo} from "react";
import {useTranslation} from "next-export-i18n";
import {IMarketTransaction} from "@api/userMarketApi";
import ActivityHistoriesInfiniteScrolling from "@components/molecules/common/ActivityHistoriesInfiniteScrolling";

export interface Props {
  items: IMarketTransaction[];
  page: number;
  nextPage: () => void;
  loading?: boolean;

  pageSize: number;
}

const GridHistoryActivities = memo(({items, page, nextPage, pageSize, loading}: Props) => {
  const {t} = useTranslation();
  return (
    <div className="dialog-grid x5 history-a history-a-over-flow">
      <div className="grid-row-header">
        <div className="cell cell-h2 history-a-cell-head"><h2>{t("activities.datetime")}</h2></div>
        <div className="cell cell-h2 id_cell"><h2>{t("activities.serialId")}</h2></div>
        <div className="cell cell-h2"><h2>{t("activities.nftType")}</h2></div>
        <div className="cell cell-h2"><h2>{t("activities.division")}</h2></div>
        <div className="cell cell-h2"><h2>{t("activities.price")}</h2></div>
      </div>
      <ActivityHistoriesInfiniteScrolling
        loading={loading}
        items={items}
        nextPage={nextPage}/>
    </div>
  );
});
GridHistoryActivities.displayName = "GridHistoryActivities";
export default GridHistoryActivities;
