import { useTranslation } from "next-export-i18n";
import { useRouter } from "next/router";

const PayFailed = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const errors: { [key: string]: { en: string, ja: string } } = {
    "EC0091310A2": {
      en: "This credit card cannot be used for transactions.\nPlease use a card that supports 3D Secure authentication.",
      ja: "このカードでは取引をする事ができません。\n3Dセキュア認証に対応したカードをお使いください。"
    },
    "EC0091310A3": {
      en: "3D Secure 2.0 authentication has failed.\nPlease try again from the purchase page.\nIf the problem persists, contact your credit card company.",
      ja: "3Dセキュア2.0 認証に失敗しました。\nもう一度、購入画面からやり直してください。\n解決しない場合、カード会社にお問い合わせください。"
    },
    "E9993134016": {
      en: "The payment cannot be completed due to an error in the credit card number.",
      ja: "カード番号に誤りがあるために、決済を完了する事ができませんでした。"
    },
    "E9993134012": {
      en: "This credit card cannot be used for transactions.\nPlease contact your credit card company.",
      ja: "このカードでは取引をする事ができません。\nカード会社にお問合せください。"
    },
    "E9993134032": {
      en: "The payment cannot be completed due to an error in the expiration date.",
      ja: "有効期限に誤りがあるために、決済を完了する事ができませんでした。"
    },
    "N/A": {
      en: "Payment failed. Please try again.",
      ja: "お支払いが失敗しました。\nもう一度やり直してください。"
    }
  };

  return <>
    <div className="container">
      <div className="container-center-horizontal">
        <div className="modal">
          <div className="dialog">
            <div className="dialog-content">
              <div className="modal-logo">
                <img className="logo" src="/img/frame-icon/icon_xeno_logo.png" />
              </div>
              <div className="dialog-section center">
                <img className="failed-img" src="/img/process-result/ERROR.svg" />
              </div>
              <div className="dialog-section">
                <p className="text tac">{errors[(router.query?.error_code || "N/A") as string].ja}</p>
                <p className="text tac en">{errors[(router.query?.error_code || "N/A") as string].en}</p>
              </div>
              <div className="dialog-footer">
                <div className="dialog-row center">
                  <button id="modal-close" className="btn negative"
                          onClick={() => {
                            window.close();
                          }}>{t("payFailed.close")}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>;
};

export default PayFailed;

