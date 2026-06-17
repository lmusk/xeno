import { ITokenBuyForm } from "@components/molecules/profile/form/TokenBuyInput";

export interface Props {
  initValue: ITokenBuyForm;
  onClose: () => void;

  onSubmit: (data: ITokenBuyForm) => void;
}

export default function TokenBuyConfirm({ initValue, onClose, onSubmit }: Props) {
  const onSubmitForm = (): void => {
    onSubmit(initValue);
  };

  return <div className="point-buy-confirm">
    <div className="dialog PBUY-dialog scroll">
      <div className="dialog-header">
        <h1>購入確認</h1>
      </div>
      <div className="dialog-content">
        <div className="dialog-section center">
          <div className="dialog-col center PBUYpoint-text-cnt">
            <p className="center PBUYpointtext">{initValue.amount} GXE/UXE</p>
            <p className="center PBUYpointsubtext">本当によろしいですか？</p>
          </div>
          <div className="dialog-col PBUY-col">
            <div className="dialog-row PBUY-row">
              <p className="PBUY-row-text-first">日本円換算</p>
              <p>:</p>
              <p className="PBUY-row-text">999,999</p>
            </div>
            <div className="dialog-row PBUY-row">
              <p className="PBUY-row-text-first">決算手段</p>
              <p>:</p>
              <p className="PBUY-row-text">クレジット</p>
            </div>
          </div>
          <div className="dialog-col center PBUY-red-text">
            <p className="center PBUYpointsubtext PBUY-red">この操作は取り消すことが出来ません。</p>
            <p className="center PBUYpointsubtext PBUY-red">返金は受け付けておりません。</p>
          </div>
          <div className="dialog-footer PBUY-dialog-footer">
            <div className="dialog-row center PBUY-footer">
              <button className="btn negative PBUY-btn-negative"  onClick={onClose}>キャンセル</button>
              <button className="btn PBUY-btn-blue" onClick={onSubmitForm}>確定</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>;
}
