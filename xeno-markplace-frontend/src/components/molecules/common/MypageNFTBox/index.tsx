import {NFTDetail} from "@api/nftApi";
import {useSelectedLanguage, useTranslation} from "next-export-i18n";
import {useState} from "react";
export interface Props {
  nft: NFTDetail;
  rate: number;
  loading?: boolean;
  onReload: () => void
}

export default function MypageNFTBox({ nft, rate, onReload }: Props) {
  const {t} = useTranslation();
  const {lang} = useSelectedLanguage()
  const [modalShowSell, setModalShowSell] = useState(false);
  const [modalShowCancel, setModalShowCancel] = useState(false);
  const [modalShowChange, setModalShowChange] = useState(false);

  return <>
    <div className="nft_detail_page_wrap marketplace-nftart">
      <div id="marketplace-nftart" >
        <input type="hidden" id="anPageName" name="page" value="market-place-xenoxiang-xi-pc" />

        <div className="marketplace-nftart-content-item fls">
          <div className="marketplace-nftart-content-item__img-box">
            <img className="marketplace-nftart-content-item__img-box--img top0" src={nft.localImageUri1}
                 alt="GENESIS-Ver2" />
          </div>

        </div>

        <div className="marketplace-nftart-content fls">
          <div className="marketplace-nftart-content__status">
            <div className="marketplace-nftart-content__status--img-box">
              <img className="marketplace-nftart-content__status--img-box--img" src={nft.localImageUri2}
                   alt=""/>
            </div>
            <div className="marketplace-nftart-content__status--text-box">
              <p className="marketplace-nftart-content__status--text-box--title">ステータス</p>

              <div className="marketplace-nftart-content__status--text-box--max-cnt">
                <p className="marketplace-nftart-content__status--text-box--max-cnt--first">名称</p>
                <p className="marketplace-nftart-content__status--text-box--max-cnt--second">NFT-BOX</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>;
}
