
export interface Props {
}

export default function AlphaNoticeJa({}: Props) {
  return <>
    <div className="dialog-header">
      <div className="dialog-title">α版に関する注意事項</div>
    </div>
    <div className="dialog-section notice-text">
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text">システム状況によりサービス稼働が不安定になる、または各種取引の遅延が発生する場合があります。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text">NFT売買及び入出金に関する手数料等は今後変更される場合があります。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> 各種コインの購入手続きや、購入後の残高反映には時間がかかる場合があります。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> 各商品のパラメータやスキル、チャージゲージなどの情報が変更になる場合があります。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> 仮想通貨で各コインを購入する際、仮想通貨着金時のレートによって獲得コイン数が変動することがあります。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> ゲームローンチまでの間にデザインや仕様が変更になる場合があります。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> 返金/返品等は受け付けておりません。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> 出品者、購入者間で発生したトラブルには、運営は関与することができませんのでご了承ください。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> 本サービスは、利用規約/免責事項/プライバシーポリシーが適用されております。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> 予告無くメンテナンスを実施する場合があります。</div>
      </div>
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text"> NFTの出品には、最低出品額が設定されています。</div>
      </div>
    </div>
  </>;
}
