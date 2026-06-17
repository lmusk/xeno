import React, {useEffect, useState} from "react";
import {IMarketNFTWeaponParams} from "@api/marketNftSearchApi";
import {WEAPONRarity} from "@constants/WEAPONRarity";
import FilterOptionItem from "@components/atoms/FilterOptionItem";
import FilterOptionAllItem from "@components/atoms/FilterOptionAllItem";
import SearchWeaponSkill from "@components/organisms/market/SearchWeaponSkill";
import { useAppDispatch } from "@hook/index";
import { setStopBackScroll } from "@redux/slices/commonSlice";

export interface Props {
  initValue?: IMarketNFTWeaponParams;
  onChange: (data: IMarketNFTWeaponParams) => void;
  onClickShowFilter: (data: any) => void;
  t: any;
  showFilterWeapon: boolean
}

export default function FilterWeapon({initValue, onChange, onClickShowFilter, t, showFilterWeapon}: Props) {
  const [params, setParams] = useState<IMarketNFTWeaponParams>(initValue || {page: 1});
  const [showRarity, setShowRarity] = useState<boolean>(true);
  const [showClass, setShowClass] = useState<boolean>(true);
  const [showSkillCard, setShowSkillCard] = useState<boolean>(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    setParams(initValue || { page: 1 });
    return () => setParams({ page: 1 });
  }, [initValue]);

  return <>
  <div id="filter-modal" className={`filter-menu ${showFilterWeapon? 'status-open': 'status-close'}`}>
    <div className="filter-header">
      <div className="filter-header-item">
        <div className="filter-btn-filter"></div>
        {t('filter.filter')}
      </div>
      <div id="modal-close" className="fm-btn" onClick={() => {
        onClickShowFilter(false)
        dispatch(setStopBackScroll(false))
        }}></div>
    </div>
    <div className="dialog-content">
      <div className="dialog-section">
        <div className="filter-title" onClick={() => setShowClass(!showClass)}>
          <div className="filter-title-item">{t('filter.class')}</div>
          <div className="filter-title-item">
            <div className={`filter-btn-allow ${!showClass && 'is-menu-active'}`}></div>
          </div>
        </div>
        {(showClass || (params.class && params.class.length >0)) && <div id="filter-content-1" className="filter-grid">
          <FilterOptionItem params={params.class || []}
                            onClickItem={data => {
                              if (params.class?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, class: [...(prevState.class ?? []), data]}))
                              }
                            }}
                            data={'2'}
                            image={'/img/filter-icon/xeno_class/icon_class_breaker.png'}
                            label='BREAKER'
          />
          <FilterOptionItem params={params.class || []}
                            onClickItem={data => {
                              if (params.class?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, class: [...(prevState.class ?? []), data]}))
                              }

                            }}
                            data={'3'}
                            image={'/img/filter-icon/xeno_class/icon_class_guardian.png'}
                            label='GUARDIAN'
          />
          <FilterOptionItem params={params.class || []}
                            onClickItem={data => {
                              if (params.class?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, class: [...(prevState.class ?? []), data]}))
                              }
                            }}
                            data={'1'}
                            image={'/img/filter-icon/xeno_class/icon_class_samurai.png'}
                            label='SAMURAI'
          />

          <FilterOptionItem params={params.class || []}
                            onClickItem={data => {
                              if (params.class?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, class: [...(prevState.class ?? []), data]}))
                              }
                            }}
                            data={'4'}
                            image={'/img/filter-icon/xeno_class/icon_class_psychic.png'}
                            label='PSYCHIC'
          />

          <FilterOptionItem params={params.class || []}
                            onClickItem={data => {
                              if (params.class?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, class: [...(prevState.class ?? []), data]}))
                              }
                            }}
                            data={'5'}
                            image={'/img/filter-icon/xeno_class/icon_class_ninja.png'}
                            label='NINJA'
          />

          <FilterOptionItem params={params.class || []}
                            onClickItem={data => {
                              if (params.class?.includes(data)) {
                                setParams(prevState => ({
                                  ...prevState,
                                  class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                }))
                              } else {
                                setParams(prevState => ({...prevState, class: [...(prevState.class ?? []), data]}))
                              }
                            }}
                            data={'6'}
                            image={'/img/filter-icon/xeno_class/icon_class_grappler.png'}
                            label='GRAPPLER'
          />
        </div>}
      </div>
    </div>
    <div className="dialog-section">
      <div className="filter-title" onClick={() => setShowRarity(!showRarity)}>
        <div className="filter-title-item">{t('filter.rarity')}</div>
        <div className="filter-title-item">
          <div className={`filter-btn-allow ${!showRarity && 'is-menu-active'}`}></div>
        </div>
      </div>
      {(showRarity || (params.rarity && params.rarity.length >0)) && <div className="filter-grid">
        <FilterOptionAllItem params={params.rarity || []}
                             onClickItem={data => {
                               setParams(prevState => ({...prevState, rarity: data}))
                             }}
                             allData={['5', '4', '3']}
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
                          data={WEAPONRarity.Legendary.id.toString()}
                          image={'/img/filter-icon/rarerity/rarity_legendary.png'}
                          label={WEAPONRarity.Legendary.code}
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
                          data={WEAPONRarity.EPIC.id.toString()}
                          image={'/img/filter-icon/rarerity/rarity_epic.png'}
                          label={WEAPONRarity.EPIC.code}
        />
        <FilterOptionItem params={params.rarity || []}
                          onClickItem={data => {
                            // setParams(prevState => ({...prevState, rarity: [...(prevState.rarity ?? []), ...data]}))
                            if (params.rarity?.includes(data)) {
                              setParams(prevState => ({
                                ...prevState,
                                rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                              }))
                            } else {
                              setParams(prevState => ({...prevState, rarity: [...(prevState.rarity ?? []), data]}))
                            }
                          }}
                          data={WEAPONRarity.RARE.id.toString()}
                          image={'/img/filter-icon/rarerity/rarity_rare.png'}
                          label={WEAPONRarity.RARE.code}
        />
      </div>}
    </div>
    <div className="dialog-section">
      <div className="filter-title" onClick={() => setShowSkillCard(!showSkillCard)}>
        <div className="filter-title-item">{t('filter.skillCard')}</div>
        <div className="filter-title-item">
          <div className={`filter-btn-allow ${!showSkillCard && 'is-menu-active'}`}></div>
        </div>
      </div>
      {(showSkillCard || (params.effect && params.effect?.length > 0)) &&
        <SearchWeaponSkill initValue={params.effect || []} onChange={(items) => {
          setParams(prevState => ({
            ...prevState,
            effect: items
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
          dispatch(setStopBackScroll(false))
          onClickShowFilter(false)
        }}>{t('filter.search')}
        </button>
      </div>
    </div>
  </div>
</>;
}
