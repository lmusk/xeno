import {useLanguageQuery, useTranslation} from "next-export-i18n";
import {WalletType} from "@redux/slices/walletSlice";

export interface Props {
  initValue: boolean;
  onClose: () => void;

  onSubmit: (data: WalletType) => void;
}

export default function ConnectWalletInput({ initValue, onClose, onSubmit }: Props) {
  const { t } = useTranslation();
  const [query] = useLanguageQuery();

  return <div className="wallet-connect container-center-horizontal status-open">
    <div className="contact modal-content mt40">
      <div className="contact-item">
        <p className="dialog-title mt-24">{t('connectWallet.wallet_connect')}</p>
      </div>
      <div className="contact-items">
        <div className="contact-item_row" onClick={() => onSubmit("metamask")}>
          <div className="img_wrapper">
            <img className="metamask" src="/img/metamask_fox.svg" alt="" loading="lazy" />
          </div>
          <div>
            <p className="ttl">MetaMask</p>
          </div>
        </div>
        <div className="contact-item_row" onClick={() => onSubmit("walletConnect")}>
          <div className="img_wrapper">
            <img className="walletconnect" src="/img/walletconnect.svg" alt="" loading="lazy" />
          </div>
          <div>
            <p className="ttl">WalletConnect</p>
          </div>
        </div>
        {query?.lang === 'ja' &&
          <div className="main_exp">{t('connectWallet.download_guide_1')}<a href="https://metamask.io/download/">{t('connectWallet.download_guide_2')}</a>{t('connectWallet.download_guide_3')}</div>
        }
        {query?.lang !== 'ja' &&
          <div className="main_exp">{t('connectWallet.download_guide_1')}<a href="https://metamask.io/download/">{t('connectWallet.download_guide_2')}</a></div>
        }
        <div className="dialog-footer">
          <div className="dialog-row center">
            <button onClick={onClose} className="btn negative btn-ripple">{t('connectWallet.close')}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
}
