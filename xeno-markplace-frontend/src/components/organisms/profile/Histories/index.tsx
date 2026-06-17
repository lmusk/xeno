import {useState} from "react";
import {useTranslation} from "next-export-i18n";
import TokenHistories from "@components/organisms/profile/TokenHistories";
import {useRouter} from "next/router";
import classNames from "classnames";
import NFTHistories from "@components/organisms/profile/NFTHistories";

const Histories = () => {
  const {t} = useTranslation();
  const [tab, setTab] = useState('TOKEN')
  const router = useRouter();

  const selectToken = () => {
    setTab("TOKEN");
  };

  const selectNFT = () => {
    setTab("NFT");
  };

  return <>
    <div className="ly_history">
      <div className="bl_history_header">
        <p>{t("histories.title")}</p>
      </div>
      <div className="ly_history_inner">
        <div className="dialog-tab-area">
          <div className={classNames("dialog-tab", tab === "TOKEN" && "active")} onClick={selectToken}>
            <p className="">{t("histories.point")}</p>
          </div>
          <div className={classNames("dialog-tab", tab === "NFT" && "active")} onClick={selectNFT}>
            <p className="">{t("histories.nft_sale")}</p>
          </div>
        </div>
        <div className="scroll_y_wrap">
          <div className="bl_history_dialog">
            {tab === 'TOKEN' && <TokenHistories/>}
            {tab === 'NFT' && <NFTHistories/>}
          </div>
        </div>
      </div>
      <div className="contents-footer">
        <button className="large-btn btn-ripple"
                onClick={() => router.push("/profile/dashboard")}>{t("userMe.mypage")}</button>
      </div>
    </div>
  </>;
};

export default Histories;
