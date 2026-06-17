import React, { useEffect, useState } from "react";
import { IMarketNFTArtParams } from "@api/marketNftSearchApi";
import { INFTARTColor, NFTARTColor } from "@constants/NFTARTColor";
import { NFTARTRarity } from "@constants/NFTARTRarity";
import FilterOption from "@components/atoms/FilterOption";
import FilterOptionAll from "@components/atoms/FilterOptionAll";
import { useAppDispatch } from "@hook/index";
import { setStopBackScroll } from "@redux/slices/commonSlice";

export interface Props {
  initValue?: IMarketNFTArtParams;
  onChange: (params: IMarketNFTArtParams) => void;
  onClickShowFilter: (data: any) => void;
  t: any;
  showFilterArt:boolean
}

export default function FilterNFTArt({ initValue, onChange, onClickShowFilter, t, showFilterArt }: Props) {
  const [params, setParams] = useState<IMarketNFTArtParams>(initValue || { page: 1 });
  const [showrarity, setShowrarity] = useState<boolean>(true);
  const [showColorHead, setShowColorHead] = useState<boolean>(false);
  const [showColorFace, setShowColorFace] = useState<boolean>(false);
  const [showColorEye, setShowColorEye] = useState<boolean>(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    setParams(initValue || { page: 1 });
    return () => setParams({ page: 1 });
  }, [initValue]);

  const FilterCell = ({ selectData = [], color, name }: { selectData?: number[], color: INFTARTColor, name: 'head' | 'face' | 'eye' }) => <div
    className={`filter-cell ${color.code.toLowerCase()} ${selectData?.includes(color.id) && `btn-open`}`}
    onClick={() => {
      if (selectData?.includes(color.id)) {
        setParams(prevState => ({
          ...prevState,
          [name]: [...(prevState[name] ?? [])].filter(clazz => clazz !== color.id)
        }));
      } else {
        setParams(prevState => ({ ...prevState, [name]: [...(prevState[name] ?? []), color.id] }));
      }
    }}>
    <div className="dialog-label">{color.code}</div>
  </div>;

  return <>
    <div id="filter-modal" className={`filter-nft filter-menu ${showFilterArt? 'status-open': 'status-close'}`}>
      <div className="filter-header">
        <div className="filter-header-item">
          <div className="filter-btn-filter"></div>
          {t("filter.filter")}
        </div>
        <div className="filter-header filter-header-gap">
          <div id="modal-close" className="fm-btn" onClick={() => {
            onClickShowFilter(false)
            dispatch(setStopBackScroll(false))
            }}></div>
        </div>
      </div>
      <div className="dialog-section">
        <div className="filter-title" onClick={() => setShowrarity(!showrarity)}>
          <div className="filter-title-item">{t("filter.rarity")}</div>
          <div className="filter-title-item">
            <div className={`filter-btn-allow ${!showrarity && "is-menu-active"}`}></div>
          </div>
        </div>
        {(showrarity || (params.rarity && params.rarity.length > 0)) &&
          <div id="filter-content-1" className="filter-grid">
            <FilterOptionAll params={params.rarity || []}
                                 onClickItem={data => {
                                   setParams(prevState => ({ ...prevState, rarity: data }));
                                 }}
                                 allData={Object.entries(NFTARTRarity).filter(([key, value]) => value.id > 0)
                                   .map(([key, value]) => value.id)}
            />
            <FilterOption params={params.rarity || []}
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
                              data={NFTARTRarity.RARE.id}
                              image={"/img/filter-icon/rarerity/rarity_rare.png"}
                              label={NFTARTRarity.RARE.code}
            />
            <FilterOption params={params.rarity || []}
                              onClickItem={data => {
                                if (params.rarity?.includes(data)) {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? [])].filter(clazz => clazz !== data)
                                  }));
                                } else {
                                  setParams(prevState => ({
                                    ...prevState,
                                    rarity: [...(prevState.rarity ?? []), ...[data, NFTARTRarity.NORMAL20.id]]
                                  }));
                                }
                              }}
                              data={NFTARTRarity.NORMAL1.id}
                              image={"/img/filter-icon/rarerity/rarity_normal.png"}
                              label={NFTARTRarity.NORMAL1.code}
            />
          </div>}
      </div>
      <div className="dialog-section">
        <div className="filter-title" onClick={() => setShowColorHead(!showColorHead)}>
          <div className="filter-title-item">COLOR-HEAD</div>
          <div className="filter-title-item">
            <div className={`filter-btn-allow ${!showColorHead && "is-menu-active"}`}></div>
          </div>
        </div>
        {(showColorHead || (params.head && params.head.length > 0)) &&
          <div id="filter-content-2" className="filter-grid3">
            <div className={`filter-cell all ${params.head && params.head.length > 0 && "btn-open"}`} onClick={() => {
              if (params.head && params.head.length > 0) {
                setParams(prevState => ({ ...prevState, head: [] }));
              } else {
                setParams(prevState => ({
                  ...prevState,
                  head: [...(prevState.head ?? [])
                    , ...(Object.entries(NFTARTColor).filter(([key, value]) => value.id > 0)
                      .map(([key, value]) => value.id))]
                }));
              }
            }}>
              <div className="dialog-label">{params.head && params.head.length > 0 ? 'Clear' : 'ALL'}</div>
            </div>
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.RED} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.BLUE} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.GREEN} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.YELLOW} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.ORANGE} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.PURPLE} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.PINK} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.WHITE} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.GRAY} />
            <FilterCell name='head' selectData={params.head} color={NFTARTColor.BLACK} />
          </div>}
      </div>
      <div className="dialog-section">
        <div className="filter-title" onClick={() => setShowColorFace(!showColorFace)}>
          <div className="filter-title-item">COLOR-FACE</div>
          <div className="filter-title-item">
            <div className={`filter-btn-allow ${!showColorFace && "is-menu-active"}`}></div>
          </div>
        </div>
        {(showColorFace || (params.face && params.face.length > 0)) && <div className="filter-grid3">
          <div className={`filter-cell all ${params.face && params.face.length > 0 && "btn-open"}`} onClick={() => {
            if (params.face && params.face.length > 0) {
              setParams(prevState => ({ ...prevState, face: [] }));
            } else {
              setParams(prevState => ({
                ...prevState,
                face: [...(prevState.head ?? [])
                  , ...(Object.entries(NFTARTColor).filter(([key, value]) => value.id > 0)
                    .map(([key, value]) => value.id))]
              }));
            }
          }}>
            <div className="dialog-label">{params.face && params.face.length > 0 ? 'Clear' : 'ALL'}</div>
          </div>
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.RED} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.BLUE} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.GREEN} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.YELLOW} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.ORANGE} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.PURPLE} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.PINK} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.WHITE} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.GRAY} />
          <FilterCell name='face' selectData={params.face} color={NFTARTColor.BLACK} />
        </div>}
      </div>
      <div className="dialog-section">
        <div className="filter-title" onClick={() => setShowColorEye(!showColorEye)}>
          <div className="filter-title-item">COLOR-EYE</div>
          <div className="filter-title-item">
            <div className={`filter-btn-allow ${!showColorEye && "is-menu-active"}`}></div>
          </div>
        </div>
        {(showColorEye || (params.eye && params.eye.length > 0)) && <div id="filter-content-4" className="filter-grid3">
          <div className={`filter-cell all ${params.eye && params.eye.length > 0 && "btn-open"}`} onClick={() => {
            if (params.eye && params.eye.length > 0) {
              setParams(prevState => ({ ...prevState, eye: [] }));
            } else {
              setParams(prevState => ({
                ...prevState,
                eye: [...(prevState.head ?? [])
                  , ...(Object.entries(NFTARTColor).filter(([key, value]) => value.id > 0)
                    .map(([key, value]) => value.id))]
              }));
            }
          }}>
            <div className="dialog-label">{params.eye && params.eye.length > 0 ? 'Clear' : 'ALL'}</div>
          </div>
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.RED} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.BLUE} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.GREEN} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.YELLOW} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.ORANGE} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.PURPLE} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.PINK} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.WHITE} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.GRAY} />
          <FilterCell name='eye' selectData={params.eye} color={NFTARTColor.BLACK} />
        </div>}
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
            dispatch(setStopBackScroll(false))
            onChange(params);
            onClickShowFilter(false);
          }}>{t("filter.search")}
          </button>
        </div>
      </div>
    </div>
  </>;
}
