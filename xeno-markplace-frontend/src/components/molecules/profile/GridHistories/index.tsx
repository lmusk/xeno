import { memo } from "react";
import { useTranslation } from "next-export-i18n";
import {UserNFTTransactionItem} from "@api/userNftApi";
import NFTHistoriesInfiniteScrolling from "@components/molecules/common/NFTHistoriesInfiniteScrolling";

export interface Props {
  items: UserNFTTransactionItem[];
  page: number;
  nextPage: () => void;
  loading?: boolean;

  pageSize: number;
}

const GridHistories = memo(({ items, page, nextPage, pageSize, loading }: Props) => {
  const { t } = useTranslation();
  return (
    <div className="dialog-grid x88 active" id="dialog-grid03">
      <div className="grid-row-header">
        <div className="cell cell-h2"><h2>{t("histories.datetime")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.type")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.route")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.status")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.transaction_hash")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.amount")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.token")}</h2></div>
        <div className="cell cell-h2"><h2>{t("histories.nft_token_id")}</h2></div>
      </div>
      <NFTHistoriesInfiniteScrolling
        loading={loading}
        items={items}
        nextPage={nextPage}/>
    </div>
  );
});
GridHistories.displayName = "GridHistories";
export default GridHistories;
