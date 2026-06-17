import {memo} from "react";
import {useTranslation} from "next-export-i18n";
import {ITokenTransaction} from "@api/userTokenApi";
import TokenHistoriesInfiniteScrolling from "@components/molecules/common/TokenHistoriesInfiniteScrolling";

export interface Props {
  items: ITokenTransaction[];
  page: number;
  nextPage: () => void;
  loading?: boolean;

  pageSize: number;
}

const GridHistoryTokens = memo(({items, page, nextPage, pageSize, loading}: Props) => {
  const {t} = useTranslation();
  return (
    <div className="dialog-grid x7 active" id="dialog-grid01">
      <div className="grid-row-header">
        <div className="cell cell-h2"><h2>{t("histories.datetime")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.action")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.payment")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.status")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.transaction_hash")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.amount")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.withdraw_fee")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.coin")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.convertRate")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.amount")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.currency")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.converted_amount")}</h2></div>
      </div>
      <TokenHistoriesInfiniteScrolling
        loading={loading}
        items={items}
        nextPage={nextPage}/>
    </div>
  );
});
GridHistoryTokens.displayName = "GridHistoryTokens";
export default GridHistoryTokens;
