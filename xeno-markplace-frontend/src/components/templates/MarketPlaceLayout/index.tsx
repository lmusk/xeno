import { memo, Suspense } from "react";
import { Props } from "./type";
import StatusModal from "@components/organisms/modal/StatusModal";
import Head from "next/head";
import Modal from "react-modal";
import Wallet from "@components/organisms/common/Wallet";
import PageLoading from "../../organisms/common/PageLoading";
import styles from "./styles.module.scss";
import Sidebar from "@components/organisms/common/Sidebar";
import Header from "@components/organisms/common/Header";
import Footer from "@components/organisms/common/Footer";
import InitialLoad from "@components/organisms/common/InitialLoad";
import Fincode from "@components/organisms/common/Fincode";
import Loading from "@components/organisms/common/Loading";
import AppModal from "@components/organisms/modal/AppModal";
import { useRouter } from "next/router";

const MarketPlaceLayout = memo(({ children, excludes }: Props) => {
  const router = useRouter();

  Modal.setAppElement("#modals");
  return <>
    <Head>
      <meta charSet="UTF-8" />
      <meta http-equiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>PROJECT XENO | MARKET PLACE</title>
      <meta property="og:type" content="article" />
      <meta property="og:title" content="PROJECT XENO | NFTゲーム" />
      <meta property="og:description" content="NFTゲーム PROJECT XENO" />
      <meta property="og:site_name" content="PROJECT XENO" />
      <meta property="og:image" content="/img/parts/bg/fv.png" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@PROJECTXENO_JP" />
      <meta name="twitter:title" content="PROJECT XENO - 終わりのないNFTプロジェクトが始動..." />
      <meta name="twitter:description"
            content="PROJECT XENOは「GameFi」と「e-Sports」を備えたタクティクスPvPゲームです。私たちは新しい時代のバーチャル空間をグローバルに提供し、新たなエコシステムを創出します。" />
      <meta name="twitter:image" content="https://localhost:8888/img/ogp/twitter.png" />
      <meta name="keywords"
            content="NFT ゲーム, NFT メタバース, NFT games, NFT Metaverse, NFT Drops, NFT worlds, NFT buys, Buy NFT, Sell NFT, Japanese NFT, Digital collectibles , Most popular NFT marketplace, NFT websites, Crypto nft, NFT non-fungible token, Bitcoin, Ethereum" />
    </Head>
    {!router.isReady && <PageLoading />}
    {router.isReady && <>
      <InitialLoad />
      <div className={["app", styles.mainLayout].join(" ")}>
        {!excludes?.header && <Header />}
        {!excludes?.sideBar && <Sidebar />}
        <Suspense fallback={<Loading />}>
          {children}
        </Suspense>
        <Footer />
        <StatusModal />
        <PageLoading />
        <Wallet />
        <Fincode />
        <AppModal />
      </div>
    </>}
  </>;
});
MarketPlaceLayout.displayName = "MarketPlaceLayout";
export default MarketPlaceLayout;
