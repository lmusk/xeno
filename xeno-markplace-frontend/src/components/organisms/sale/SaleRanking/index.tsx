import {
  getPackagePurchaseRanking,
  selectPack,
  selectPackagePurchaseRanking,
} from "@redux/slices/packSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { useEffect } from "react";
import { selectLanguage } from "@redux/slices/authSlice";
import { useTranslation } from "next-export-i18n";
import { AnyAsyncThunk } from "@reduxjs/toolkit/dist/matchers";

const SaleRanking = () => {
  const { data: ranking } = useAppSelector(selectPackagePurchaseRanking);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const lang = useAppSelector(selectLanguage);

  useEffect(() => {
    dispatch(getPackagePurchaseRanking());
  }, []);

  const day1 = ranking?.["20230801~20230803"];
  const day2 = ranking?.["20230804~20230806"];
  const day3 = ranking?.["20230807~20230809"];
  const day4 = ranking?.["20230810~20230812"];
  const day5 = ranking?.["20230813~20230815"];
  const day6 = ranking?.["overall"];

  function formatDate(dateString: string, langString: any): string {
    // 日付文字列をDateオブジェクトに変換
    let date = new Date(dateString);

    if(langString == "en") {
      date.setHours(date.getHours() - 9)
    }
    // Dateオブジェクトから月、日、時間、分、秒を取得
    const month = String(date.getMonth() + 1).padStart(2, "0"); // +1 は、getMonth()が0から始まるため
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    // 指定されたフォーマットに従って文字列に変換
    return `${month}/${day} ${hours}:${minutes}:${seconds}`;
  }

  function formatNumberWithCommas(number: number): string {
    return number.toLocaleString();
  }

  return (
    <section className="notes pt50 pb50">
      <div className="bl_sale_rank">
        <div className="head">{t("hikaruSale.ranking_ttl")}</div>
        <div className="body rank_sec faq__accordion js-accordion-box mypage-contact">
          <ul className="faq__list">
            <li className="faq__list__item">
              <h3 className="faq__title js-accordion-trigger">
                {t("hikaruSale.ranking_ttl1")}
              </h3>
              <div className="faq__accordion__body">
                <div className="faq__accordion__body__inner">
                  <div className="faq__accordion__answer">
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank1")}</p>
                        <p>
                          {day1 && day1.length > 0
                            ? formatNumberWithCommas(day1[0].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day1 && day1.length > 0
                            ? formatDate(day1[0].lastPurchaseDate, lang)
                            : ""}
						  {day1 && day1.length > 0 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank2")}</p>
                        <p>
                          {day1 && day1.length > 1
                            ? formatNumberWithCommas(day1[1].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day1 && day1.length > 1
                            ? formatDate(day1[1].lastPurchaseDate, lang)
                            : ""}
                          {day1 && day1.length > 1 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank3")}</p>
                        <p>
                          {day1 && day1.length > 2
                            ? formatNumberWithCommas(day1[2].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day1 && day1.length > 2
                            ? formatDate(day1[2].lastPurchaseDate, lang)
                            : ""}
						  {day1 && day1.length > 2 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank4")}</p>
                        <p>
                          {day1 && day1.length > 3
                            ? formatNumberWithCommas(day1[3].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day1 && day1.length > 3
                            ? formatDate(day1[3].lastPurchaseDate, lang)
                            : ""}
						  {day1 && day1.length > 3 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank5")}</p>
                        <p>
                          {day1 && day1.length > 4
                            ? formatNumberWithCommas(day1[4].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day1 && day1.length > 4
                            ? formatDate(day1[4].lastPurchaseDate, lang)
                            : ""}
						  {day1 && day1.length > 4 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank6")}</p>
                        <p>
                          {day1 && day1.length > 5
                            ? formatNumberWithCommas(day1[5].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day1 && day1.length > 5
                            ? formatDate(day1[5].lastPurchaseDate, lang)
                            : ""}
						  {day1 && day1.length > 5 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank7")}</p>
                        <p>
                          {day1 && day1.length > 6
                            ? formatNumberWithCommas(day1[6].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day1 && day1.length > 6
                            ? formatDate(day1[6].lastPurchaseDate, lang)
                            : ""}
						  {day1 && day1.length > 6 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="faq__list__item">
              <h3 className="faq__title js-accordion-trigger">
                {t("hikaruSale.ranking_ttl2")}
              </h3>
              <div className="faq__accordion__body">
                <div className="faq__accordion__body__inner">
                  <div className="faq__accordion__answer">
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank1")}</p>
                        <p>
                          {day2 && day2.length > 0
                            ? formatNumberWithCommas(day2[0].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day2 && day2.length > 0
                            ? formatDate(day2[0].lastPurchaseDate, lang)
                            : ""}
						  {day2 && day2.length > 0 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank2")}</p>
                        <p>
                          {day2 && day2.length > 1
                            ? formatNumberWithCommas(day2[1].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day2 && day2.length > 1
                            ? formatDate(day2[1].lastPurchaseDate, lang)
                            : ""}
						  {day2 && day2.length > 1 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank3")}</p>
                        <p>
                          {day2 && day2.length > 2
                            ? formatNumberWithCommas(day2[2].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day2 && day2.length > 2
                            ? formatDate(day2[2].lastPurchaseDate, lang)
                            : ""}
						  {day2 && day2.length > 2 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank4")}</p>
                        <p>
                          {day2 && day2.length > 3
                            ? formatNumberWithCommas(day2[3].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day2 && day2.length > 3
                            ? formatDate(day2[3].lastPurchaseDate, lang)
                            : ""}
						  {day2 && day2.length > 3 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank5")}</p>
                        <p>
                          {day2 && day2.length > 4
                            ? formatNumberWithCommas(day2[4].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day2 && day2.length > 4
                            ? formatDate(day2[4].lastPurchaseDate, lang)
                            : ""}
						  {day2 && day2.length > 4 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank6")}</p>
                        <p>
                          {day2 && day2.length > 5
                            ? formatNumberWithCommas(day2[5].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day2 && day2.length > 5
                            ? formatDate(day2[5].lastPurchaseDate, lang)
                            : ""}
						  {day2 && day2.length > 5 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank7")}</p>
                        <p>
                          {day2 && day2.length > 6
                            ? formatNumberWithCommas(day2[6].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day2 && day2.length > 6
                            ? formatDate(day2[6].lastPurchaseDate, lang)
                            : ""}
						  {day2 && day2.length > 6 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="faq__list__item">
              <h3 className="faq__title js-accordion-trigger">
                {t("hikaruSale.ranking_ttl3")}
              </h3>
              <div className="faq__accordion__body">
                <div className="faq__accordion__body__inner">
                  <div className="faq__accordion__answer">
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank1")}</p>
                        <p>
                          {day3 && day3.length > 0
                            ? formatNumberWithCommas(day3[0].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day3 && day3.length > 0
                            ? formatDate(day3[0].lastPurchaseDate, lang)
                            : ""}
						  {day3 && day3.length > 0 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank2")}</p>
                        <p>
                          {day3 && day3.length > 1
                            ? formatNumberWithCommas(day3[1].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day3 && day3.length > 1
                            ? formatDate(day3[1].lastPurchaseDate, lang)
                            : ""}
						  {day3 && day3.length > 1 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank3")}</p>
                        <p>
                          {day3 && day3.length > 2
                            ? formatNumberWithCommas(day3[2].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day3 && day3.length > 2
                            ? formatDate(day3[2].lastPurchaseDate, lang)
                            : ""}
						  {day3 && day3.length > 2 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank4")}</p>
                        <p>
                          {day3 && day3.length > 3
                            ? formatNumberWithCommas(day3[3].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day3 && day3.length > 3
                            ? formatDate(day3[3].lastPurchaseDate, lang)
                            : ""}
						  {day3 && day3.length > 3 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank5")}</p>
                        <p>
                          {day3 && day3.length > 4
                            ? formatNumberWithCommas(day3[4].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day3 && day3.length > 4
                            ? formatDate(day3[4].lastPurchaseDate, lang)
                            : ""}
						  {day3 && day3.length > 4 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank6")}</p>
                        <p>
                          {day3 && day3.length > 5
                            ? formatNumberWithCommas(day3[5].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day3 && day3.length > 5
                            ? formatDate(day3[5].lastPurchaseDate, lang)
                            : ""}
						  {day3 && day3.length > 5 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank7")}</p>
                        <p>
                          {day3 && day3.length > 6
                            ? formatNumberWithCommas(day3[6].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day3 && day3.length > 6
                            ? formatDate(day3[6].lastPurchaseDate, lang)
                            : ""}
						  {day3 && day3.length > 6 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="faq__list__item">
              <h3 className="faq__title js-accordion-trigger">
                {t("hikaruSale.ranking_ttl4")}
              </h3>
              <div className="faq__accordion__body">
                <div className="faq__accordion__body__inner">
                  <div className="faq__accordion__answer">
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank1")}</p>
                        <p>
                          {day4 && day4.length > 0
                            ? formatNumberWithCommas(day4[0].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day4 && day4.length > 0
                            ? formatDate(day4[0].lastPurchaseDate, lang)
                            : ""}
						  {day4 && day4.length > 0 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank2")}</p>
                        <p>
                          {day4 && day4.length > 1
                            ? formatNumberWithCommas(day4[1].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day4 && day4.length > 1
                            ? formatDate(day4[1].lastPurchaseDate, lang)
                            : ""}
						  {day4 && day4.length > 1 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank3")}</p>
                        <p>
                          {day4 && day4.length > 2
                            ? formatNumberWithCommas(day4[2].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day4 && day4.length > 2
                            ? formatDate(day4[2].lastPurchaseDate, lang)
                            : ""}
						  {day4 && day4.length > 2 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank4")}</p>
                        <p>
                          {day4 && day4.length > 3
                            ? formatNumberWithCommas(day4[3].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day4 && day4.length > 3
                            ? formatDate(day4[3].lastPurchaseDate, lang)
                            : ""}
						  {day4 && day4.length > 3 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank5")}</p>
                        <p>
                          {day4 && day4.length > 4
                            ? formatNumberWithCommas(day4[4].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day4 && day4.length > 4
                            ? formatDate(day4[4].lastPurchaseDate, lang)
                            : ""}
						  {day4 && day4.length > 4 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank6")}</p>
                        <p>
                          {day4 && day4.length > 5
                            ? formatNumberWithCommas(day4[5].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day4 && day4.length > 5
                            ? formatDate(day4[5].lastPurchaseDate, lang)
                            : ""}
						  {day4 && day4.length > 5 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank7")}</p>
                        <p>
                          {day4 && day4.length > 6
                            ? formatNumberWithCommas(day4[6].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day4 && day4.length > 6
                            ? formatDate(day4[6].lastPurchaseDate, lang)
                            : ""}
						  {day4 && day4.length > 6 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="faq__list__item">
              <h3 className="faq__title js-accordion-trigger">
                {t("hikaruSale.ranking_ttl5")}
              </h3>
              <div className="faq__accordion__body">
                <div className="faq__accordion__body__inner">
                  <div className="faq__accordion__answer">
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank1")}</p>
                        <p>
                          {day5 && day5.length > 0
                            ? formatNumberWithCommas(day5[0].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day5 && day5.length > 0
                            ? formatDate(day5[0].lastPurchaseDate, lang)
                            : ""}
						  {day5 && day5.length > 0 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank2")}</p>
                        <p>
                          {day5 && day5.length > 1
                            ? formatNumberWithCommas(day5[1].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day5 && day5.length > 1
                            ? formatDate(day5[1].lastPurchaseDate, lang)
                            : ""}
						  {day5 && day5.length > 1 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank3")}</p>
                        <p>
                          {day5 && day5.length > 2
                            ? formatNumberWithCommas(day5[2].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day5 && day5.length > 2
                            ? formatDate(day5[2].lastPurchaseDate, lang)
                            : ""}
						  {day5 && day5.length > 2 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank4")}</p>
                        <p>
                          {day5 && day5.length > 3
                            ? formatNumberWithCommas(day5[3].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day5 && day5.length > 3
                            ? formatDate(day5[3].lastPurchaseDate, lang)
                            : ""}
						  {day5 && day5.length > 3 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank5")}</p>
                        <p>
                          {day5 && day5.length > 4
                            ? formatNumberWithCommas(day5[4].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day5 && day5.length > 4
                            ? formatDate(day5[4].lastPurchaseDate, lang)
                            : ""}
						  {day5 && day5.length > 4 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank6")}</p>
                        <p>
                          {day5 && day5.length > 5
                            ? formatNumberWithCommas(day5[5].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day5 && day5.length > 5
                            ? formatDate(day5[5].lastPurchaseDate, lang)
                            : ""}
						  {day5 && day5.length > 5 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank7")}</p>
                        <p>
                          {day5 && day5.length > 6
                            ? formatNumberWithCommas(day5[6].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day5 && day5.length > 6
                            ? formatDate(day5[6].lastPurchaseDate, lang)
                            : ""}
						  {day5 && day5.length > 6 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="faq__list__item">
              <h3 className="faq__title js-accordion-trigger">
                {t("hikaruSale.ranking_ttl6")}
              </h3>
              <div className="faq__accordion__body">
                <div className="faq__accordion__body__inner">
                  <div className="faq__accordion__answer">
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank1")}</p>
                        <p>
                          {day6 && day6.length > 0
                            ? formatNumberWithCommas(day6[0].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day6 && day6.length > 0
                            ? formatDate(day6[0].lastPurchaseDate, lang)
                            : ""}
						  {day6 && day6.length > 0 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                    <ul>
                      <li>
                        <p className="rank">{t("hikaruSale.rank2")}</p>
                        <p>
                          {day6 && day6.length > 1
                            ? formatNumberWithCommas(day6[1].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day6 && day6.length > 1
                            ? formatDate(day6[1].lastPurchaseDate, lang)
                            : ""}
						  {day6 && day6.length > 1 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank3")}</p>
                        <p>
                          {day6 && day6.length > 2
                            ? formatNumberWithCommas(day6[2].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day6 && day6.length > 2
                            ? formatDate(day6[2].lastPurchaseDate, lang)
                            : ""}
						  {day6 && day6.length > 2 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank4")}</p>
                        <p>
                          {day6 && day6.length > 3
                            ? formatNumberWithCommas(day6[3].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day6 && day6.length > 3
                            ? formatDate(day6[3].lastPurchaseDate, lang)
                            : ""}
						  {day6 && day6.length > 3 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank5")}</p>
                        <p>
                          {day6 && day6.length > 4
                            ? formatNumberWithCommas(day6[4].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day6 && day6.length > 4
                            ? formatDate(day6[4].lastPurchaseDate, lang)
                            : ""}
						  {day6 && day6.length > 4 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank6")}</p>
                        <p>
                          {day6 && day6.length > 5
                            ? formatNumberWithCommas(day6[5].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day6 && day6.length > 5
                            ? formatDate(day6[5].lastPurchaseDate, lang)
                            : ""}
						  {day6 && day6.length > 5 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                      <li>
                        <p className="rank">{t("hikaruSale.rank7")}</p>
                        <p>
                          {day6 && day6.length > 6
                            ? formatNumberWithCommas(day6[6].totalPrice) + " MM"
                            : ""}{" 　　"}
                        </p>
                        <p>
                          {day6 && day6.length > 6
                            ? formatDate(day6[6].lastPurchaseDate, lang)
                            : ""}
						  {day6 && day6.length > 6 && lang == 'en' ? " (UTC)": "" }
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <p className="txt_notice">{t("hikaruSale.ranking_notice")}</p>
    </section>
  );
};
export default SaleRanking;
