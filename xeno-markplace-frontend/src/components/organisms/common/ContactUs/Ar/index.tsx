// @ts-nocheck
import { useTranslation } from "next-export-i18n";
import { useEffect } from "react";
import { useRouter } from 'next/router';
// import { useAppDispatch } from "@hook/index";
import { closeAppModal, openAppModal } from "@redux/slices/modalSlice";
import AlphaNotice from "@components/organisms/market/AlphaNotice";
import {selectCurrentUser, getCardList, selectPaymentCard} from "@redux/slices/userMeSlice";
import {useAppDispatch, useAppSelector} from "@hook/index";

const ContactUsAr = () => {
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
        <h2 className="faq-common-title">الأسئلة الشائعة</h2>
      </div>
      <div className="tab-panel">
        <ul className="tab-group">
          <li className="js-tab tab-B is-active">السوق</li>
        </ul>
        <div className="panel-group">
          <div className="panel tab-B is-show">
            <div className="faq__accordion js-accordion-box">
              <ul className="faq__list">
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">حول البريد الإلكتروني الذي يمكن التسجيل به</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>نحن حاليًا لدينا قيود على البريد الإلكتروني الذي يمكن استخدامه للتسجيلات الجديدة.
                          <br /> النطاقات البريدية المتاحة هي كما يلي:
                          <br /> 
                          <br /> [اعتبارًا من 4 مايو 2023]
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
                  <h3 className="faq__title js-accordion-trigger">ما هو سوق PROJECT XENO؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>إنه سوق حيث يمكنك استخدام أموال السوق الخاصة بك وشراء / بيع NFT.</p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">ما هو NFT؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                        <div className="faq__accordion__answer">
                            <p>هي البيانات الرقمية التي يتم ضمان قيمتها بواسطة تقنية سلسلة الكتل (البلوكتشين).</p>
                        </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">ما هو GXE؟
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>GXE هو رمز حوكمة لمشروع PROJECT XENO. يُستخدم لإنشاء NFT، وتخصيصه لتعزيز قيمة NFTs، ولعمليات الرهان في المستقبل.
                            <br />يمكن تداول GXE من خلال الرابط أدناه.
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
                  <h3 className="faq__title js-accordion-trigger">ما هو UXE؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>UXE هو رمز خدمي غير محدود صادر عن PROJECT XENO يتم كسبه يوميًا من خلال اللعب لتحقيق العائد.
                           <br />يمكن كسبه من الكنوز المستلمة كمكافآت في معارك الساحة.
                            <br />يُستخدم UXE كرمز لتحقيق تقدم فعال في اللعبة، مثل إنشاء NFT وشراء العناصر داخل اللعبة.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">ما هو النقود السوقية (Market Monney)؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>النقود السوقية هي النقاط المطلوبة لشراء العناصر في السوق. يمكن شراؤها باستخدام USDT أو بطاقة ائتمان.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">ما هو عملة G (G Coin)؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                            عملة G هي عملة يمكن استخدامها في اللعبة.
                            <br />يمكن شراء عملة G باستخدام بطاقة ائتمان أو GXE.
                            <br />يرجى ملاحظة أنه لا يمكن سحب عملة G التي تم شراؤها باستخدام بطاقة ائتمان أو GXE.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">ما هو عملة U (U Coin)؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                            عملة U هي عملة يمكن استخدامها في اللعبة.
                            <br />يمكن شراء عملة U باستخدام بطاقة ائتمان أو UXE.
                            <br />يرجى ملاحظة أنه لا يمكن سحب عملة U التي تم شراؤها باستخدام بطاقة ائتمان أو UXE.
                            <br />يمكن سحب عملة U التي تم كسبها كمكافأة في اللعبة ك UXE.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">حول استخدام بطاقة الائتمان</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                            متاح لشراء النقود السوقية وعملة G وعملة U باستخدام بطاقة الائتمان. <br/>
                            يرجى مراجعة الملاحظات التالية قبل استخدامها.<br/><br/>
                            【ملاحظات】<br/>
                            ・لا يمكن استخدام بطاقات الائتمان التي لا تدعم مصادقة 3D Secure.<br/>
                            ・يرجى تعطيل إعدادات مانع النوافذ المنبثقة في متصفحك قبل الاستخدام.<br/>
                            ・في حال استخدام تطبيق المحفظة مثل MetaMask على هاتفك المحمول، <br/>
                            قد لا يظهر المنبثق وقد يفشل الدفع. في هذه الحالة، يرجى المحاولة مرة أخرى عن طريق تسجيل الدخول<br/>
                            باستخدام بريدك الإلكتروني على جهاز الكمبيوتر الشخصي أو متصفح هاتفك المحمول.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">ما هي الخطوات لشراء NFT في السوق؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                            الخطوة 1
                            <br />اختر NFT
                            <br />
                            <br />الخطوة 2
                            <br />اختر شراء
                            <br />
                            <br />الخطوة 3
                            <br />أدخل المبلغ
                            <br />
                            <br />الخطوة 4
                            <br />تأكيد الشراء
                            <br />
                            <br />الخطوة 5
                            <br />اكتمال الشراء
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">ما هي الخطوات لعرض NFT في السوق؟
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                            الخطوة 1
                            <br />اختر NFT من صفحتي
                            <br />
                            <br />الخطوة 2
                            <br />اختر قائمة
                            <br />
                            <br />الخطوة 3
                            <br />أدخل سعر القائمة
                            <br />
                            <br />الخطوة 4
                            <br />تأكيد القائمة
                            <br />
                            <br />الخطوة 5
                            <br />اكتمال القائمة
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">كيف يمكنني شراء NFT؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                            يرجى الوصول إلى الصفحة التالية:
                          <br />
                          <br />・السوق
                          <br /><a href="https://market.project-xeno.com/" target="_blank"
                                   rel="noopener noreferrer">https://market.project-xeno.com/</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">كيف يمكنني سحب الأموال؟
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                            يرجى سحبها من خلال زر سحب على صفحتي   
                          （<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">لم أتلقى المكافآت أو النقاط التي يجب أن أكسبها.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        قد يستغرق الأمر وقتًا ليتم انعكاسه على رصيدك.
          <br />قد يمكن حل المشكلة عن طريق الانتظار قليلاً ثم إعادة تشغيل التطبيق أو اللعبة. إذا استمرت المشكلة حتى بعد
          محاولة ذلك، يرجى التواصل معنا عبر البريد الإلكتروني.
          <br />
          <br />*لمساعدتنا في التحقق من المشكلة، يُرجى تقديم أكبر قدر ممكن من المعلومات التفصيلية (مثل الوقت الذي حدثت فيه
          المشكلة والعناصر المتورطة).
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">لقد اشتريت أشياء، لكنها لم تنعكس.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        قد يستغرق الأمر وقتًا ليتم انعكاسه على صفحتك. 
          <br /> يُرجى محاولة تحديث المتصفح وتسجيل الدخول مرة أخرى مع اتصال إنترنت جيد.
          <br /> إذا لم يتم الانعكاس بعد الانتظار لفترة من الوقت، يُرجى التواصل معنا عبر البريد الإلكتروني.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">هل يمكن استرداد Market Money/G Coin/U Coin؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        لا نقبل أي استردادات أو إرجاع لـ Market Money/G Coin/U Coin التي تم شراؤها مرة واحدة. يرجى أن تكون حذرًا ولا تقم ب com أخطاء عند الشراء.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">لقد استخدمت Market Money/G Coin/U Coin عن طريق الخطأ.
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        لا نقبل أي استرداد أو إرجاع أو إلغاء لـ Market Money/G Coin/U Coin التي تم استخدامها مرة واحدة. يرجى أن تكون حذرًا ولا تقم بأي أخطاء عند استخدامها.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">كيف يمكنني التحقق من معلومات حسابي وتغييرها؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>قم بتسجيل الدخول إلى صفحتك الخاصة (My Page)（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）ويمكنك تغييرها من 🖋.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">أريد تغيير بريدي الإلكتروني وكلمة المرور. هل يمكن أن يتم الانعكاس؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>قم بتسجيل الدخول إلى صفحتي (My Page)（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）ويمكنك تغييرها من 🖋.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">هل يمكن استرداد ●●؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        لا نقبل أي استردادات أو إرجاع لـ Epoch Point/G Coin/U Coin التي تم شراؤها مرة واحدة. يرجى أن تكون حذرًا ولا تقم بأي أخطاء عند الشراء.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">حول تعليق وتجميد الحسابات.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        في حالة وجود مشاكل في المعاملات، شكاوى خبيثة، حركات مشبوهة مثل غسيل الأموال، أو انتهاكات لشروطنا وأحكامنا، قد نعلق أو نجمد حسابك.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">حول رسوم السحب.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        تخضع رسوم السحب للتغيير في أي وقت. يُرجى التحقق من الرسوم المعروضة عند عملية السحب.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">أين يمكنني التحقق من أصولي؟ (حول المحفظة)</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        يرجى تسجيل الدخول إلى صفحتك الخاصة (My Page)（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）
                          والتحقق.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">أين يمكنني التحقق من تاريخ المعاملات؟
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        يُرجى تسجيل الدخول إلى صفحتك الخاصة (My Page)（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）
                          ويمكنك التحقق من تاريخ معاملاتك.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">أين يمكنني التحقق من قائمة العناصر المدرجة حالياً؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        يُرجى تسجيل الدخول إلى صفحتك الخاصة (My Page)（<a href="https://market.project-xeno.com/profile/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer">https://market.project-xeno.com/profile/dashboard</a>）
                          والتحقق من القائمة من العناصر التي تملكها.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">
                  حول المبلغ المُكتسب والرسوم عند شراء NFT تم تدويره.
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        عندما يتم شراء NFT تم تدويره من قبل مستخدم آخر، يمكنك الحصول على المبلغ الذي يتم الحصول عليه بخصم رسوم البيع من سعر الشراء. يُرجى التحقق من الرسوم والأرباح المعروضة أثناء عملية القائمة. كما يُرجى ملاحظة أن رسوم البيع قد تخضع للتغيير.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">حول فترة القائمة.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        لا توجد فترة زمنية محددة للقائمة. إذا كنت ترغب في حذف قائمتك، يُرجى التأكد من إلغاء القائمة بنفسك.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">حول الإعلانات من الفريق.
                  </h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        يُرجى التحقق من موقعنا الرسمي وحسابنا الرسمي على تويتر للإعلانات.
                          <br />
                          <br /> ・الموقع الرسمي
                          <br /><a href="https://project-xeno.com/" target="_blank"
                                   rel="noopener noreferrer">https://project-xeno.com/</a>
                          <br />
                          <br /> ・تويتر الرسمي
                          <br /> <a href="https://twitter.com/PROJECTXENO_GLB" target="_blank"
                                    rel="noopener noreferrer">https://twitter.com/PROJECTXENO_GLB</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">أرغب في الإبلاغ عن المشكلة التي واجهتها.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        سنتحقق من المشكلة، لذا يُرجى إرسال لنا التفاصيل من صفحة اتصل بنا. للتحقق من الوضع، يُرجى تزويدنا بأكبر قدر ممكن من المعلومات التفصيلية.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">أين يمكنني التحقق من المشكلات الحالية التي تحدث؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        يُرجى التحقق من موقعنا الرسمي وحسابنا الرسمي على تويتر للإعلانات.
                          <br />
                          <br /> ・الموقع الرسمي
                          <br /><a href="https://project-xeno.com/" target="_blank"
                                   rel="noopener noreferrer">https://project-xeno.com/</a>
                          <br />
                          <br /> ・تويتر الرسمي
                          <br /> <a href="https://twitter.com/PROJECTXENO_GLB" target="_blank"
                                    rel="noopener noreferrer">https://twitter.com/PROJECTXENO_GLB</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">تواصلت مع الدعم ولم أتلقى ردًا.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        بالنسبة للاستفسارات حول الآراء، تقارير الأخطاء، مواصفات اللعبة، واستراتيجياتها، يُرجى ملاحظة أننا لا نقدم ردود فردية. نشكر لكم تفهمكم.
          بالإضافة، هناك إمكانية أن البريد الإلكتروني من فريق الدعم لم يتم استقباله بسبب إعداد الاستقبال المحدد للنطاق. يُرجى السماح بتلقي البريد الإلكتروني من النطاق @project-xeno.com والتواصل معنا مرة أخرى من خلال نموذج الاستفسار.
          <br />*يرجى أيضًا التحقق من مجلد البريد العشوائي للتأكد من عدم فرز البريد الإلكتروني من فريق الدعم هناك.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">حول الصيانة.</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        قد يتم تقييد استخدام الخدمة بسبب الصيانة النظامية. سيتم إبلاغ الفريق قبل أداء الصيانة. ومع ذلك، يُرجى ملاحظة أن الصيانة الطارئة قد يتم تنفيذها بدون إبلاغ مسبق إذا كان ذلك ضروريًا، لذا يُرجى الإنتباه إلى هذا مسبقًا.
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">أين يمكنني التحقق من الإعلانات أو معلومات الصيانة؟</h3>
                  <div className="faq__accordion__body">
                    <div className="faq__accordion__body__inner">
                      <div className="faq__accordion__answer">
                        <p>
                        يُرجى التحقق من موقعنا الرسمي وحسابنا الرسمي على تويتر للإعلانات.
                          <br />
                          <br /> ・الموقع الرسمي
                          <br /><a href="https://project-xeno.com/" target="_blank"
                                   rel="noopener noreferrer">https://project-xeno.com/</a>
                          <br />
                          <br /> ・تويتر الرسمي
                          <br /> <a href="https://twitter.com/PROJECTXENO_GLB" target="_blank"
                                    rel="noopener noreferrer">https://twitter.com/PROJECTXENO_GLB</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="faq__list__item">
                  <h3 className="faq__title js-accordion-trigger">حول الفريق.</h3>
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
        }))}>ملاحظات حول الإصدار ألفا</div>
      </div>
      <div className="contact">
        <a href="https://project-xeno.com/news-ar/" className="notice-btn">
        〈 حالة حل المشكلات 〉
        </a>
      </div>
    </div>

    <div className="ly_contect">
      <div className="contact">
        <div className="contact-items">
          <div className="contact-item title">مقهى أسئلة المبتدئين</div>
          <div className="contact-item">
            <p className="contact-notion">
            هناك قناة تسمى مقهى أسئلة المبتدئين على خادم PROJECT XENO الرسمي على ديسكورد،
          حيث يمكنك طرح أي أسئلة أو مشاركة مخاوفك المتعلقة بـ PROJECT XENO.
          لا تتردد في الاستفادة من هذا المصدر.
            </p>
          </div>
          <div className="contact-item">
            <a href="https://discord.com/invite/G4bk9nhJpG" className="link">خادم PROJECT XENO الرسمي على ديسكورد</a>
          </div>
        </div>
      </div>
      <div className="contact">
        <div className="contact-items">
          <div className="contact-item title">خادم PROJECT XENO الرسمي على ديسكورد</div>
          <div className="contact-item">
            <p className="contact-notion">
              خادم PROJECT XENO الرسمي على ديسكورد يقدم محتوى متنوعًا،
          بما في ذلك معلومات تتعلق بمشروع PROJECT XENO،
          وهناك أيضًا توزيع يومي لعناصر NFT عشوائية من خلال Rumble،
          بالإضافة إلى مقهى أسئلة المبتدئين.
            </p>
          </div>
          <div className="contact-item">
          <a href={`mailto:support-global@project-xeno.com?subject=projectxeno التحقيق&body=الاستفسار من السوق%0D%0A${user?.id ? `الهوية: ${user.id}` : 'ID: None'}`} className="link">＞ التواصل مع الدعم مباشرة ＜</a>
          </div>
        </div>
      </div>
    </div>
  </>;
};

export default ContactUsAr;
