import {FormProvider, useForm} from "react-hook-form";
import Select from "@components/molecules/common/FormSelect";
import {useTranslation} from "next-export-i18n";
import {networks} from "@constants/network";
import {supportNetworks} from "@constants/utils";

export interface Props {
  initValue: boolean;
  onClose: () => void;

  onSubmit: (data: any) => void;
}

export default function NetworkInput({ initValue, onClose, onSubmit }: Props) {
  const { t } = useTranslation();

  const networks = supportNetworks();

  return <div className="wallet-connect container-center-horizontal">
      <div className="contact modal-content">
      <div className="contact-item">
        <p className="dialog-title">決済方法</p>
      </div>
      <div className="contact-items">
        {networks && networks.map((network: any, index) => {return (
            <div className="contact-item_row p16" key={index} onClick={()=>onSubmit(network)}>
              <p className="ttl"> {network.chainName}</p>
            </div>
          )})}
        <div className="dialog-footer">
          <div className="dialog-row center">
            <button id="modal-close" className="btn negative btn-ripple" onClick={onClose}>閉じる</button>
          </div>
        </div>
      </div>
    </div>
  </div>
}
