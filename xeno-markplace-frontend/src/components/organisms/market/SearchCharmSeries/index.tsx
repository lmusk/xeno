import {useEffect, useState} from "react";
import {useTranslation} from "next-export-i18n";
import {useAppDispatch, useAppSelector} from "@hook/index";
import {getSeries, selectSeries} from "@redux/slices/marketNftSearchSlice";
import {selectLanguage} from "@redux/slices/authSlice";
import {imgPassiveUrl} from "@constants/utils";
import {ICharmItem, IItem, IItemSpecial} from "@api/marketNftSearchApi";
import {ScaleLoader} from "react-spinners";

export interface Props {
  initValue: number[];
  onChange: (items: number[]) => void;
}

const SearchCharmSeries = ({initValue = [], onChange}: Props) => {
    const {t} = useTranslation();
    const dispatch = useAppDispatch();
    const series = useAppSelector(selectSeries);
    const language = useAppSelector(selectLanguage);
    const [selectData, setSelectData] = useState<number[]>(initValue);
    const [inputSearch, setInputSearch] = useState<string>("");
    const [filterSeries, setSeries] = useState<ICharmItem[]>([]);

    useEffect(() => {
      console.log("SearchCharmSeries Open");
      dispatch(getSeries());

      return () => console.log("SearchCharmSeries Closed");
    }, []);

    useEffect(() => {
      onChange?.(selectData);
    }, [selectData]);

    useEffect(() => {
      if (inputSearch) {
        setSeries(series?.data?.filter(x => (language === "en" ? x.nameEn : x.nameJp)
          .toLowerCase().includes(inputSearch.toLowerCase())) || []);
      } else {
        setSeries(series?.data || []);
      }
    }, [inputSearch, series]);

    const shortLabel = (label?: string) => {
      if (label && label.length > 4) {
        return label.substring(0, 3) + "...";
      }
      return label;
    };

    return <div id="filter-content-7" className="filter-accordion is-content-active">
      {series.loading && <ScaleLoader color="#3f5bc5" height={60} width={8}/>}
      {!series.loading && <>
        <div className="filter-input-wrapper">
          <input type="text" className="filter-input" onChange={(e) => setInputSearch(e.target.value)}/>
        </div>
        <div className="filter-result">
          <div className="filter-header">
            <div className="filter-header-item">
            </div>
            <div className="filter-header-item" onClick={() => setSelectData([])}>
              {t("filter.clear")}
            </div>
          </div>

          <div className="filter-search-cnt">
            {selectData?.map(val => series.data?.find(x => x.charmSetId === val))
              .filter(val => !!val)
              .map((value, index) => {
                return <div key={index} className="filter-search-box">
                  <p className="filter-search-text">{shortLabel(language === "en" ? value?.nameEn : value?.nameJp)}</p>
                  <div className="filter-search-close" onClick={() => {
                    setSelectData(prevState => prevState.filter(x => x !== value?.charmSetId));
                  }}>
                    <img src="/img/icon-material-close-10@1x.png" alt="icon-close"/>
                  </div>
                </div>;
              })}
          </div>

          <div className="dialog-content">
            {!series.loading && filterSeries
              .map((value, index) => {
                return <div key={index} className="filter-result-row"
                            onClick={() => {
                              if (!selectData.find(sl => sl === value.charmSetId)) {
                                setSelectData(prevState => ([...prevState, value.charmSetId]));
                              }
                            }}
                >
                  <div className="filter-result-cell">
                    <div className="label">{language === "en" ? value.nameEn : value.nameJp}</div>
                  </div>
                </div>;
              })}
          </div>
        </div>
      </>}
    </div>;
  }
;

export default SearchCharmSeries;

