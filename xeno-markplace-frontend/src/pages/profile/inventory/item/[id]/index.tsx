import MyPageLayout from "@components/templates/MyPageLayout";
import {useRouter} from "next/router";
import MypageNFT from "../../../../../components/organisms/common/MyPageNFT";
import PageNotFound from "@components/organisms/common/PageNotFound";

const Page = () => {
  const router = useRouter();
  const id = router.query.id as string;

  if (!router.query.id) return <PageNotFound/>;

  return <MyPageLayout>
    <div className="container nft-detail">
      <MypageNFT itemId={id} />
    </div>
  </MyPageLayout>;
};
export default Page;
