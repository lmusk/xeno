// @ts-nocheck
import { useTranslation } from "next-export-i18n";
import { useEffect } from "react";
import { useRouter } from 'next/router';
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
// import { useAppDispatch } from "@hook/index";
import AlphaNotice from "@components/organisms/market/AlphaNotice";
import {selectCurrentUser, getCardList, selectPaymentCard} from "@redux/slices/userMeSlice";
import {useAppDispatch, useAppSelector} from "@hook/index";

const ContactUsJa = () => {
  const { t } = useTranslation();
  const router = useRouter()
  const { query } = router;
  const dispatch = useAppDispatch();

  const {data: user} = useAppSelector(selectCurrentUser);

  useEffect(() => {
    // タブに対してクリックイベントを適用
    const tabs = document.getElementsByClassName("js-tab");
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", tabSwitch, false);
    }

    // タブをクリックすると実行する関数
    function tabSwitch() {
      // タブのclassの値を変更
      document.getElementsByClassName("is-active")[0].classList.remove("is-active");
      // @ts-ignore
      this.classList.add("is-active");
      // コンテンツのclassの値を変更
      document.getElementsByClassName("is-show")[0].classList.remove("is-show");
      const arrayTabs = Array.prototype.slice.call(tabs);
      // @ts-ignore
      const index = arrayTabs.indexOf(this);
      document.getElementsByClassName("panel")[index].classList.add("is-show");
    };
    let activeIndex = null; //開いているアコーディオンのindex
    const slideDownAccordion = (el) => {
      el.classList.add("--active");
      el.style.height = "auto";
      let h = el.offsetHeight;
      el.style.height = h + "px";
      el.animate([
        { height: 0 },
        { height: h + "px" }
      ], {
        duration: 300
      });
    };

    const slideUpAccordion = (el) => {
      el.classList.remove("--active");
      el.style.height = 0;
    };
    const accordionsDom = document.querySelectorAll(".js-accordion-box");
    accordionsDom.forEach((accordion) => {

      const activeClass = "--active";
      const accordionBtns = accordion.querySelectorAll(".js-accordion-trigger");
      accordionBtns.forEach((accordionBtn, index) => {
        accordionBtn.addEventListener("click", (e) => {
          activeIndex = index;
          e.target.parentNode.classList.toggle(activeClass);
          let content;
          if (accordionBtn.hasAttribute("data-accordion-target")) {
            content = document.getElementById(accordionBtn.getAttribute("data-accordion-target"));
          } else {
            content = accordionBtn.nextElementSibling;
          }
          if (e.target.parentNode.classList.contains(activeClass)) {
            slideDownAccordion(content);
          } else {
            slideUpAccordion(content);
          }
          accordionBtns.forEach((accordionBtn, index) => {
            if (activeIndex !== index) {
              /* 以下コメントアウトで他要素をクローズしないように変更 */
              // accordionBtn.parentNode.classList.remove(activeClass);
              // let openedContent;
              if (accordionBtn.hasAttribute("data-accordion-target")) {
                /* 以下コメントアウトで他要素をクローズしないように変更 */
                // openedContent = document.getElementById(accordionBtn.getAttribute('data-accordion-target'));
              } else {
                /* 以下コメントアウトで他要素をクローズしないように変更 */
                // openedContent = accordionBtn.nextElementSibling;
              }
              /* 以下コメントアウトで他要素をクローズしないように変更 */
              // slideUpAccordion(openedContent);
            }
          });
          let container = accordion.closest(".scroll-control");
          if (accordionBtn.parentNode.classList.contains(activeClass) == false && container !== null) {
            container.classList.remove(activeClass);

          } else if (container !== null) {
            container.classList.add(activeClass);
          }
        });
      });
    });
  }, []);

  return (
    <>
      <div className="ly_faq">
        <div className="ttl-wrapper">
          <h2 className="faq-common-title">FAQ</h2>
        </div>
        <div className="tab-panel">
          <ul className="tab-group">
            <li className="js-tab tab-B is-active">マーケットプレイスについて</li>
          </ul>

          <div className="panel-group">
            <div className="panel tab-B is-show">
              <div className="faq__accordion js-accordion-box">
                <ul className="faq__list">
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">登録可能なメールアドレスについて</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>現在、新規登録に使用できるメールアドレスを制限しております。
                            <br /> 使用可能なメールドメインは以下の通りです。
                            <br /> 
                            <br /> [2023.05.04 時点]
                            <br /> @gmail.com
                            <br /> @yahoo.co.jp
                            <br /> @icloud.com
                            <br /> @hotmail.com
                            <br /> @i.softbank.jp
                            <br /> @docomo.ne.jp
                            <br /> @outlook.com
                            <br /> @outlook.jp
                            <br /> @ezweb.ne.jp
                            <br /> @softbank.ne.jp
                            <br /> @hotmail.co.jp
                            <br /> @me.com
                            <br /> @naver.com
                            <br /> @au.com
                            <br /> @proton.me
                            <br /> @yahoo.com
                            <br /> @yahoo.ne.jp
                            <br /> @msn.com
                            <br /> @ybb.ne.jp
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">PROJECT XENOのマーケットプレイスとは？</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>「マーケットマネー」を使用して「NFT」を売買することができるマーケットのことです。</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">NFTとは？</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>ブロックチェーン技術によって、価値が保証されたデジタルデータです。</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">GXEとは？</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>GXEはPROJECT XENOのガバナンストークンです。
                            <br />NFTの生成やNFTの価値を向上させるカスタマイズ及び将来的にはステーキングに使用されます。
                            <br />GXEが売買可能な取引所は、以下のページをご確認ください。
                            <br />※GXEは、現在日本居住者向けには販売しておりません。
                            <br />
                            <br /><a
                              href="https://project-xeno-1.gitbook.io/project-xeno-whitepaper-jp/others/listed-exchanges"
                              target="_blank"
                              rel="noopener noreferrer">https://project-xeno-1.gitbook.io/project-xeno-whitepaper-jp/others/listed-exchanges</a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">UXEとは？</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>UXEは、PROJECT XENOで日常的にPlay-To-Earnされる発行数量無制限のユーティリティトークンです。
                            <br />アリーナバトルの報酬として受け取るトレジャーから獲得できます。
                            <br />UXEは、ゲーム内でのNFT生成や、アイテム購入等、ゲームを有利に進めるために使用されるトークンです。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">マーケットマネーとは？</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>マーケットマネーとは、マーケットプレイスで商品を購入する際に必要なポイントです。
                            USDTまたはクレジットカードでの購入が可能です。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">Gコインとは？</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>Gコインとは、ゲーム内で使用できるコインです。
                            <br />クレジットカード、またはGXEで購入することができます。
                            <br />また、クレジットカードおよびGXEで購入したGコインは、出金することができません。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">Uコインとは？</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>Uコインとは、ゲーム内で使用できるコインです。
                            <br />クレジットカード、またはUXEで購入することができます。
                            <br />また、クレジットカードおよびUXEで購入したUコインは、出金することができません。
                            <br />ゲーム内報酬として獲得したUコインは、UXEとして出金することができます。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">クレジットカードの利用について</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>
                            クレジットカードで、マーケットマネーおよび、Gコイン、Uコインを購入することができます。<br/>
                            以下の注意事項を確認の上、ご利用ください。<br/>

                            【注意事項】<br/>
                            ・3Dセキュア認証未対応のカードはご利用することができません。<br/>
                            ・ご利用のブラウザで「ポップアップブロック」の設定を解除してください。<br/>
                            ・スマートフォンで、MetaMask等のウォレットアプリをご利用している場合、ポップアップが表示されず、決済が失敗することがございます。<br/>
                            その場合、PCやスマートフォンのブラウザで、メールアドレスでログインの上、再度お試しください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">マーケットプレイスでのNFT購入手順について教えてください。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>STEP1
                            <br />NFTを選択
                            <br />
                            <br />STEP2
                            <br />購入を選択
                            <br />
                            <br />STEP3
                            <br />購入確認
                            <br />
                            <br />STEP4
                            <br />購入確認
                            <br />
                            <br />STEP5
                            <br />購入完了
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">マーケットプレイスでのNFT出品手順について教えてください。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>STEP1
                            <br />マイページにてNFTを選択
                            <br />
                            <br />STEP2
                            <br />出品を選択
                            <br />
                            <br />STEP3
                            <br />出品額を入力
                            <br />
                            <br />STEP4
                            <br />出品確認
                            <br />
                            <br />STEP5
                            <br />出品完了
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">NFTを購入する。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>以下へアクセスしてご購入いただけます。
                            <br />
                            <br />・マーケットプレイス
                            <br /><a href="https://market.project-xeno.com/" target="_blank"
                                     rel="noopener noreferrer">https://market.project-xeno.com/</a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">出金方法がわかりません</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>マイページ（<a href="https://market.project-xeno.com/profile/dashboard"
                                      target="_blank"
                                      rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）の「出金」ボタンから出金を行ってください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">獲得したはずの報酬やポイントがもらえていません。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>残高への反映には時間がかかる場合がございます。
                            <br />また、少し時間をおいてからアプリもしくはゲームを再起動することで解決する場合があります。
                            <br />お試しいただいても解決しない場合には、メールでお問い合わせをお願いいたします。
                            <br />
                            <br />※状況確認のため可能な限り詳細な情報（発生した時間、アイテムなど）をお知らせいただけますようお願いいたします。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">商品を購入したのに反映されていません。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>マイページへの反映には時間がかかる場合がございます。
                            <br />また、通信が良好な状態でページを再読み込みしてみてください。
                            <br />しばらくお待ちいただいても反映されない場合は、メールでお問い合わせをお願いいたします。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">マーケットマネー/Gコイン/Uコインの払い戻しはできますか？</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>一度ご購入いただいたマーケットマネー/Gコイン/Uコインの返金・返品を行うことはできません。
                            <br />ご購入の際は、お間違いのないよう十分ご注意ください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">間違えてマーケットマネー/Gコイン/Uコインを使ってしまいました。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>一度ご利用いただいたマーケットマネー/Gコイン/Uコインに関して返金・返品・取り消しを行うことはできません。
                            ご利用の際は、お間違いのないよう十分ご注意ください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">登録情報の確認、変更について。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>マイページ（<a href="https://market.project-xeno.com/profile/dashboard"
                                      target="_blank"
                                      rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）へログインいただき、「🖋」からご変更いただけます。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">メールアドレスやパスワードを変更したいです。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>マイページ（<a href="https://market.project-xeno.com/profile/dashboard"
                                      target="_blank"
                                      rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）へログインいただき、「🖋」からご変更いただけます。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">利用停止・凍結について。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>取引トラブル・悪質な苦情などがあった場合や、マネーロンダリングの疑い、規約への抵触があった場合、利用停止・凍結させていただく場合があります。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">出金手数料について。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>
                            出金手数料は、随時変更になる場合がございます。出金時に表示される手数料をご確認ください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">資産の状況を確認する（ポートフォリオについて）。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>マイページ（<a href="https://market.project-xeno.com/profile/dashboard"
                                      target="_blank"
                                      rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）へログインいただき、ご確認ください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">取引の履歴を確認する。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>マイページ（<a href="https://market.project-xeno.com/profile/dashboard"
                                      target="_blank"
                                      rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）へログイン後、「取引履歴」をご確認いただけます。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">出品中の一覧を確認する。</h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>マイページ（<a href="https://market.project-xeno.com/profile/dashboard"
                                      target="_blank"
                                      rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）へログイン後、「保有アイテム一覧」をご確認ください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">出品したNFTが購入された際の獲得額・手数料について。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>出品したNFTが他のプレイヤーに購入された際、購入価格から販売手数料を引いた額を獲得することができます。
                            <br />手数料および獲得額については、出品時に表示されますのでご確認ください。
                            <br />また、販売手数料は変更されることがあります。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">出品期間について。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>出品期間は設定されておりません。出品を取り下げる場合は必ずご自身で「取消し」を行ってください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">運営からのお知らせについて。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>運営からのお知らせは公式サイト、公式Twitterをご確認ください。
                            <br />・公式サイト
                            <br /><a href="https://market.project-xeno.com/profile/dashboard"
                                     target="_blank"
                                     rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>https://project-xeno.com/
                            <br />
                            <br />・公式Twitter
                            <br /><a href="https://twitter.com/PROJECTXENO_JP" target="_blank"
                                     rel="noopener noreferrer">https://twitter.com/PROJECTXENO_JP</a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">
                      不具合を見つけたので報告をしたい。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>不具合の調査・確認をさせていただきますので、恐れ入りますが「お問い合わせ」ページより詳細をお知らせください。
                            <br />状況確認のため、可能な限り詳しい情報をお知らせいただけますようお願いいたします。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">
                      今発生している不具合はどこで確認できますか？
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>運営からのお知らせは公式サイト、公式Twitterをご確認ください。
                            <br />・公式サイト
                            <br /><a href="https://project-xeno.com/" target="_blank"
                                     rel="noopener noreferrer">https://project-xeno.com/</a>
                            <br />
                            <br />・公式Twitter
                            <br /><a href="https://twitter.com/PROJECTXENO_JP" target="_blank"
                                     rel="noopener noreferrer">https://twitter.com/PROJECTXENO_JP</a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">サポートに問い合わせたが返信が来ない。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>ご意見・不具合報告・ゲームの仕様や攻略法に関するお問い合わせにつきましては、個別の返信は行っておりません。あらかじめご了承ください。
                            <br />なお、ドメイン指定受信設定により、サポートからの返信メールが届いていない可能性がございます。
                            <br />「@project-xeno.com」のドメイン名からのメール受信を許可して、再度お問い合わせフォームよりご連絡をお願いいたします。
                            <br />※サポートからの返信メールが迷惑メールフォルダに振り分けられていないかご確認ください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">メンテナンスについて。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>システムメンテナンスにより、サービスのご利用時間が制限されることがあります。
                            <br />メンテナンス実施の際は事前に運営よりお知らせします。
                            <br />なお、やむを得ず事前の予告なく緊急メンテナンスを実施する場合がありますので、あらかじめご了承ください。
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">告知やメンテナンス情報はどこで確認できますか？
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>"運営からのお知らせは公式サイト、公式Twitterをご確認ください。<br/>
                            ・公式サイト<br/>
                            https://project-xeno.com/<br/><br/>

                            ・公式Twitter<br/>
                            https://twitter.com/PROJECTXENO_JP"
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="faq__list__item">
                    <h3 className="faq__title js-accordion-trigger">運営会社について。
                    </h3>
                    <div className="faq__accordion__body">
                      <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                          <p>
                            <a href="https://epochfactory.sg/" target="_blank"
                               rel="noopener noreferrer">https://epochfactory.sg/</a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ly_contect">
        <div className="contact">
          <div className="notice-btn" onClick={() => dispatch(openAppModal({
            children: <AlphaNotice onClose={() => dispatch(closeAppModal())} />,
            requestOpen: "AlphaNotice",
            classWrapper: "alpha-notices"
          }))}>α版に関する注意事項</div>
        </div>
        <div className="contact">
          <a href="https://project-xeno.com/news/64" className="notice-btn">
            不具合対応状況
          </a>
        </div>
      </div>

      <div className="ly_contect">
        <div className="contact">
          <div className="contact-items">
            <div className="contact-item title">初心者質問カフェ</div>
            <div className="contact-item">
              <p className="contact-notion">
                PROJECT XENO公式Discordサーバーにて、<br/>
                PROJECT XENOに関する質問や気になる事を<br/>
                気軽に聞くことができる場所「初心者質問カフェ」を設けています。<br/>
                ぜひご活用下さい。</p>
            </div>
            <div className="contact-item">
              <a href="https://discord.com/invite/G4bk9nhJpG" className="link">PROJECT XENO公式Discordサーバー</a>
            </div>
          </div>
        </div>
        <div className="contact">
          <div className="contact-items">
            <div className="contact-item title">運営へのお問い合わせ</div>
            <div className="contact-item">
              <p className="contact-notion">
                PROJECT XENO公式Discordサーバーでは<br/>
                初心者質問カフェ以外にもPROJECT XENOに関する情報発信や<br/>
                毎日ランダムな時刻にNFTアイテムがゲットできるランブルの開催など<br/>
                様々なコンテンツの配信を行っております。
              </p>
            </div>
            <div className="contact-item">
            <a href={`mailto:game-support@project-xeno.com?subject=ProjectXenoお問い合わせ&body=マーケットプレイスからのお問い合わせ%0D%0A${user?.id ? `ID：${user.id}` : 'ID: なし'}`} className="link">＞ 運営への直接お問い合わせはこちら ＜</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// export const selectCurrentUser = (state: RootState) => state.userMe.currentUser;
export default ContactUsJa;
