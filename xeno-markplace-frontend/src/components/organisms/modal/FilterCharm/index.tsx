import React, {useEffect, useState} from "react";
import {IMarketNFTCharmParams} from "@api/marketNftSearchApi";
import {CHARMParts} from "@constants/CHARMParts";
import FilterOptionAllItem from "@components/atoms/FilterOptionAllItem";
import FilterOptionItem from "@components/atoms/FilterOptionItem";
import SearchCharmSeries from "@components/organisms/market/SearchCharmSeries";
import { useAppDispatch } from "@hook/index";
import { setStopBackScroll } from "@redux/slices/commonSlice";

export interface Props {
  initValue?: IMarketNFTCharmParams;
  onChange: (data: IMarketNFTCharmParams) => void;
  onClickShowFilter: (data: any) => void;
  t:any;
  showFilterCharm: boolean
}

export default function FilterCharm({initValue, onChange, onClickShowFilter, t, showFilterCharm}: Props) {
  const [params, setParams] = useState<IMarketNFTCharmParams>(initValue || {page: 1});
  const [showReality, setShowReality] = useState<boolean>(true);
  const [showParts, setShowParts] = useState<boolean>(true);
  const [showSeries, setShowSeries] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  useEffect(() => {
    setParams(initValue || { page: 1 });
    return () => setParams({ page: 1 });
  }, [initValue]);

  return <>
    <div id="filter-modal" className={`filter-menu ${showFilterCharm? 'status-open': 'status-close'}`}>
      <div className="filter-header">
        <div className="filter-header-item">
          <div className="filter-btn-filter"></div>
          {t('filter.filter')}
        </div>
        <div id="modal-close" className="fm-btn" onClick={() =>{
          onClickShowFilter(false)
          dispatch(setStopBackScroll(false))          
        } }></div>
      </div>
      <div className="dialog-section">
        <div className="filter-title"  onClick={() => setShowReality(!showReality)}>
          <div className="filter-title-item">{t('filter.rarity')}</div>
          <div className="filter-title-item">
            <div className={`filter-btn-allow ${!showReality && 'is-menu-active'}`}></div>
          </div>
        </div>
        {(showReality || (params.rarity && params.rarity.length > 0)) && <div id="filter-content-1" className="filter-grid">
          <FilterOptionAllItem params={params.rarity || []}
                               onClickItem={data => {
                                 setParams(prevState => ({...prevState, rarity: data}))
                               }}
                               allData={['3', '4', '5']}
          />
          <FilterOptionItem params={params.rarity || []}
                            onClickItem={data => {
                              if (params.rarity?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, rarity: [...(prevState.rarity ?? []), data]}))
                              }
                            }}
                            data='5'
                            image={'/img/filter-icon/rarerity/rarity_legendary.png'}
                            label='LEGENDARY'
          />
          <FilterOptionItem params={params.rarity || []}
                            onClickItem={data => {
                              if (params.rarity?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, rarity: [...(prevState.rarity ?? []), data]}))
                              }
                            }}
                            data='4'
                            image={'/img/filter-icon/rarerity/rarity_epic.png'}
                            label='EPIC'
          />

          <FilterOptionItem params={params.rarity || []}
                            onClickItem={data => {
                              if (params.rarity?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, rarity: [...(prevState.rarity ?? []), data]}))
                              }
                            }}
                            data='3'
                            image={'/img/filter-icon/rarerity/rarity_rare.png'}
                            label='RARE'
          />
        </div>}
      </div>
      <div className="dialog-section">
        <div className="filter-title" onClick={() => setShowParts(!showParts)}>
          <div className="filter-title-item">{t('filter.parts')}</div>
          <div className="filter-title-item">
            <div className={`filter-btn-allow ${!showParts && 'is-menu-active'}`}></div>
          </div>
        </div>
        {(showParts || (params.parts && params.parts.length > 0)) &&
          <div id="filter-content-3" className="filter-grid">
            <FilterOptionAllItem params={params.parts || []}
                                 onClickItem={data => {
                                   setParams(prevState => ({...prevState, parts: data}))
                                 }}
                                 allData={['1', '2', '3']}
            />
            <FilterOptionItem params={params.parts || []}
                              onClickItem={data => {
                                if (params.parts?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    parts: [...(prevState.parts ?? [])].filter(clazz => clazz !== data)
                                  }))
                                } else {
                                  setParams(prevState => ({...prevState, parts: [...(prevState.parts ?? []), data]}))
                                }
                              }}
                              data={CHARMParts(t).Bracelet.id}
                              image={'/img/filter-icon/charm/NecklaceIcon.png'}
                              label={CHARMParts(t).Bracelet.code}
            />
            <FilterOptionItem params={params.parts || []}
                              onClickItem={data => {
                                if (params.parts?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    parts: [...(prevState.parts ?? [])].filter(clazz => clazz !== data)
                                  }))
                                } else {
                                  setParams(prevState => ({...prevState, parts: [...(prevState.parts ?? []), data]}))
                                }
                              }}
                              data={CHARMParts(t).Necklace.id}
                              image={'/img/filter-icon/charm/BraceletIcon.png'}
                              label={CHARMParts(t).Necklace.code}
            />
            <FilterOptionItem params={params.parts || []}
                              onClickItem={data => {
                                if (params.parts?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    parts: [...(prevState.parts ?? [])].filter(clazz => clazz !== data)
                                  }))
                                } else {
                                  setParams(prevState => ({...prevState, parts: [...(prevState.parts ?? []), data]}))
                                }
                              }}
                              data={CHARMParts(t).Earrings.id}
                              image={'/img/filter-icon/charm/RingIcon.png'}
                              label={CHARMParts(t).Earrings.code}
            />
          </div>}
      </div>
      <div className="dialog-section">
        <div className="filter-title"  onClick={() => setShowSeries(!showSeries)}>
          <div className="filter-title-item">{t('filter.series')}</div>
          <div className="filter-title-item">
            <div className={`filter-btn-allow ${!showSeries && 'is-menu-active'}`}></div>
          </div>
        </div>
        {(showSeries || (params.series && params.series.length > 0)) &&
          <SearchCharmSeries initValue={params.series || []} onChange={(items) => {
            setParams(prevState => ({
              ...prevState,
              series: items
            }));
          }} />
        }
      </div>
      <div className="dialog-section">
        <div className="filter-footer">
          <button className="btn negative btn-ripple" onClick={() => {
            setParams((prevState) => ({ page: 1, pageSize: prevState.pageSize }));
          }}>{t('filter.clear')}
          </button>
          <button className="btn btn-ripple" onClick={() => {
            document.getElementById(`filter-modal`)?.classList.add("status-close");
            document.getElementById(`filter-modal`)?.classList.remove("status-open");
            onChange(params);
            onClickShowFilter(false)
            dispatch(setStopBackScroll(false))
          }}>{t('filter.search')}
          </button>
        </div>
      </div>
    </div>
  </>;
}
