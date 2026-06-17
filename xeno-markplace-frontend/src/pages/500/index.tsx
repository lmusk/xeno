import Head from 'next/head'
import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import styles from './styles.module.scss'
import { useRouter } from "next/router";
import { useTranslation } from "next-export-i18n";
const NotFound404 = () => {
  const router = useRouter();
  const {t} = useTranslation();
  return (
    <MarketPlaceLayout
    excludes={{
      header: true,
      sideBar:true
    }}>
      <Head>
        <title>404 Not Found</title>
      </Head>
      <div className="mypage-styleguide mypage-common mypage-globals login-out ">
        <div className="container-center-horizontal">
          <section className={styles.not_found__wrap}>
            <div className={styles.not_found}>
              <img className={styles.styles_logo__xDYQL} src="/img/frame-icon/icon_xeno_logo.png"/>
              <h1 className={styles.h1Title}>
                {t("common.page_500_title") || 'このページは存在しません。'}
              </h1>
              <button className="large-btn btn-ripple" onClick={() => router.push("/")}>
                {t("common.page_500_link") || 'TOPページへ戻る'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </MarketPlaceLayout>
  )
}
export default NotFound404
