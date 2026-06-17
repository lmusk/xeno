document.addEventListener("DOMContentLoaded", function(){

    let AllItemCheck1 = document.getElementById("all-check1");
    let ContentCard1 = document.getElementById("content-card1");
    let None1 = document.getElementsByClassName("scroll1")

    let AllItemCheck2 = document.getElementById("all-check2");
    let ContentCard2 = document.getElementById("content-card2");
    let None2 = document.getElementsByClassName("scroll2")

    AllItemCheck1.addEventListener("click", function() {
        ContentCard1.classList.toggle("active");
        for (let noneScroll = 0; noneScroll < None1.length; noneScroll++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            None1[noneScroll].classList.toggle("none");
        }
    });
    AllItemCheck2.addEventListener("click", function() {
        ContentCard2.classList.toggle("active");
        for (let noneScroll = 0; noneScroll < None2.length; noneScroll++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            None2[noneScroll].classList.toggle("none");
        }
    });
});