import { useRouter } from "next/router";
import MarketNFTDetail from "@components/organisms/market/MarketNFTDetail";
import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";

const Page = () => {
  const router = useRouter();
  const id = router.query.id as string;
  if (!router.query.id) return <></>;

  return <MarketPlaceLayout>
    <div className="container">
      <MarketNFTDetail itemId={id} />
    </div>
  </MarketPlaceLayout>;
};
export default Page;
