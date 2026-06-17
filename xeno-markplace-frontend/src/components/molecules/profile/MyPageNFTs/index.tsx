import {memo, useState} from "react"
import Script from "next/script"

const MyPageNFTs = memo(() => {
  const [isShowModalReceive, setIsShowModalReceive] = useState<boolean>(false);

  const receive = async (isShowModal: any) => {
    try {
      setIsShowModalReceive(isShowModal);
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <Script src="/swiper.js" strategy={'lazyOnload'}/>
      <section className="currency-list">
        <div className="currency-swiper">
          <ul className="swiper-wrapper">
            <li className="swiper-slide swiper-slide-active">
              <div className="currency__card --gxe">
                <div className="currency__card__header">
                  <div className="currency__card__coin-logo">
                    <object data="/img/parts/icon/XENO.svg" type="image/svg+xml"></object>
                  </div>
                </div>
                <div className="currency__footer">
                  <div className="currency__card__info">
                    <h3 className="currency__title">Governance Token</h3>
                    <span className="currency__price">000.000</span>
                    <span className="currency__brand">GXE</span>
                  </div>

                  <div className="currency__button">
                    <button className="currency-button --recieve" onClick={receive}>
                      <span>Recieve</span>
                    </button>
                    <button className="currency-button --send">
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="swiper-slide">
              <div className="currency__card --ut">
                <div className="currency__card__header">
                  <div className="currency__card__coin-logo">
                    <object data="/img/parts/icon/XENO.svg" type="image/svg+xml"></object>
                  </div>
                </div>
                <div className="currency__footer">
                  <div className="currency__card__info">
                    <h3 className="currency__title">UTILITY Token</h3>
                    <span className="currency__price">000.000</span>
                    <span className="currency__brand">UXE</span>
                  </div>

                  <div className="currency__button">
                    <button className="currency-button --recieve">
                      <span>Recieve</span>
                    </button>
                    <button className="currency-button --send">
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="swiper-slide">
              <div className="currency__card --eth">
                <div className="currency__card__header">
                  <div className="currency__card__coin-logo">
                    <object data="/img/parts/icon/cryptocurrency/ETH.svg"
                            type="image/svg+xml"></object>
                  </div>
                </div>
                <div className="currency__footer">
                  <div className="currency__card__info">
                    <h3 className="currency__title">Ethereum</h3>
                    <span className="currency__price">000.000</span>
                    <span className="currency__brand">ETH</span>
                  </div>

                  <div className="currency__button">
                    <button className="currency-button --recieve">
                      <span>Recieve</span>
                    </button>
                    <button className="currency-button --send">
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              </div>
            </li>
            <li className="swiper-slide">
              <div className="currency__card --bnb">
                <div className="currency__card__header">
                  <div className="currency__card__coin-logo">
                    <object data="/img/parts/icon/cryptocurrency/BNB.svg"
                            type="image/svg+xml"></object>
                  </div>
                </div>
                <div className="currency__footer">
                  <div className="currency__card__info">
                    <h3 className="currency__title">Binance Coin</h3>
                    <span className="currency__price">000.000</span>
                    <span className="currency__brand">BNB</span>
                  </div>

                  <div className="currency__button">
                    <button className="currency-button --recieve" onClick={receive}>
                      <span>Recieve</span>
                    </button>
                    <button className="currency-button --send">
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              </div>
            </li>
          </ul>
          <div className="swiper-pagination"></div>
          <div className="swiper-button-prev"></div>
          <div className="swiper-button-next"></div>
        </div>
      </section>
    </>
  )
})
MyPageNFTs.displayName = 'MyPageNFTs'
export default MyPageNFTs
