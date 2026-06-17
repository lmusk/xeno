import {useEffect} from "react";
import {useInView} from "react-intersection-observer";
import {
  formatDateTime,
  formatPointAmount, formatRate,
  linkNetwork,
  shortTxHash,
  TOKENS,
  upperCaseFirstLetter
} from "@constants/utils";
import {useTranslation} from "next-export-i18n";
import {ITokenTransaction} from "@api/userTokenApi";
import styles from './styles.module.scss';

export interface Props {
  items: ITokenTransaction[];
  nextPage: () => void;
  loading?: boolean;
}

const TokenHistoriesInfiniteScrolling = ({items, nextPage, loading}: Props) => {
  const options = {};
  const [ref, inView] = useInView(options);
  const {t} = useTranslation();

  const divisionText = (division: string): string => {
    switch (division) {
      case "Purchase":
        return t("histories.purchase");
      case "Withdraw":
        return t("histories.withdraw");
      case "Used":
        return t("histories.used");
      case "Earn":
        return t("histories.earn");
      case "Game_charge":
        return t("histories.Game_charge");
      default:
        return division;
    }
  };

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

  const renderTransactionHash = (txHash: string, chainId: number) => {
    if (!txHash) return ''

    return (
      <a href={linkNetwork(chainId, txHash)}
         target="_blank"
         className={styles.link}
         rel="noreferrer">
        {shortTxHash(txHash)}
      </a>
    )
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
                     id,
                     createdAt,
                     division,
                     status,
                     tokenId,
                     amount,
                     withdrawFee,
                     txHash,
                     chainId,
                     jpyAmount,
                     paymentMethod,
                     convertRate,
                     tokenAmount,
                     tokenSymbol
                   }, index) => {
          const lastElement = index === items.length - 1;

          function convertToTokenSymbol(tokenId: number) {
            switch (tokenId) {
              case 1: return "GXE";
              case 2: return "UXE";
              default: return "";
            }
          }

          return (
            <div
              key={index}
              className={lastElement ? "grid-row last-child" : "grid-row"}
            >
              <div className="cell cell-border"
                   ref={lastElement ? ref : null}><p>{formatDateTime(createdAt)}</p></div>
              <div className="cell cell-border"><p>{divisionText(upperCaseFirstLetter(division))}</p></div>
              <div className="cell cell-border"><p>{paymentMethod}</p></div>
              <div className="cell cell-border"><p>{status ? statusText(status) : ''}</p></div>
              <div className="cell cell-border"><p>{renderTransactionHash(txHash, chainId)}</p></div>
              <div className="cell cell-border"><p>{formatPointAmount(amount)}</p></div>
              <div className="cell cell-border"><p>{withdrawFee ? formatPointAmount(withdrawFee) : ''}</p></div>
              <div className="cell cell-border"><p>{t("histories." + tokenId)}</p></div>
              <div className="cell cell-border">
                <p>
                  {division === 'WITHDRAW' && (tokenId == 1 || tokenId == 2) ? formatRate(convertRate) : ''}
                  {division === 'PURCHASE' && paymentMethod === 'CRYPTO' && (tokenId == 1 || tokenId == 2) ? formatRate(convertRate) : ''}
                </p></div>
              <div className="cell cell-border">
                <p>
                  {division === 'WITHDRAW' ? tokenAmount : ''}
                  {division === 'PURCHASE' && paymentMethod === 'CRYPTO' ? tokenAmount : ''}
                </p></div>
              <div className="cell cell-border"><p>
                {division === 'WITHDRAW' && (tokenId == 1 || tokenId == 2) ? convertToTokenSymbol(tokenId) : ''}
                {division === 'PURCHASE' && paymentMethod === 'CRYPTO' && (tokenId == 1 || tokenId == 2) ? convertToTokenSymbol(tokenId) : ''}
              </p></div>
              <div className="cell cell-border"><p>{jpyAmount ? formatPointAmount(jpyAmount) : ''}</p></div>
            </div>
          )
        })}
    </>
  );
};

export default TokenHistoriesInfiniteScrolling;
