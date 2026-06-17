document.addEventListener("DOMContentLoaded", function () {
    //入出金履歴のボタン制御
    let point = document.getElementById("point");
    let PointCNT = document.getElementsByClassName("money-history__cnt--point")

    let item = document.getElementById("item");
    let ItemCNT = document.getElementsByClassName("money-history__cnt--item")

    let sale = document.getElementById("sale");
    let SaleCNT = document.getElementsByClassName("money-history__cnt--sale")

    point.addEventListener("click", function () {
        point.classList.add("active");
        item.classList.remove("active");
        sale.classList.remove("active");
        for (let displaynonePOINT = 0; displaynonePOINT < PointCNT.length; displaynonePOINT++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            PointCNT[displaynonePOINT].classList.remove("none");
        }
        for (let displaynoneITEM = 0; displaynoneITEM < ItemCNT.length; displaynoneITEM++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            ItemCNT[displaynoneITEM].classList.add("none");
        }
        for (let displaynoneITEM = 0; displaynoneITEM < ItemCNT.length; displaynoneITEM++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            SaleCNT[displaynoneITEM].classList.add("none");
        }
    });

    item.addEventListener("click", function () {
        item.classList.add("active");
        point.classList.remove("active");
        sale.classList.remove("active");
        for (let displaynonePOINT = 0; displaynonePOINT < PointCNT.length; displaynonePOINT++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            PointCNT[displaynonePOINT].classList.add("none");
        }
        for (let displaynoneITEM = 0; displaynoneITEM < ItemCNT.length; displaynoneITEM++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            ItemCNT[displaynoneITEM].classList.remove("none");
        }
        for (let displaynoneITEM = 0; displaynoneITEM < ItemCNT.length; displaynoneITEM++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            SaleCNT[displaynoneITEM].classList.add("none");
        }
    });

    sale.addEventListener("click", function () {
        item.classList.remove("active");
        point.classList.remove("active");
        sale.classList.add("active");
        for (let displaynonePOINT = 0; displaynonePOINT < PointCNT.length; displaynonePOINT++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            PointCNT[displaynonePOINT].classList.add("none");
        }
        for (let displaynoneITEM = 0; displaynoneITEM < ItemCNT.length; displaynoneITEM++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            ItemCNT[displaynoneITEM].classList.add("none");
        }
        for (let displaynoneITEM = 0; displaynoneITEM < ItemCNT.length; displaynoneITEM++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            SaleCNT[displaynoneITEM].classList.remove("none");
        }
    });

    //アコーディオン1
    let Arow1 = document.getElementById("arow01")
    let ACnone1 = document.getElementsByClassName("toggleac1")

    Arow1.addEventListener("click", function () {
        Arow1.classList.toggle("active");
        for (let ac = 0; ac < ACnone1.length; ac++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            ACnone1[ac].classList.toggle("acnone1");
        }
    });

    //アコーディオン2
    let Arow2 = document.getElementById("arow02")
    let ACnone2 = document.getElementsByClassName("toggleac2")

    Arow2.addEventListener("click", function () {
        Arow2.classList.toggle("active");
        for (let ac = 0; ac < ACnone2.length; ac++) {
            // 要素にクラス「base-color-OO」があるかどうかを確認します
            ACnone2[ac].classList.toggle("acnone2");
        }
    });
});