export interface Props {
}

export default function ErrorNoticeJa({}: Props) {
  return <>
    <div className="dialog-header">
      <div className="dialog-title">不具合及び修正対応につきまして</div>
    </div>
    <div className="dialog-section notice-text">
      <p><br/>[2023/04/19 07:00 更新：不具合対応状況]<br/></p>
      <p><br/>【対応中の不具合・修正項目】<br/></p>
      <br/>[2023/04/14 18:00]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text">
          XENO一覧でのフィルター機能で、チャージでの検索が正常に動作していない。
        </div>
      </div>

      <p><br/>【対応済の不具合・修正項目】<br/></p>
      <br/>[2023/04/19 07:00]
        <div>
          <div className="text">
            ・ XENO,WEAPON,CHARM,NFT-ART一覧で、前の画面に戻ると、ログイン画面が表示されてしまう
          </div>
          <div className="text">
            ・ XENO,WEAPON,CHARM,NFT-ART一覧で、フィルター機能・ソート機能を使用し、各NFT詳細ページに遷移後、前の画面に戻ると、フィルター・ソートが解除されてしまう
          </div>
          <div className="text">
            ・ クレジットカード情報入力画面に、3Dセキュア認証非対応カードは使用できない旨を追記
          </div>
        </div>
        <br/>[2023/04/15 01:00]
      <div>
        <div className="text">
          ・ XENO一覧でのフィルター機能で、レベルでの検索および、コラボレーション・クラスの組み合わせ検索ができない
        </div>
        <div className="text">
          ・ XENO一覧でのフィルター機能で、クリアボタンを押してもレベル・チャージがクリアされない
        </div>
        <div className="text">
          ・ WEAPON一覧でのフィルター機能で、クラス、レアリティ、効果の組み合わせ検索ができない
        </div>
        <div className="text">
          ・ CHARM一覧でのフィルター機能で、セット効果検索ができない
        </div>
      </div>
      <br/>[2023/04/14 16:30]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text">
          WEAPONの詳細ページで効果説明が表示されない問題がありましたので修正させていただきました。
        </div>
      </div>
      <br/>[2023/04/14 03:30]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text">
          ログイン時のメール認証受付時間を60秒から120秒へ変更いたしました。
        </div>
      </div>
      <br/>[2023/04/14 00:30]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text">
          NFTに表示されているIDに誤りがございましたので修正させていただきました。
          <br/>現時点でIDの誤りによるデータ不整合などの問題は発生しておりません。
        </div>
      </div>
      <br/>[2023/04/14 00:00]
      <div className="text-wapper">
        <div className="dot">・</div>
        <div className="text">
          HIKARU XENOのレアリティ及びEARN補正の表示がHIKARU GENESISのものとして表示されてしまっている不具合
          <br/>誤）G1 GENESIS | EARN×5.0
          <br/>正）XENO | EARN補正無し
          <br/>※現時点で対象NFTの取引はありません。
        </div>
      </div>
      <div className="text">
        対応中の不具合・修正項目につきましては現在修正対応を行っております。
        <br/>お客様にはご迷惑をおかけして申し訳ございません。
        <br/>今後ともPROJECT XENOをよろしくお願いします。
      </div>
    </div>
  </>;
}
