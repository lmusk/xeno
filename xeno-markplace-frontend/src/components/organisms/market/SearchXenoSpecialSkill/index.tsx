import { useEffect, useState } from "react";
import { useTranslation } from "next-export-i18n";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { getSpecialSkill, selectSpecialSkill } from "@redux/slices/marketNftSearchSlice";
import { selectLanguage } from "@redux/slices/authSlice";
import { imgSkillUrl } from "@constants/utils";
import { IItemSpecial } from "@api/marketNftSearchApi";
import { ScaleLoader } from "react-spinners";

export interface Props {
  initValue: number[];
  onChange: (items: number[]) => void;
  xenoClass?: string[];
}

const SearchXenoSpecialSkill = ({ initValue = [], onChange, xenoClass }: Props) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const specialSkill = useAppSelector(selectSpecialSkill);
    const language = useAppSelector(selectLanguage);
    const [selectData, setSelectData] = useState<number[]>(initValue);
    const [inputSearch, setInputSearch] = useState<string>("");
    const [filterSpecialSkills, setSpecialSkills] = useState<IItemSpecial[]>([]);

    useEffect(() => {
      console.log("SearchXenoSpecialSkill Open");
      dispatch(getSpecialSkill());

      return () => console.log("SearchXenoSpecialSkilll Closed");
    }, []);

    useEffect(() => {
      onChange?.(selectData);
    }, [selectData]);

    useEffect(() => {
      const searchData = specialSkill?.data?.filter(x => !xenoClass || xenoClass.length === 0 || xenoClass?.includes(`${x.unitClass}`));
      if (inputSearch) {
        setSpecialSkills(searchData?.filter(x => (language === "en" ? x.nameEn : x.nameJp).toLowerCase().includes(inputSearch.toLowerCase())) || []);
      } else {
        setSpecialSkills(searchData || []);
      }
    }, [inputSearch, specialSkill, xenoClass]);

    const shortLabel = (label?: string) => {
      if (label && label.length > 4) {
        return label.substring(0, 3) + "...";
      }
      return label;
    };

    return <div id="filter-content-7" className="filter-accordion is-content-active">
      {specialSkill.loading && <ScaleLoader color="#3f5bc5" height={60} width={8} />}
      {!specialSkill.loading && <>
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
            {selectData?.map(val => specialSkill.data?.find(x => x.bindSkillCardId === val))
              .filter(val => !!val)
              .map((value, index) => {
                return <div key={index} className="filter-search-box">
                  <p className="filter-search-text">{shortLabel(language === "en" ? value?.nameEn : value?.nameJp)}</p>
                  <div className="filter-search-close" onClick={() => {
                    setSelectData(prevState => prevState.filter(x => x !== value?.bindSkillCardId));
                  }}>
                    <img src="/img/icon-material-close-10@1x.png" alt="icon-close" />
                  </div>
                </div>;
              })}
          </div>

          <div className="dialog-content">
            {!specialSkill.loading && filterSpecialSkills
              .map((value, index) => {
                return <div key={index} className="filter-result-row"
                            onClick={() => {
                              if (!selectData.find(sl => sl === value.bindSkillCardId)) {
                                setSelectData(prevState => ([...prevState, value.bindSkillCardId]));
                              }
                            }}
                >
                  <div className="special-skill-icon">
                    <img src={imgSkillUrl(value.bindSkillCardId)} alt="" />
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

export default SearchXenoSpecialSkill;

