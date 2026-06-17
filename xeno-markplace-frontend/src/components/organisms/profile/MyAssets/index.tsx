import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@hook/index";
import { useTranslation } from "next-export-i18n";
import { getTokens, selectTokens } from "@redux/slices/tokenSlice";
import TokenWithdraw from "@components/organisms/modal/TokenWithdraw";
import TokenBuy from "@components/organisms/modal/TokenBuy";
import { formatPointAmount } from "@constants/utils";
import { IToken, ITokenTransaction, ITokenTransactionPageRequest, userTokenApi } from "@api/userTokenApi";
import { ReduxState, InitialState } from "@api/common";

const MyAssets = () => {
  const { data: tokens } = useAppSelector(selectTokens)
  const dispatch = useAppDispatch();
  const [modalIsOpenTokenWithdraw, setIsOpenTokenWithdraw] = useState(false);
  const [modalIsOpenTokenBuy, setIsOpenTokenBuy] = useState(false);
  const [isGXEActive, setGXEActive] = useState(false);
  const [isUXEActive, setUXEActive] = useState(false);

  const { t } = useTranslation()
  const refGcoin = useRef<HTMLDivElement | null>(null)
  const refUcoin = useRef<HTMLDivElement | null>(null)

  const tokenGXE = tokens?.find(item => item.id === 1);
  const tokenUXE = tokens?.find(item => item.id === 2);

  const [canMakeRequest, setCanMakeRequest] = useState(true);

  useEffect(() => { 
    if (!canMakeRequest) {
      // Set a timeout to re-enable requests after 5 minutes
      const timeout = setTimeout(() => {
        setCanMakeRequest(true);
      }, 5 * 60 * 1000); // 5 minutes in milliseconds
      
      // Clean up the timeout when the component unmounts
      return () => clearTimeout(timeout);
    }
  }, [canMakeRequest]);

  const handleClick = () => {
    if (canMakeRequest) {
      setCanMakeRequest(false);
      dispatch(getTokens());
    }
  };



  return <>
    <div className="gxep-uxep">
      <div className="gxep-uxep__title-cnt">
        <div className="gxep-uxep__title-cnt--title-box">
          <div className="gxep-uxep__title-cnt--title-box--icon">
            <img className="gxep-uxep__title-cnt--title-box--icon--img"
              src="/img/mypage-pc-tytle-left.png" alt="" />
          </div>
          <h2 className="gxep-uxep__title-cnt--title-box--title-text">{t('myAssets.title')}</h2>
          <div className="gxep-uxep__title-cnt--title-box--icon">
            <img className="gxep-uxep__title-cnt--title-box--icon--img"
              src="/img/mypage-pc-tytle-right.png" alt="" />
          </div>
        </div>
        <div className="gxep-uxep__title-cnt--icon">
          <div className={`status_reload btn-ripple ${!canMakeRequest && 'no-drop'}`} onClick={handleClick}>
            <img src="/img/mypage/arrows-rotate.svg" alt=""/>
          </div>
          <div className="xenop__title-cnt--icon--img-box hoverdown_popup">
            <img className="xenop__title-cnt--icon--img-box--img" src="/img/support/icon_question.svg" alt=""/>
            <p className="support-popup">{t('myAssets.info_pop')}
            </p>
          </div>
        </div>
      </div>

      <div className="gxep-uxep__cnt">
        <div className="gxep-uxep__cnt--table">
          <div className="gxep-uxep__cnt--table--tr">
            <p className="gxep-uxep__cnt--table--tr--td1 table--header"></p>
            <p className="gxep-uxep__cnt--table--tr--td2 table--header">{t("myAssets.balance")} </p>
            <p className="gxep-uxep__cnt--table--tr--td3 table--header">{t("myAssets.withdrawable")}</p>
          </div>

          <div className="gxep-uxep__cnt--table--tr">
            <div className="gxep-uxep__cnt--table--tr--td1">
              <div className="td-icon">
                <img className="td-icon--img" src="/img/point/gxep.png" alt="" />
              </div>
              <p className="td-mycoin--text">{t('myAssets.gxePoint')}</p>
            </div>
            <p>|</p>
            <div className="gxep-uxep__cnt--table--tr--td2">
              <div className="td-mycoin">
                <p className="td-mycoin--count">{formatPointAmount(tokenGXE ? tokenGXE.totalAmount : 0)}</p>
              </div>
            </div>
            <p>|</p>
            <div className="gxep-uxep__cnt--table--tr--td3">
              <div className="td-all-text">
                <div className="td-all-text__main">
                  <p className="td-all-text__main--count">{formatPointAmount(tokenGXE ? tokenGXE.earnAmount : 0)}</p>
                </div>
              </div>
            </div>
            <div className="xenop__title-cnt--icon">
              <div className="xenop__title-cnt--icon--img-box hoverdown_popup">
                <img className="xenop__title-cnt--icon--img-box--img" src="/img/support/icon_info.svg" alt="" />
                <div className="support-popup" ref={refGcoin}>
                  <div className="gxep-uxep__cnt--table--tr--td1">
                    <div className="td-icon">
                      <img className="td-icon--img" src="/img/point/gxep.png" alt="" />
                    </div>
                    <p className="td-mycoin--text">{t('myAssets.gxePoint')}</p>
                  </div>
                  <div>
                    <table>
                      <tbody>
                          <tr>
                            <td>{t('myAssets.creditCard')}</td>
                            <td>:　{formatPointAmount(tokenGXE ? tokenGXE.creditCardBuyAmount : 0)}</td>
                          </tr>
                          <tr>
                            <td>{t('myAssets.crypto')}</td>
                            <td>:　{formatPointAmount(tokenGXE ? tokenGXE.cryptoBuyAmount : 0)}</td>
                          </tr>
                          <tr>
                            <td>{t('myAssets.ios')}</td>
                            <td>:　{formatPointAmount(tokenGXE ? tokenGXE.iosChargeAmount : 0)}</td>
                          </tr>
                          <tr>
                            <td>{t('myAssets.android')}</td>
                            <td>:　{formatPointAmount(tokenGXE ? tokenGXE.androidChargeAmount : 0)}</td>
                          </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="gxep-uxep__cnt--table--tr">
            <div className="gxep-uxep__cnt--table--tr--td1">
              <div className="td-icon">
                <img className="td-icon--img" src="/img/point/uxep.png" alt="" />
              </div>
              <p className="td-mycoin--text">{t('myAssets.uxePoint')}</p>
            </div>
            <p>|</p>
            <div className="gxep-uxep__cnt--table--tr--td2">
              <div className="td-mycoin">
                <p className="td-mycoin--count">{formatPointAmount(tokenUXE ? tokenUXE.totalAmount : 0)}</p>
              </div>
            </div>
            <p>|</p>
            <div className="gxep-uxep__cnt--table--tr--td3">
              <p className="td-all-text__main--count">{formatPointAmount(tokenUXE ? tokenUXE.earnAmount : 0)}</p>
            </div>
            <div className="xenop__title-cnt--icon">
              <div className="xenop__title-cnt--icon--img-box hoverdown_popup">
                <img className="xenop__title-cnt--icon--img-box--img" src="/img/support/icon_info.svg" alt="" />
                <div className="support-popup" ref={refUcoin}>
                  <div className="gxep-uxep__cnt--table--tr--td1">
                    <div className="td-icon">
                      <img className="td-icon--img" src="/img/point/uxep.png" alt="" />
                    </div>
                    <p className="td-mycoin--text">{t('myAssets.uxePoint')}</p>
                  </div>
                  <div>
                    <table>
                      <tbody>
                        <tr>
                          <td>{t('myAssets.creditCard')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.creditCardBuyAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.crypto')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.cryptoBuyAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.ios')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.iosChargeAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.android')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.androidChargeAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.earn')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.earnAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.earnFree')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.earnBonusAmount : 0)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="gxep-uxep__cnt-sp">
        <div className={["gxep-uxep__cnt-sp--cnt gxep-uxep-toggle1", isGXEActive ? "" : "gxep-uxep-none1"].join(" ")}>
          <div className="gxep-uxep__cnt-sp--cnt--back">

            <div className="gxep-uxep--title">
              <div className="inner">
                <div className="gxep-uxep--title--img-box">
                  <img className="gxep-uxep--title--img-box--img" src="/img/point/gxep.png" alt="" />
                </div>
                <div className="gxep-uxep--title--text-box">
                  <p className="gxep-uxep--title--text-box--text">{t('myAssets.gxePoint')}</p>
                </div>
              </div>
              <div className="xenop__title-cnt--icon--img-box hoverdown_popup">
                <img className="xenop__title-cnt--icon--img-box--img" src="/img/support/icon_info.svg" alt="" />
                <div className="support-popup" ref={refGcoin}>
                  <div className="gxep-uxep__cnt--table--tr--td1">
                    <div className="td-icon">
                      <img className="td-icon--img" src="/img/point/gxep.png" alt="" />
                    </div>
                    <p className="td-mycoin--text">{t('myAssets.gxePoint')}</p>
                  </div>
                  <div>
                    <table>
                      <tbody>
                          <tr>
                            <td>{t('myAssets.creditCard')}</td>
                            <td>:　{formatPointAmount(tokenGXE ? tokenGXE.creditCardBuyAmount : 0)}</td>
                          </tr>
                          <tr>
                            <td>{t('myAssets.crypto')}</td>
                            <td>:　{formatPointAmount(tokenGXE ? tokenGXE.cryptoBuyAmount : 0)}</td>
                          </tr>
                          <tr>
                            <td>{t('myAssets.ios')}</td>
                            <td>:　{formatPointAmount(tokenGXE ? tokenGXE.iosChargeAmount : 0)}</td>
                          </tr>
                          <tr>
                            <td>{t('myAssets.android')}</td>
                            <td>:　{formatPointAmount(tokenGXE ? tokenGXE.androidChargeAmount : 0)}</td>
                          </tr>
                        </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="gxep-uxep--contents" style={{ width: '100%' }}>
              <div className="gxep-uxep__cnt-sp--cnt--back--line"></div>
              <div className="gxep-uxep-items">
                <div className="gxep-uxep-items--text-box">
                  <p className="gxep-uxep-items--text-box--text">{t('myAssets.balance')}</p>
                </div>
                <div className="gxep-uxep-items--text-box">
                  <p className="gxep-uxep-items--text-box--text">{formatPointAmount(tokenGXE ? tokenGXE.totalAmount : 0)}</p>
                </div>
              </div>
            </div>

            <div className={["gxep-uxep__cnt-sp--cnt--back--line-all toggleac1", isGXEActive ? "" : "acnone1"].join(" ")}></div>
            <div className={["gxep-uxep-items-all toggleac1", isGXEActive ? "" : "acnone1"].join(" ")}>
              <div className="gxep-uxep-items--text-box">
                <p className="gxep-uxep-items--text-box--text">{t('myAssets.withdrawable')}</p>
              </div>
              <div className="gxep-uxep-items--text-box">
                <p className="gxep-uxep-items--text-box--text">{formatPointAmount(tokenGXE ? tokenGXE.earnAmount : 0)}</p>
              </div>
            </div>
          </div>
          <div className="gxep-uxep__cnt-sp--cnt--arow">
            <div id="arow01" className={["gxep-uxep__cnt-sp--cnt--arow--img-box", isGXEActive ? "active" : ""].join(" ")} onClick={() => { setGXEActive(!isGXEActive) }} >
              <img className="gxep-uxep__cnt-sp--cnt--arow--img-box--img" src="/img/arow-down.png" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="gxep-uxep__cnt-sp">
        <div className={["gxep-uxep__cnt-sp--cnt gxep-uxep-toggle2", isUXEActive ? "" : "gxep-uxep-none2"].join(" ")}>
          <div className="gxep-uxep__cnt-sp--cnt--back">

            <div className="gxep-uxep--title">
              <div className="inner">
                <div className="gxep-uxep--title--img-box">
                  <img className="gxep-uxep--title--img-box--img" src="/img/point/uxep.png" alt="" />
                </div>
                <div className="gxep-uxep--title--text-box">
                  <p className="gxep-uxep--title--text-box--text">{t('myAssets.uxePoint')}</p>
                </div>
              </div>
              <div className="xenop__title-cnt--icon--img-box hoverdown_popup">
                <img className="xenop__title-cnt--icon--img-box--img" src="/img/support/icon_info.svg" alt="" />
                <div className="support-popup" ref={refUcoin}>
                  <div className="gxep-uxep__cnt--table--tr--td1">
                    <div className="td-icon">
                      <img className="td-icon--img" src="/img/point/uxep.png" alt="" />
                    </div>
                    <p className="td-mycoin--text">{t('myAssets.uxePoint')}</p>
                  </div>
                  <div>
                    <table>
                      <tbody>
                        <tr>
                          <td>{t('myAssets.creditCard')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.creditCardBuyAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.crypto')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.cryptoBuyAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.ios')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.iosChargeAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.android')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.androidChargeAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.earn')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.earnAmount : 0)}</td>
                        </tr>
                        <tr>
                          <td>{t('myAssets.earnFree')}</td>
                          <td>:　{formatPointAmount(tokenUXE ? tokenUXE.earnBonusAmount : 0)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="gxep-uxep--contents" style={{ width: '100%' }}>
              <div className="gxep-uxep__cnt-sp--cnt--back--line"></div>
              <div className="gxep-uxep-items">
                <div className="gxep-uxep-items--text-box">
                  <p className="gxep-uxep-items--text-box--text">{t("myAssets.balance")}</p>
                </div>
                <div className="gxep-uxep-items--text-box">
                  <p className="gxep-uxep-items--text-box--text">{formatPointAmount(tokenUXE ? tokenUXE.totalAmount : 0)}</p>
                </div>
              </div>
              <div className={["gxep-uxep__cnt-sp--cnt--back--line-all  toggleac2", isUXEActive ? "" : "acnone2"].join(" ")}></div>
              <div className={["gxep-uxep-items-all  toggleac2", isUXEActive ? "" : "acnone2"].join(" ")}>
                <div className="gxep-uxep-items--text-box">
                  <p className="gxep-uxep-items--text-box--text">{t("myAssets.withdrawable")}</p>
                </div>
                <div className="gxep-uxep-items--text-box">
                  <p className="gxep-uxep-items--text-box--text">{formatPointAmount(tokenUXE ? tokenUXE.earnAmount : 0)}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="gxep-uxep__cnt-sp--cnt--arow">
            <div className={["gxep-uxep__cnt-sp--cnt--arow--img-box", isUXEActive ? "active" : ""].join(" ")} onClick={() => { setUXEActive(!isUXEActive) }} >
              <img className="gxep-uxep__cnt-sp--cnt--arow--img-box--img" src="/img/arow-down.png" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="gxep-uxep__button-cnt">
        <div className="xenop__cnt--buy--button" onClick={() => setIsOpenTokenWithdraw(true)}>
          <img className="xenop__cnt--buy--button--img" src="/img/btn-withdrawal.png" alt="" />
          <p className="xenop__cnt--buy--button--text">{t("myAssets.withdraw")}</p>
          <TokenWithdraw initValue={modalIsOpenTokenWithdraw} onClose={() => setIsOpenTokenWithdraw(false)} />
        </div>
        <div className="xenop__cnt--buy--button" onClick={() => setIsOpenTokenBuy(true)}>
          <img className="xenop__cnt--buy--button--img" src="/img/btn-buy.png" alt="" />
          <p className="xenop__cnt--buy--button--text">{t("myAssets.buy")}</p>
          <TokenBuy initValue={modalIsOpenTokenBuy} onClose={() => setIsOpenTokenBuy(false)} />
        </div>
      </div>
    </div>
  </>
}
export default MyAssets
