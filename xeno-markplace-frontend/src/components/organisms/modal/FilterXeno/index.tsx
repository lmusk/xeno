import React, {useEffect, useState} from "react";
import {IMarketNFTCharacterParams} from "@api/marketNftSearchApi";
import {SpecialCollaboration} from "@constants/XENOSpecialCollaboration";
import FilterOptionItem from "@components/atoms/FilterOptionItem";
import FilterOptionAllItem from "@components/atoms/FilterOptionAllItem";
import SearchXenoPassiveSkill from "@components/organisms/market/SearchXenoPassiveSkill";
import SearchXenoSpecialSkill from "@components/organisms/market/SearchXenoSpecialSkill";
import {handleNumberOnlyInputNotDot} from "../../../../constants/utils";
import { useAppDispatch } from "@hook/index";
import { setStopBackScroll } from "@redux/slices/commonSlice"; 

export interface Props {
  initValue?: IMarketNFTCharacterParams;
  onChange: (data: IMarketNFTCharacterParams) => void;
  onClickShowFilter: (data: any) => void;
  t: any;
  showFilter: boolean
}

export default function FilterXeno({ initValue, onChange, onClickShowFilter, t, showFilter }: Props) {
  const [params, setParams] = useState<IMarketNFTCharacterParams>(initValue || { page: 1 });
  const [showClass, setShowClass] = useState<boolean>(true);
  const [showRarity, setShowRarity] = useState<boolean>(true);
  const [showSpecialCollaboration, setShowSpecialCollaboration] = useState<boolean>(false);
  const [showBreakingDownCollaboration, setShowBreakingDownCollaboration] = useState<boolean>(false);  
  const [showLevel, setShowLevel] = useState<boolean>(false);
  const [showEarLv, setShowEarLv] = useState<boolean>(false);
  const [showSkillLevel, setShowSkillLevel] = useState<boolean>(false);
  const [showSpecialSkill, setShowSpecialSkill] = useState<boolean>(false);
  const [showPassiveSkill, setShowPassiveSkill] = useState<boolean>(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    setParams(initValue || { page: 1 });
    return () => setParams({ page: 1 });
  }, [initValue]);

  useEffect(() => {
    return () => console.log("FilterXeno Closed");
  }, []);

  return <>
    <div id="filter-modal" className={`filter-menu ${showFilter? 'status-open': 'status-close'}`}>
      <div className="filter-header">
        <div className="filter-header-item">
          <div className="filter-btn-filter"></div>
          {t("filter.filter")}
        </div>
        <div className="fm-btn" onClick={() => {
          onClickShowFilter(false)
          dispatch(setStopBackScroll(false))          
          }}>
          
        </div>
      </div>
      <div className="dialog-content">
        <div className="dialog-section">
          <div className="filter-title" onClick={() => setShowClass(!showClass)}>
            <div className="filter-title-item">{t("filter.class")}</div>
            <div className="filter-title-item">
              <div className={`filter-btn-allow ${!showClass && "is-menu-active"}`}></div>
            </div>
          </div>
          {(showClass || (params.class && params.class.length > 0)) && <div className="filter-grid">
            <FilterOptionItem params={params.class || []}
                              onClickItem={data => {
                                if (params.class?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({ ...prevState, class: [...(prevState.class ?? []), data] }));
                                }
                              }}
                              data={"2"}
                              image={"/img/filter-icon/xeno_class/icon_class_breaker.png"}
                              label="BREAKER"
            />

            <FilterOptionItem params={params.class || []}
                              onClickItem={data => {
                                if (params.class?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({ ...prevState, class: [...(prevState.class ?? []), data] }));
                                }

                              }}
                              data={"3"}
                              image={"/img/filter-icon/xeno_class/icon_class_guardian.png"}
                              label="GUARDIAN"
            />

            <FilterOptionItem params={params.class || []}
                              onClickItem={data => {
                                if (params.class?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({ ...prevState, class: [...(prevState.class ?? []), data] }));
                                }
                              }}
                              data={"1"}
                              image={"/img/filter-icon/xeno_class/icon_class_samurai.png"}
                              label="SAMURAI"
            />

            <FilterOptionItem params={params.class || []}
                              onClickItem={data => {
                                if (params.class?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({ ...prevState, class: [...(prevState.class ?? []), data] }));
                                }
                              }}
                              data={"4"}
                              image={"/img/filter-icon/xeno_class/icon_class_psychic.png"}
                              label="PSYCHIC"
            />

            <FilterOptionItem params={params.class || []}
                              onClickItem={data => {
                                if (params.class?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({ ...prevState, class: [...(prevState.class ?? []), data] }));
                                }
                              }}
                              data={"5"}
                              image={"/img/filter-icon/xeno_class/icon_class_ninja.png"}
                              label="NINJA"
            />

            <FilterOptionItem params={params.class || []}
                              onClickItem={data => {
                                if (params.class?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    class: [...(prevState.class ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({ ...prevState, class: [...(prevState.class ?? []), data] }));
                                }
                              }}
                              data={"6"}
                              image={"/img/filter-icon/xeno_class/icon_class_grappler.png"}
                              label="GRAPPLER"
            />
          </div>}
        </div>
        <div className="dialog-section">
          <div className="filter-title" onClick={() => setShowRarity(!showRarity)}>
            <div className="filter-title-item">{t("filter.rarity")}</div>
            <div className="filter-title-item">
              <div className={`filter-btn-allow ${!showRarity && "is-menu-active"}`}></div>
            </div>
          </div>

          {showRarity  && <div className="filter-grid">
            <FilterOptionAllItem params={params.rarity || []}
                                 onClickItem={data => {
                                   setParams(prevState => ({ ...prevState, rarity: data }));
                                 }}
                                 allData={["15", "14", "13", "12", "11", "1", "20", "21"]}
            />
            <FilterOptionItem params={params.rarity || []}
                              onClickItem={data => {
                                if (params.rarity?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data && clazz !== "21")
                                  }));
                                } else {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? []), ...[data, "21"]]
                                  }));
                                }
                              }}
                              data={"1"}
                              image={"/img/filter-icon/xeno_rare/xeno.png"}
                              label="XENO"
            />
            <FilterOptionItem params={params.rarity || []}
                              onClickItem={data => {
                                if (params.rarity?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? []), data]
                                  }));
                                }
                              }}
                              data={"15"}
                              image={"/img/filter-icon/xeno_rare/g5.png"}
                              label="FIFTH"
            />
            <FilterOptionItem params={params.rarity || []}
                              onClickItem={data => {
                                if (params.rarity?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? []), data]
                                  }));
                                }
                              }}
                              data={"14"}
                              image={"/img/filter-icon/xeno_rare/g4.png"}
                              label="FOURTH"
            />
            <FilterOptionItem params={params.rarity || []}
                              onClickItem={data => {
                                if (params.rarity?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? []), data]
                                  }));
                                }
                              }}
                              data={"13"}
                              image={"/img/filter-icon/xeno_rare/g3.png"}
                              label="THIRD"
            />
            <FilterOptionItem params={params && params.rarity || []}
                              onClickItem={data => {
                                if (params.rarity?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? []), data]
                                  }));
                                }
                              }}
                              data={"12"}
                              image={"/img/filter-icon/xeno_rare/g2.png"}
                              label="SECOND"
            />
            <FilterOptionItem params={params.rarity || []}
                              onClickItem={data => {
                                if (params.rarity?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data && clazz !== "20")
                                  }));
                                } else {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? []), ...[data, "20"]]
                                  }));
                                }
                              }}
                              data={"11"}
                              image={"/img/filter-icon/xeno_rare/g1.png"}
                              label="FIRST"
            />
          </div>}
        </div>
        <div className="dialog-section">
          <div className="filter-title" onClick={() => setShowSpecialCollaboration(!showSpecialCollaboration)}>
            <div className="filter-title-item">{t("filter.specialCollaboration")}</div>
            <div className="filter-title-item">
              <div className={`filter-btn-allow ${!showSpecialCollaboration && "is-menu-active"}`}></div>
            </div>
          </div>
          {(showSpecialCollaboration || (params.specialCollaboration && params.specialCollaboration.length > 0)) &&
            <div className="filter-grid">
              <FilterOptionAllItem params={params.specialCollaboration || []}
                                   onClickItem={data => {
                                     setParams(prevState => ({ ...prevState, specialCollaboration: data }));
                                   }}
                                   allData={["5", "4", "3", "2"]}
              />
              <FilterOptionItem params={params.specialCollaboration || []}
                                onClickItem={data => {
                                  if (params.specialCollaboration?.includes(data)) {
                                    setParams(prevState => ({
                                      ...prevState,
                                      specialCollaboration: [...(prevState.specialCollaboration ?? [])].filter(clazz => clazz !== data)
                                    }));
                                  } else {
                                    setParams(prevState => ({
                                      ...prevState,
                                      specialCollaboration: [...(prevState.specialCollaboration ?? []), data]
                                    }));
                                  }
                                }}
                                data={SpecialCollaboration(t).Hikaru.id}
                                image={"/img/filter-icon/collaboration/icon_hikaru_01_1_006.png"}
                                label={SpecialCollaboration(t).Hikaru.code}
              />
              <FilterOptionItem params={params.specialCollaboration || []}
                                onClickItem={data => {
                                  if (params.specialCollaboration?.includes(data)) {
                                    setParams(prevState => ({
                                      ...prevState,
                                      specialCollaboration: [...(prevState.specialCollaboration ?? [])].filter(clazz => clazz !== data)
                                    }));
                                  } else {
                                    setParams(prevState => ({
                                      ...prevState,
                                      specialCollaboration: [...(prevState.specialCollaboration ?? []), data]
                                    }));
                                  }
                                }}
                                data={SpecialCollaboration(t).Mayweather.id}
                                image={"/img/filter-icon/collaboration/icon_mayweather_01_1_006.png"}
                                label={SpecialCollaboration(t).Mayweather.code}
              />
              <FilterOptionItem params={params.specialCollaboration || []}
                                onClickItem={data => {
                                  if (params.specialCollaboration?.includes(data)) {
                                    setParams(prevState => ({
                                      ...prevState,
                                      specialCollaboration: [...(prevState.specialCollaboration ?? [])].filter(clazz => clazz !== data)
                                    }));
                                  } else {
                                    setParams(prevState => ({
                                      ...prevState,
                                      specialCollaboration: [...(prevState.specialCollaboration ?? []), data]
                                    }));
                                  }
                                }}
                                data={SpecialCollaboration(t).AnniePacquiao.id}
                                image={"/img/filter-icon/collaboration/icon_MP_01_1_006.png"}
                                label={SpecialCollaboration(t).AnniePacquiao.code}
              />
              <FilterOptionItem params={params.specialCollaboration || []}
                                onClickItem={data => {
                                  if (params.specialCollaboration?.includes(data)) {
                                    setParams(prevState => ({
                                      ...prevState,
                                      specialCollaboration: [...(prevState.specialCollaboration ?? [])].filter(clazz => clazz !== data)
                                    }));
                                  } else {
                                    setParams(prevState => ({
                                      ...prevState,
                                      specialCollaboration: [...(prevState.specialCollaboration ?? []), data]
                                    }));
                                  }
                                }}
                                data={SpecialCollaboration(t).BreakingDown.id}
                                image={"/img/filter-icon/collaboration/icon_iida.png"}
                                label={SpecialCollaboration(t).BreakingDown.code}
              />
            </div>}
        </div>        
        <div className="dialog-section">
          <div className="filter-title" onClick={() => setShowLevel(!showLevel)}>
            <div className="filter-title-item">{t("filter.level")}</div>
            <div className="filter-title-item">
              <div className={`filter-btn-allow ${!showLevel && "is-menu-active"}`}></div>
            </div>
          </div>
          {(showLevel || (params.levelMin || 0) > 0 || (params.levelMax || 0) > 0) && <div>
            {/*<div className="dialog-row">*/}
            {/*  <div className="range-slider">*/}
            {/*    <input type="range" min="0" max="100" step="1"*/}
            {/*           onChange={(e) => setParams(prevState => ({ ...prevState, levelMin: Number(e.target.value) }))} />*/}
            {/*    <input type="range" min="0" max="100" step="1"*/}
            {/*           onChange={(e) => setParams(prevState => ({ ...prevState, levelMax: Number(e.target.value) }))} />*/}
            {/*  </div>*/}
            {/*</div>*/}
            <div className="dialog-row">
              <input type="number" className="filter-input" value={params.levelMin || ''} min={1} onKeyDown={handleNumberOnlyInputNotDot}
                     onChange={(e) => {
                       setParams(prevState => ({ ...prevState, levelMin: Number(e.target.value) === 0 ? undefined : Number(e.target.value) }))
                     }} />
              <div className="dialog-line"></div>
              <input type="number" className="filter-input" value={params.levelMax || ''} min={1} onKeyDown={handleNumberOnlyInputNotDot}
                     onChange={(e) => setParams(prevState => ({ ...prevState, levelMax: Number(e.target.value) === 0 ? undefined : Number(e.target.value) }))} />
            </div>
          </div>}
        </div>
        <div className="dialog-section">
          <div className="filter-title" onClick={() => setShowEarLv(!showEarLv)}>
            <div className="filter-title-item">{t("mypageNFTCharacter.earnlv")}</div>
            <div className="filter-title-item">
              <div className={`filter-btn-allow ${!showEarLv && "is-menu-active"}`}></div>
            </div>
          </div>
          {(showEarLv || (params.earnLevelMin || 0) > 0 || (params.earnLevelMax || 0) > 0)
            && <div>
              <div className="dialog-row">
                <input type="number" className="filter-input" value={params.earnLevelMin || ''} min={1} onKeyDown={handleNumberOnlyInputNotDot}
                       onChange={(e) => setParams(prevState => ({ ...prevState, earnLevelMin: Number(e.target.value) === 0 ? undefined : Number(e.target.value) }))} />
                <div className="dialog-line"></div>
                <input type="number" className="filter-input" value={params.earnLevelMax || ''} min={1} onKeyDown={handleNumberOnlyInputNotDot}
                       onChange={(e) => setParams(prevState => ({ ...prevState, earnLevelMax: Number(e.target.value) === 0 ? undefined : Number(e.target.value) }))} />
              </div>
            </div>}
        </div>
        <div className="dialog-section filter-support-selecter">
          <div className="filter-title" onClick={() => setShowSpecialSkill(!showSpecialSkill)}>
            <div className="filter-title-item">{t("filter.specialSkill")}</div>
            <div className="filter-title-item">
              <div className={`filter-btn-allow ${!showSpecialSkill && "is-menu-active"}`}></div>
            </div>
          </div>
          {(showSpecialSkill || (params.levelMin || 0) > 0 || (params.levelMax || 0) > 0) && <div>
            <div className="label">
              {t("filter.level")}
            </div>
            <div className="dialog-row">
              <input type="number" className="filter-input" value={params.specialSkillLevelMin || ''} min={1} onKeyDown={handleNumberOnlyInputNotDot}
                     onChange={(e) => {
                       setParams(prevState => ({ ...prevState, specialSkillLevelMin: Number(e.target.value) === 0 ? undefined : Number(e.target.value) }))
                     }} />
              <div className="dialog-line"></div>
              <input type="number" className="filter-input" value={params.specialSkillLevelMax || ''} min={1} onKeyDown={handleNumberOnlyInputNotDot}
                     onChange={(e) => setParams(prevState => ({ ...prevState, specialSkillLevelMax: Number(e.target.value) === 0 ? undefined : Number(e.target.value) }))} />
            </div>
          </div>}
          {(showSpecialSkill || (params.specialSkill && params.specialSkill?.length > 0)) &&
            <SearchXenoSpecialSkill initValue={params.specialSkill || []} xenoClass={params.class} onChange={(items) => {
              setParams(prevState => ({
                ...prevState,
                specialSkill: items
              }));
            }}/>
          }

        </div>
        <div className="dialog-section filter-support-selecter">
          <div className="filter-title" onClick={() => setShowPassiveSkill(!showPassiveSkill)}>
            <div className="filter-title-item">{t("filter.passiveSkill")}</div>
            <div className="filter-title-item">
              <div className={`filter-btn-allow ${(!showPassiveSkill || params.passiveSkill) && "is-menu-active"}`}></div>
            </div>
          </div>
          {(showPassiveSkill || (params.levelMin || 0) > 0 || (params.levelMax || 0) > 0) && <div>            
            <div className="label">
              {t("filter.level")}
            </div>
            <div className="dialog-row">
              <input type="number" className="filter-input" value={params.passiveSkillLevelMin || ''} min={1} onKeyDown={handleNumberOnlyInputNotDot}
                     onChange={(e) => {
                       setParams(prevState => ({ ...prevState, passiveSkillLevelMin: Number(e.target.value) === 0 ? undefined : Number(e.target.value) }))
                     }} />
              <div className="dialog-line"></div>
              <input type="number" className="filter-input" value={params.passiveSkillLevelMax || ''} min={1} onKeyDown={handleNumberOnlyInputNotDot}
                     onChange={(e) => setParams(prevState => ({ ...prevState, passiveSkillLevelMax: Number(e.target.value) === 0 ? undefined : Number(e.target.value) }))} />
            </div>
          </div>}
          {(showPassiveSkill || (params.passiveSkill?.length || 0) > 0) &&
            <SearchXenoPassiveSkill
              initValue={params.passiveSkill || []}
              onChange={(items) => {
                setParams(prevState => ({
                  ...prevState,
                  passiveSkill: items
                }));
              }}
            />
          }
        </div>

      </div>
      <div className="dialog-section">
        <div className="filter-footer">
          <button className="btn negative btn-ripple" onClick={() => {
            setParams((prevState) => ({ page: 1, pageSize: prevState.pageSize }));
          }}>{t("filter.clear")}
          </button>
          <button className="btn btn-ripple" onClick={() => {
            document.getElementById(`filter-modal`)?.classList.add("status-close");
            document.getElementById(`filter-modal`)?.classList.remove("status-open");
            onChange(params);
            dispatch(setStopBackScroll(false))
            onClickShowFilter(false);
          }}>{t("filter.search")}
          </button>
        </div>
      </div>
    </div>

  </>;
}
