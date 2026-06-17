import {useTranslation} from "next-export-i18n";
import {Network, networks} from "@constants/network";
import {networkUnitOf, supportNetworks} from "@constants/utils";
import {
  isMobile
} from "react-device-detect"; 
import { useAppSelector } from "@hook/index";
import { selectCurrentUser } from "@redux/slices/userMeSlice";

export type PaymentMethod = 'CREDIT' | 'CRYPTO'

export interface IPaymentMethod {
  method: PaymentMethod
  network?: Network
}
export interface Props {
  initValue: boolean;
  onClose: () => void;
  isTokenBuy: boolean;
  onSubmit: (data: IPaymentMethod) => void;
}
interface Window {
  ethereum: any
}
declare var window: Window

export default function PaymentMethodInput({ initValue, isTokenBuy, onClose, onSubmit }: Props) {
  const { t } = useTranslation();

  const networks = supportNetworks();
  const currentUser = useAppSelector(selectCurrentUser);
  const isMetaMask = typeof window.ethereum !== 'undefined';

  // TODO:　 DBのホワイトリストから算出したデータを入れる
  const hasCardUseLicense = currentUser.data?.creditValidFlag

  return <div className="wallet-connect"><div className=" contact modal-content pay-method mt40">
      <div className="contact-item">
        <p className="dialog-title">{t("paymentMethodInput.title")}</p>
      </div>

      <div className="contact-items">
        {/* モバイル＋ウォレット接続（メタマスクブラウザを想定）の場合クレカを出さない */}
        {/* コインでは常にクレカを有効にしMMは許可したユーザーのみ表示する */}
        {(isTokenBuy || hasCardUseLicense) && (!(isMobile && isMetaMask)) && <div className="contact-item_row p16 btn btn-ripple" onClick={()=>onSubmit({
          method: 'CREDIT'
        })}>
          <p className="ttl">{t("paymentMethodInput.creditCard")}</p>
        </div>}
        {networks && networks.map((network: any, index) => {return (
            <div key={index} className="contact-item_row p16 col btn btn-ripple" onClick={()=>onSubmit({
              method: 'CRYPTO',
              network: network
            })}>
              <p className="ttl">{t("paymentMethodInput."+(isTokenBuy ? "":"crypto")+(networkUnitOf(network.networkId))) }</p>
            </div>
          )})}


        <div className="dialog-footer">
          <div className="dialog-row center">
            <button id="modal-close" className="btn negative btn-ripple" onClick={onClose}>{t("paymentMethodInput.close")}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
}
