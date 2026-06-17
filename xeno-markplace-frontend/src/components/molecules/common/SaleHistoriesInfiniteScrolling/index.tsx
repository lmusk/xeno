import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { NftSaleHistoryItem } from "@api/userNftApi";
import {formatDateTime, formatPointAmount, shortTxHash} from "@constants/utils";
import { useTranslation } from "next-export-i18n";
import {linkNetwork} from "@constants/utils";
import styles from './styles.module.scss';

export interface Props {
  items: NftSaleHistoryItem[];
  nextPage: () => void;
  loading?: boolean;
}

const SaleHistoriesInfiniteScrolling = ({ items, nextPage, loading }: Props) => {
  const options = {};
  const [ref, inView] = useInView(options);
  const { t } = useTranslation();

  const statusText = (status: string): string => {
    switch (status) {
      case "SUCCESS":
        return t("histories.success");
      case "PROCESSING":
        return t("histories.processing");
      case "FAILED":
        return t("histories.failed");
      default:
        return status;
    }
  };

  useEffect(() => {
    if (inView) {
      nextPage();
    }
  }, [inView]);

  return (
    <>
      {items &&
        items.map(({ id, purchaseTime, paymentMethod, status, saleName, amount, tokenCode, txHash, networkChainId }, index) => {
          const lastElement = index === items.length - 1;
          return (
            <div
              key={index}
              className={lastElement ? "grid-row last-child" : "grid-row"}
            >
              <div className="cell cell-border"
                   ref={lastElement ? ref : null}><p>{formatDateTime(purchaseTime)}</p></div>
              <div className="cell cell-border"><p>{saleName}</p></div>
              <div className="cell cell-border"><p>{paymentMethod}</p></div>
              <div className="cell cell-border"><p>{statusText(status)}</p></div>
              <div className="cell cell-border"><p>{paymentMethod === "CRYPTO" ? <a href={linkNetwork(networkChainId, txHash)}  target="_blank" className={styles.link} rel = "noreferrer">{shortTxHash(txHash)}</a> : ""}</p></div>
              <div className="cell cell-border"><p>{formatPointAmount(amount)}</p></div>
              <div className="cell cell-border"><p>{tokenCode ?? "Token (N/A)"}</p></div>
            </div>
          )
        })}
    </>
  );
};

export default SaleHistoriesInfiniteScrolling;
