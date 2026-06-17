// @ts-nocheck
import { useTranslation } from "next-export-i18n";
import { useEffect } from "react";
import { useRouter } from 'next/router';
// import { useAppDispatch } from "@hook/index";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import AlphaNotice from "@components/organisms/market/AlphaNotice";
import {selectCurrentUser, getCardList, selectPaymentCard} from "@redux/slices/userMeSlice";
import {useAppDispatch, useAppSelector} from "@hook/index";

const ContactUsEn = () => {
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
  return <>
    <div className="ly_faq">
      <div className="ttl-wrapper">
        <h2 className="faq-common-title">FAQ</h2>
      </div>
      <div className="tab-panel">
        <ul className="tab-group">
          <li className="js-tab tab-B is-active">MARKET PLACE</li>
        </ul>
        <div className="panel-group">
          <div className="panel tab-B is-show">
            <div className="faq__accordion js-accordion-box">
              <ul className="faq__list">
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">About emails that can be registered</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>We currently have restrictions on the email that can be used for new registrations.
                          <br /> Available email domains are as follows:
                          <br /> 
                          <br /> [as of May 4, 2023]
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
                  <h3 className="faq__title js-accordion-trigger">What is PROJECT XENO's marketplace?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>It is a market where you can use your Market Money and buy/sell the
                          NFT.</p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">What is an NFT?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>The digital data that the value is guaranteed by blockchain
                          technology.</p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">What is GXE?
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>GXE is the governance token of PROJECT XENO. It is used for
                          generating NFT, customize to enhance the value of NFTs, and for the
                          staking in the future.
                          <br />GXE is tradable on the below link.
                          <br />
                          <br /><a
                            href="https://project-xeno-1.gitbook.io/project-xeno-whitepaper-en/others/listed-exchanges"
                            target="_blank"
                            rel="noopener noreferrer">https://project-xeno-1.gitbook.io/project-xeno-whitepaper-en/others/listed-exchanges</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">What is UXE?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>UXE is an unlimited utility token issued by PROJECT XENO that is
                          earned daily through Play-To-Earn.
                          <br />It can be earned from the treasures received as rewards in arena
                          battles.
                          <br />UXE is a token used to make a progress efficiently in the game,
                          such as generating NFT and item purchases within the game.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">What is Market Monney?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>Market Monney is the point required to purchase items on the
                          marketplace. They can be purchased using USDT or a credit card.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">What is G Coin?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          G Coin is a coin that can be used in the game.
                          <br />G Coin can be purchased with a credit card or GXE.
                          <br />Please note that G Coin purchased with a credit card or GXE
                          cannot be withdrawn.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">What is U Coin?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          U Coin is a coin that can be used in the game.
                          <br />U Coin can be purchased with a credit card or UXE.
                          <br />Please note that U Coin purchased with a credit card or UXE
                          cannot be withdrawn.
                          <br />U Coin earned as a reward in the game can be withdrawn as UXE.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">About the use of credit card</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Available to purchase Market Money, G Coin, and U Coin with credit card. <br/>
                          Please review the following notes before using it.<br/><br/>
                          【Notes】<br/>
                          ・Credit cards that do not support 3D Secure authentication cannot be used.<br/>
                          ・Please disable the ""Pop-up Blocker"" setting in your browser before using.<br/>
                          ・In the case of using a wallet application such as MetaMask on your mobile phone, <br/>
                          the pop-up may not be displayed and the payment may fail. In this case, please try again by
                          logging<br/>
                          in with your email on your PC or mobile phone browser.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">What are the steps to purchase an NFT on
                    a marketplace?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          STEP1
                          <br />Select NFT
                          <br />
                          <br />STEP2
                          <br />Select "Buy"
                          <br />
                          <br />STEP3
                          <br />Enter the amount
                          <br />
                          <br />STEP4
                          <br />Confirm your purchase
                          <br />
                          <br />STEP5
                          <br />Purchase complete
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">What are the steps to list an NFT on a
                    marketplace?
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          STEP1
                          <br />Select NFT from the My Page
                          <br />
                          <br />STEP2
                          <br />Select "List"
                          <br />
                          <br />STEP3
                          <br />Enter the listing price
                          <br />
                          <br />STEP4
                          <br />Confirm listing
                          <br />
                          <br />STEP5
                          <br />Listing complete
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">How do I buy an NFT?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Please access to the following page:
                          <br />
                          <br />・Marketplace
                          <br /><a href="https://market.project-xeno.com/" target="_blank"
                                   rel="noopener noreferrer">https://market.project-xeno.com/</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">How do I withdraw?
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Please withdraw from "Withdraw" button on My
                          Page（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">I have not received the rewards or
                    points that I should have earned.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          It takes a time to be reflected on your balance.
                          <br />The issue may be resolved by waiting a little and then
                          restarting the application or game. If the issue persists even after
                          trying this, please contact us via e-mail.
                          <br />
                          <br />*To help us look into the issue, please provide as much detailed
                          information as possible (such as the time it occurred and the items
                          involved).
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">I bought things, but it is not
                    reflected.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          It takes a time to be reflected on your My Page.
                          <br />Please try reflesh the browser and logging in again with good
                          internet connection.
                          <br />If it still does not reflect after waiting for a while, please
                          contact us from the e-mail.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">Is it possible to get a refund for
                    Market Money/G Coin/U Coin ?
                    details.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          We do not accept any refunds or return Market Money/G Coin/U Coin
                          that have been purchased once. Please be careful not to make any
                          mistakes when purchasing.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">I accidentally used Market Money/G
                    Coin/U Coin.
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          We do not accept any refund, return, or cancel Market Money/G Coin/U
                          Coin that have been used once. Please be careful not to make any
                          mistakes when using them.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">How do I check and change my account
                    information?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>Log in to your My
                          Page（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）and
                          can
                          change from "🖋".
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">I want to change my email and password. reflected.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>Log in to the My
                          Page（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）and
                          can
                          change from "🖋"
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">Is it possible to get a refund for
                    ●●?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          We do not accept any refunds or return Epoch Point/G Coin/U Coin
                          that have
                          been purchased once.
                          <br />Please be careful not to make any mistakes when purchasing.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">About suspending and freezing an
                    account.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          In the event of transaction problems, malicious complaints,
                          suspicious move such as money laundering, or violations of our terms
                          and conditions, we may suspend or freeze your account.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">About withdrawal fee.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          The withdrawal fee is subject to change at any time. Please check
                          the fee displayed at the time of withdrawal.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">Where can I check my assets? (About
                    portfolio)</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Please log in to your My
                          Page（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）
                          and check.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">Where can I check the transaction
                    history?
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Please log in to your My
                          Page（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）
                          and you can
                          check your transaction history.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">Where can I check the list of items
                    currently listed?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Please log in to your My
                          Page（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）
                          and check
                          from the item list that you own.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">
                    About the amount earned and fees when an NFT you have listed is purchased.
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          When an NFT that you have listed is purchased by other user, you can
                          earn the amount that is obtained by deducting the sales fee from the
                          purchase price. Please check the fee and earnings displayed at the
                          time of listing. Also, please note that the sales fee may be subject
                          to change.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">About the listing period.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          There is no specific timeframe for the listing. If you wish to
                          delete your listing, please be sure to "Cancel" it yourself.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">About the announcement from the team.
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Please check our official website and official Twitter for
                          announcements.
                          <br />
                          <br /> ・Official website
                          <br /><a href="https://project-xeno.com/" target="_blank"
                                   rel="noopener noreferrer">https://project-xeno.com/</a>
                          <br />
                          <br /> ・Official Twitter
                          <br /> <a href="https://twitter.com/PROJECTXENO_GLB" target="_blank"
                                    rel="noopener noreferrer">https://twitter.com/PROJECTXENO_GLB</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">I want to report the issue that I have
                    found.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          We will look into the issue, so please send us the details from the
                          "Contact Us" page. In order to confirm the situation, please provide
                          us with as much detailed information as possible.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">Where can I check the current issues
                    that are occurring?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Please check our official website and official Twitter for
                          announcements.
                          <br />
                          <br /> ・Official website
                          <br /><a href="https://project-xeno.com/" target="_blank"
                                   rel="noopener noreferrer">https://project-xeno.com/</a>
                          <br />
                          <br /> ・Official Twitter
                          <br /> <a href="https://twitter.com/PROJECTXENO_GLB" target="_blank"
                                    rel="noopener noreferrer">https://twitter.com/PROJECTXENO_GLB</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">I contacted the support but have not
                    received a response.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Regarding inquiries about opinions, bug reports, game
                          specifications, and strategies, please note that we do not provide
                          individual replies. Thank you for your understanding.
                          In addition, there is a possibility that the email from our support
                          team has not been received due to the domain-specific reception
                          setting. Please allow email reception from the domain name
                          "@project-xeno.com" and contact us again through the inquiry form.
                          <br />*Please also check your spam folder to make sure that an email
                          from
                          our support team has not been sorted there.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">About maintenance.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Service usage may be restricted due to system maintenance. Prior
                          notice will be given by the team before maintenance is performed.
                          However, please note that emergency maintenance may be carried out
                          without prior notice if necessary, so please be aware of this in
                          advance.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">Where can I check the announcements or
                    maintenance information?</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                          Please check our official website and official Twitter for
                          announcements.
                          <br />
                          <br /> ・Official website
                          <br /><a href="https://project-xeno.com/" target="_blank"
                                   rel="noopener noreferrer">https://project-xeno.com/</a>
                          <br />
                          <br /> ・Official Twitter
                          <br /> <a href="https://twitter.com/PROJECTXENO_GLB" target="_blank"
                                    rel="noopener noreferrer">https://twitter.com/PROJECTXENO_GLB</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">About the team.</h3>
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
        }))}>Notes Regarding the Alpha Version</div>
      </div>
      <div className="contact">
        <a href="https://project-xeno.com/news/64" className="notice-btn">
        〈 Issues Fixed Status 〉
        </a>
      </div>
    </div>

    <div className="ly_contect">
      <div className="contact">
        <div className="contact-items">
          <div className="contact-item title">Beginner's Question Cafe</div>
          <div className="contact-item">
            <p className="contact-notion">
              There is a channel called "Beginner's Question Cafe" on the PROJECT XENO official Discord
              server,
              where you can ask any questions or share your concerns related to PROJECT XENO.
              Please feel free to take advantage of this resource.
            </p>
          </div>
          <div className="contact-item">
            <a href="https://discord.com/invite/G4bk9nhJpG" className="link">PROJECT XENO official Discord
              server</a>
          </div>
        </div>
      </div>
      <div className="contact">
        <div className="contact-items">
          <div className="contact-item title">PROJECT XENO official Discord server</div>
          <div className="contact-item">
            <p className="contact-notion">
              PROJECT XENO official Discord server offers a variety of content,
              including information related to PROJECT XENO,
              daily random NFT item giveaways through Rumble,
              in addition to the Beginner's Question Cafe.
            </p>
          </div>
          <div className="contact-item">
          <a href={`mailto:support-global@project-xeno.com?subject=ProjectXeno Inquiry&body=Inquiry from the marketplace%0D%0A${user?.id ? `ID: ${user.id}` : 'ID: None'}`} className="link">＞ Contact Support Directly ＜</a>
          </div>
        </div>
      </div>
    </div>
  </>;
};

export default ContactUsEn;
