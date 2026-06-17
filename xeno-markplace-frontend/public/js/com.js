// -------------------------------------------------------------
// タブ切り替え
// 複製したらid変えて使ってください
// -------------------------------------------------------------

// 言語切り替え
const langSelecter = document.getElementById(`js-lang-select`);
const langOption = document.getElementById(`js-lang-option`);
const langSelecterSp = document.getElementById(`js-lang-select-sp`);
const langOptionSp = document.getElementById(`js-lang-option-sp`);
if (langSelecter != null) {
    langOption.classList.add("style");
    langSelecter.addEventListener("click", () => {
        langOption.classList.toggle("style");
    });
}
if (langSelecterSp != null) {
    langOptionSp.classList.add("style");
    langSelecterSp.addEventListener("click", () => {
        langOptionSp.classList.toggle("style");
    });
}

// マケプレのフィルター（high & Low）
const highLowFillter = document.getElementById(`js-selecter`);
const highLowFillterTarget = document.getElementById(`js-selecter-target`);
if (highLowFillter !== null) {
    highLowFillter.addEventListener("click", () => {
        highLowFillterTarget.classList.toggle("active");
    });
}

// メニューを開く関数
const slideDown = (el) => {
    el.style.height = 'auto'; //いったんautoに
    let h = el.offsetHeight; //autoにした要素から高さを取得
    el.style.height = h + 'px';
    el.animate([ //高さ0から取得した高さまでのアニメーション
        { height: 0 },
        { height: h + 'px' }
    ], {
        duration: 300, //アニメーションの時間（ms）
    });
};
// メニューを閉じる関数
const slideUp = (el) => {
    el.style.height = 0;
};

let activeIndex = null; //開いているアコーディオンのindex

//アコーディオンコンテナ全てで実行（セレクタ）
const accordions = document.querySelectorAll('.selecter');
if (accordions !== null) {
    accordions.forEach((accordion) => {

        //アコーディオンボタン全てで実行
        const accordionBtns = accordion.querySelectorAll('.accordionBtn');
        accordionBtns.forEach((accordionBtn, index) => {
            accordionBtn.addEventListener('click', (e) => {
                activeIndex = index; //クリックされたボタンを把握
                e.target.parentNode.classList.toggle('active');
                //ボタンの親要素（=ul>li)にクラスを付与／削除
                const content = accordionBtn.nextElementSibling; //ボタンの次の要素（=ul>ul）
                if (e.target.parentNode.classList.contains('active')) {
                    //クラス名がactive（＝閉じていた）なら上記で定義した開く関数を実行
                    slideDown(content);
                    content.classList.add('active');
                } else {
                    //クラス名にactiveがない（＝開いていた）なら上記で定義した閉じる関数を実行
                    slideUp(content);
                    content.classList.remove('active');
                }
                accordionBtns.forEach((accordionBtn, index) => {
                    if (activeIndex !== index) {
                        accordionBtn.parentNode.classList.remove('active');
                        const openedContent = accordionBtn.nextElementSibling;
                        //現在開いている他のメニューを閉じる
                        slideUp(openedContent);
                        openedContent.classList.remove('active');
                    }
                });
                //スクロール制御のために上位階層ulのクラス名を変える
                let container = accordion.closest('.scroll-control'); //sroll-controlnのクラス名である親要素を取得
                if (accordionBtn.parentNode.classList.contains('active') == false && container !== null) {
                    container.classList.remove('active')
                } else if (container !== null) {
                    container.classList.add('active')
                }
            });
        });
    });
}

const selectOption = document.querySelectorAll('.selecter_option > div');
if (selectOption != null) {
    selectOption.forEach((element, index) => {
        element.addEventListener('click', (e) => {
            var selectedOptionText = e.target.outerText;
            if (e.target.parentNode.classList.contains('active') == true) {
                e.target.parentNode.parentNode.childNodes[1].childNodes[1].innerHTML = selectedOptionText
                if (e.target.parentNode.parentNode.childNodes[1].classList.contains('active') == true) {
                    e.target.parentNode.parentNode.childNodes[1].classList.remove('active');
                }
                e.target.parentNode.classList.remove('active');
            }
        })
    })
}

const inputSelectAccordions = document.querySelectorAll('.input-selecter');
if (inputSelectAccordions !== null) {
    inputSelectAccordions.forEach((accordion) => {

        //アコーディオンボタン全てで実行
        const accordionBtns = accordion.querySelectorAll('.accordionBtn');
        accordionBtns.forEach((accordionBtn, index) => {
            accordionBtn.addEventListener('click', (e) => {
                activeIndex = index; //クリックされたボタンを把握
                e.target.parentNode.classList.toggle('active');
                //ボタンの親要素（=ul>li)にクラスを付与／削除
                const content = accordionBtn.nextElementSibling; //ボタンの次の要素（=ul>ul）
                if (e.target.parentNode.classList.contains('active')) {
                    //クラス名がactive（＝閉じていた）なら上記で定義した開く関数を実行
                    slideDown(content);
                    content.classList.add('active');
                } else {
                    //クラス名にactiveがない（＝開いていた）なら上記で定義した閉じる関数を実行
                    slideUp(content);
                    content.classList.remove('active');
                }
                accordionBtns.forEach((accordionBtn, index) => {
                    if (activeIndex !== index) {
                        accordionBtn.parentNode.classList.remove('active');
                        const openedContent = accordionBtn.nextElementSibling;
                        //現在開いている他のメニューを閉じる
                        slideUp(openedContent);
                        openedContent.classList.remove('active');
                    }
                });
                //スクロール制御のために上位階層ulのクラス名を変える
                let container = accordion.closest('.scroll-control'); //sroll-controlnのクラス名である親要素を取得
                if (accordionBtn.parentNode.classList.contains('active') == false && container !== null) {
                    container.classList.remove('active')
                } else if (container !== null) {
                    container.classList.add('active')
                }
            });
        });
    });
}

const inputSelectOption = document.querySelectorAll('.input-selecter_option > div');
if (inputSelectOption != null) {
    inputSelectOption.forEach((element, index) => {
        element.addEventListener('click', (e) => {
            var selectedOptionText = e.target.outerText;
            if (e.target.parentNode.classList.contains('active') == true) {
                e.target.parentNode.parentNode.childNodes[1].childNodes[1].value = selectedOptionText
                if (e.target.parentNode.parentNode.childNodes[1].classList.contains('active') == true) {
                    e.target.parentNode.parentNode.childNodes[1].classList.remove('active');
                }
                e.target.parentNode.classList.remove('active');
            }
        })
    })
}

// -------------------------------------------------------------
// クエスチョンマーク押下時のポップアップ
// 複製したらid変えて使ってください
// -------------------------------------------------------------

for (let i = 1; i < 3; i++) {
    const jsQuestionBtn = document.getElementById(`js-question-btn${i}`);
    const jsQuestionTarget = document.getElementById(`js-question-target${i}`);

    if (jsQuestionBtn != null) {
        jsQuestionBtn.addEventListener("click", () => {
            jsQuestionTarget.classList.toggle("active");
        });
    }
}

const sidebtns = document.querySelectorAll('.side-content .row');
const sidebtnsIcons = document.querySelectorAll('.side-content .row .icon');
const sidebtnsTexts = document.querySelectorAll('.side-content .row .text');
if (sidebtns !== null) {
    sidebtns.forEach((sidebtn, index) => {
        sidebtn.addEventListener('click', (e) => {
            activeIndex = index;
            e.target.classList.toggle('active');
            sidebtns.forEach((sidebtn, index) => {
                if (activeIndex !== index) {
                    sidebtn.classList.remove('active');
                }
            });
        });
    });
    sidebtnsIcons.forEach((sidebtnsIcon, index) => {
        sidebtnsIcon.addEventListener('click', (e) => {
            activeIndex = index;
            e.target.closest('.row').classList.toggle('active');
            sidebtnsIcons.forEach((sidebtn, index) => {
                if (activeIndex !== index) {
                    sidebtn.closest('.row').classList.remove('active');
                }
            });
        });
    });
    sidebtnsTexts.forEach((sidebtnsText, index) => {
        sidebtnsText.addEventListener('click', (e) => {
            activeIndex = index;
            e.target.closest('.row').classList.toggle('active');
            sidebtnsTexts.forEach((sidebtn, index) => {
                if (activeIndex !== index) {
                    sidebtn.closest('.row').classList.remove('active');
                }
            });
        });
    });
}


// -------------------------------------------------------------
// アコーディオンを覆う要素に[js-accordion-box]を付与
// アコーディオンボタンに[js-accordion-trigger]を付与
// アコーディオンボタンの次の要素が開閉する
// -------------------------------------------------------------
const slideDownAccordion = (el) => {
    el.classList.add('--active');
    el.style.height = 'auto';
    let h = el.offsetHeight;
    el.style.height = h + 'px';
    el.animate([
        { height: 0 },
        { height: h + 'px' }
    ], {
        duration: 300,
    });
};

const slideUpAccordion = (el) => {
    el.classList.remove('--active');
    el.style.height = 0;
};

let activeIndexAccordion = null;

const accordionsDom = document.querySelectorAll('.js-accordion-box');
accordionsDom.forEach((accordion) => {

    const activeClass = '--active';
    const accordionBtns = accordion.querySelectorAll('.js-accordion-trigger');
    accordionBtns.forEach((accordionBtn, index) => {
        accordionBtn.addEventListener('click', (e) => {
            activeIndex = index;
            e.target.parentNode.classList.toggle(activeClass);
            let content;
            if (accordionBtn.hasAttribute('data-accordion-target')) {
                content = document.getElementById(accordionBtn.getAttribute('data-accordion-target'));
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
                    if (accordionBtn.hasAttribute('data-accordion-target')) {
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
            let container = accordion.closest('.scroll-control');
            if (accordionBtn.parentNode.classList.contains(activeClass) == false && container !== null) {
                container.classList.remove(activeClass)

            } else if (container !== null) {
                container.classList.add(activeClass)
            }
        });
    });
});




// -------------------------------------------------------------
// タブ切り替え
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    // タブに対してクリックイベントを適用
    const tabs = document.getElementsByClassName('js-tab');
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].addEventListener('click', tabSwitch, false);
    }

    // タブをクリックすると実行する関数
    function tabSwitch() {
        // タブのclassの値を変更
        document.getElementsByClassName('is-active')[0].classList.remove('is-active');
        this.classList.add('is-active');
        // コンテンツのclassの値を変更
        document.getElementsByClassName('is-show')[0].classList.remove('is-show');
        const arrayTabs = Array.prototype.slice.call(tabs);
        const index = arrayTabs.indexOf(this);
        document.getElementsByClassName('panel')[index].classList.add('is-show');
    };
}, false);