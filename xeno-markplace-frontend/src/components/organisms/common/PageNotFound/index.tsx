import styles from './styles.module.scss'
import { useRouter } from "next/router";
import { useTranslation } from "next-export-i18n";

const PageNotFound = () => {
  const router = useRouter();
  const {t} = useTranslation();
  return (
    <div className="container-center-horizontal">
      <section className={styles.not_found__wrap}>
        <div className={styles.not_found}>
          <img className={styles.styles_logo__xDYQL} src="/img/frame-icon/icon_xeno_logo.png"/>
          <h1 className={styles.h1Title}>
            {t("common.page_404_title") || 'このページは存在しません。'}
          </h1>
          <button className="large-btn btn-ripple" onClick={() => router.push("/")}>{t("common.page_404_link") || 'TOPページへ戻る'}</button>
        </div>
      </section>
    </div>
  )
}
export default PageNotFound
