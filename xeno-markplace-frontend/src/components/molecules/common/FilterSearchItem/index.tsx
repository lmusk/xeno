import React, {useState, useRef, useEffect} from "react";
import {IItem, IMarketNFTCharacterParams, IMarketNFTCharmParams, IMarketNFTWeaponParams} from "@api/marketNftSearchApi";
import {useTranslation} from "next-export-i18n";


type Props = {
  searchItems: IItem[];
  idContent: string;
  name: string
  onClickItem: (data: string) => void;
  dataSelect: string[];
  clearAll: () => void;

};

const FilterSearchItem = ({
                            searchItems,
                            onClickItem,
                            idContent,
                            dataSelect,
                            name,
                            clearAll
                          }: Props) => {
  const {t} = useTranslation();

  const [searchItem, setSearchItem] = useState<IItem[]>(searchItems);
  const [showSearchItem, setShowSearchItem] = useState(false);
  const filterSearchItem = (data: string) => {
    return setSearchItem(searchItems?.filter(value => value.nameEn.includes(data)))
  };
  const shortLabel = (label: string) => {
    if (label && label.length > 4) {
      return label.substring(0, 3) + "...";
    }
    return label;
  };

  return (
    <div id={idContent}>
      <div className="filter-input-wrapper">
        <input key={idContent} type="text" className="filter-input"
               onClick={() => setShowSearchItem(true)}
               onChange={(event) => {
                 filterSearchItem(event.target.value)
               }}
        />
      </div>
      {showSearchItem && <div className="filter-result">
        <div className="filter-header">
          <div className="filter-header-item">
          </div>
          <div className="filter-header-item" onClick={() => clearAll()}>
            {t('filter.clear')}
            {/*<div className="fm-btn" onClick={() => setShowSearchItem(false)}></div>*/}
          </div>
        </div>
        <div className="filter-search-cnt">
          {dataSelect && dataSelect.map((value, index) => {
            const item = searchItems?.find(v => v.passiveId + '' === (value));

            return item && <div key={index} className="filter-search-box">
              <p className="filter-search-text">{shortLabel(item.nameEn)}</p>
              <div className="filter-search-close">
                <img src="img/icon-material-close-10@1x.png" alt="icon-close"  onClick={() => onClickItem(item.passiveId + '')} />
              </div>
            </div>
          })}
        </div>
        <div className="dialog-content">
          {searchItem && searchItem.map((value, index) => {
            console.log("value, index", value, index)
            return <div key={index} className={`filter-result-row ${dataSelect && dataSelect.includes(value.passiveId + '') && 'btn-open'}`}
                        onClick={() => onClickItem(value.passiveId+'')}

            >
              <div className="icon passive-icon">
                <img src="/img/filter-icon/xeno_passiveskill/skill01.png" alt=""/>
              </div>
              <div className="filter-result-cell">
                <div className="label">{value.nameEn}</div>
                <div className="description">{value.description}</div>
              </div>
            </div>
          })}
        </div>
      </div>}
    </div>
  );
};

export default FilterSearchItem;
