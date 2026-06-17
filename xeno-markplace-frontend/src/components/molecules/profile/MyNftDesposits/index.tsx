import {useRouter} from "next/router";
import {useTranslation} from "next-export-i18n";
import {NFTDetail} from "@api/nftApi";
import Loading from "@components/organisms/common/Loading";
import {useAppSelector} from "@hook/index";
import {selectLanguage} from "@redux/slices/authSlice";

export interface Props {
  initValue: NFTDetail[];
  isLoading: boolean;

  onConfirm: (data: NFTDetail) => void;
}

export default function MyNFTDeposits({initValue, isLoading, onConfirm} : Props) {
  const router = useRouter()
  const {t} = useTranslation()
  const language = useAppSelector(selectLanguage)

  function handleShowConfirm(nft:NFTDetail) {
    onConfirm(nft)
  }

  return (<div className="nft-list container">
    <div className="import-items Ndeposit">
      <div className="title-wrapper">
        <img className="title-left-icon" src="/img/mypage-pc-tytle-left.png" alt="" />
          <h2 className="title">{t('nftDeposit.title')}</h2>
          <img className="title-right-icon" src="/img/mypage-pc-tytle-right.png" alt="" />
      </div>
      <div className="items-wrapper N-item-wrap">
        {isLoading && <Loading/>}
        {!isLoading &&
          initValue.map((nft, index) => {
            return <div key={index} className="item">
              <img src={nft.localImageUri2}
                   onError={(event: any) => {event.target.src = "../img/nft-list/item.png"}} />
              <div className="token-id">{t('nftDeposit.tokenId')}：{nft.nftTokenId}</div>
              <button className=" btn-ripple circle-btn" onClick={()=>handleShowConfirm(nft)}>{t('nftDeposit.deposit')}</button>
            </div>
        })}

      </div>
      <div className="contents-footer">
        <button className={`large-btn btn-ripple ${language}`}
                onClick={() => router.push("/profile/dashboard")}>
          {t('nftDeposit.mypage')}
        </button>
      </div>
    </div>
  </div>)
}


