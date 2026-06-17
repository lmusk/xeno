import { useEffect, useState } from "react";
import { useTranslation } from "next-export-i18n";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { getPassiveSkill, selectPassiveSkill } from "@redux/slices/marketNftSearchSlice";
import { selectLanguage } from "@redux/slices/authSlice";
import { imgPassiveUrl } from "@constants/utils";
import { IItem } from "@api/marketNftSearchApi";
import { ScaleLoader } from "react-spinners";

export interface Props {
  initValue: number[];
  onChange: (items: number[]) => void;
}

const SearchXenoPassiveSkill = ({ initValue = [], onChange }: Props) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const passiveSkills = useAppSelector(selectPassiveSkill);
    const language = useAppSelector(selectLanguage);
    const [selectData, setSelectData] = useState<number[]>(initValue);
    const [inputSearch, setInputSearch] = useState<string>("");
    const [filterPassiveSkills, setPassiveSkills] = useState<IItem[]>([]);

    useEffect(() => {
      console.log("SearchXenoPassiveSkill Open");
      dispatch(getPassiveSkill());

      return () => console.log("SearchXenoPassiveSkill Closed");
    }, []);

    useEffect(() => {
      onChange?.(selectData);
    }, [selectData]);

    useEffect(() => {
      if (inputSearch) {
        setPassiveSkills(passiveSkills?.data?.filter(x => (language === "en" ? x.nameEn : x.nameJp)
          .toLowerCase().includes(inputSearch.toLowerCase())) || []);
      } else {
        setPassiveSkills(passiveSkills?.data || []);
      }
    }, [inputSearch, passiveSkills]);

    const shortLabel = (label?: string) => {
      if (label && label.length > 4) {
        return label.substring(0, 3) + "...";
      }
      return label;
    };

    return <div id="filter-content-7" className="filter-accordion is-content-active">
      {passiveSkills.loading && <ScaleLoader color="#3f5bc5" height={60} width={8} />}
      {!passiveSkills.loading && <>
        <div className="label">
          {t("filter.name")}
        </div>
        <div className="filter-input-wrapper">
          <input type="text" className="filter-input" onChange={(e) => setInputSearch(e.target.value)} />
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
            {selectData?.map(val => passiveSkills.data?.find(x => x.passiveId === val))
              .filter(val => !!val)
              .map((value, index) => {
                return <div key={index} className="filter-search-box">
                  <p className="filter-search-text">{shortLabel(language === "en" ? value?.nameEn : value?.nameJp)}</p>
                  <div className="filter-search-close" onClick={() => {
                    setSelectData(prevState => prevState.filter(x => x !== value?.passiveId));
                  }}>
                    <img src="/img/icon-material-close-10@1x.png" alt="icon-close" />
                  </div>
                </div>;
              })}
          </div>

          <div className="dialog-content">
            {!passiveSkills.loading && filterPassiveSkills
              .map((value, index) => {
                return <div key={index} className="filter-result-row"
                            onClick={() => {
                              if (!selectData.find(sl => sl === value.passiveId)) {
                                setSelectData(prevState => ([...prevState, value.passiveId]));
                              }
                            }}
                >
                  <div className="icon passive-icon">
                    <img src={imgPassiveUrl(value.passiveId)} alt="" />
                  </div>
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

export default SearchXenoPassiveSkill;

