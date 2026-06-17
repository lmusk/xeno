import Head from 'next/head'
import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import { useRouter } from "next/router";
import { useTranslation } from "next-export-i18n";
import PageNotFound from "@components/organisms/common/PageNotFound";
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
      <PageNotFound/>
    </MarketPlaceLayout>
  )
}
export default NotFound404
