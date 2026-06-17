import {useEffect} from "react";
import {useInView} from "react-intersection-observer";
import {UserNFTTransactionItem} from "@api/userNftApi";
import {
  formatDateTime,
  formatPointAmount,
  linkNetwork,
  shortSaleName,
  shortTxHash,
  upperCaseFirstLetter
} from "@constants/utils";
import {useTranslation} from "next-export-i18n";
import styles from './styles.module.scss';

export interface Props {
  items: UserNFTTransactionItem[];
  nextPage: () => void;
  loading?: boolean;
}

const NFTHistoriesInfiniteScrolling = ({items, nextPage, loading}: Props) => {
  const options = {};
  const [ref, inView] = useInView(options);
  const {t} = useTranslation();

  const statusText = (status: string): string => {
    switch (status) {
      case "SUCCESS":
        return t("histories.success");
      case "PROCESSING":
        return t("histories.processing");
      case "CONFIRMING":
        return t("histories.confirming");
      case "FAILED":
        return t("histories.failed");
      default:
        return status;
    }
  };

  const typeText = (type: string): string => {
    switch (type) {
      case "Deposit":
        return t("histories.nft_import")
      case "Withdraw":
        return t("histories.nft_export")
      case "Buy":
        return t("histories.type_buy")
      case "Sell":
        return t("histories.type_sell")
      default:
        return type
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
        items.map(({createdAt, type, route, status, amount, token, txHash, chainId, nftTokenId, saleId}, index) => {
          const lastElement = index === items.length - 1;
          return (
            <div
              key={index}
              className={lastElement ? "grid-row last-child" : "grid-row"}
            >
              <div className="cell cell-border"
                   ref={lastElement ? ref : null}><p>{formatDateTime(createdAt)}</p></div>
              <div className="cell cell-border"><p>{typeText(saleId ? shortSaleName(type) : upperCaseFirstLetter(type))}</p></div>
              <div className="cell cell-border"><p>{route ?? ''}</p></div>
              <div className="cell cell-border"><p>{statusText(status)}</p></div>
              <div className="cell cell-border"><p>{txHash ?
                <a href={linkNetwork(chainId!!, txHash)} target="_blank" className={styles.link}
                   rel="noreferrer">{shortTxHash(txHash)}</a> : ""}</p></div>
              <div className="cell cell-border"><p>{amount ? formatPointAmount(amount) : ''}</p></div>
              <div className="cell cell-border"><p>{token ?? ''}</p></div>
              <div className="cell cell-border"><p>{nftTokenId ?? ''}</p></div>
            </div>
          )
        })}
    </>
  );
};

export default NFTHistoriesInfiniteScrolling;
