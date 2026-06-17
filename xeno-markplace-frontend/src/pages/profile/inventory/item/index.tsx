import MypageNFT from "@components/organisms/common/MyPageNFT";
import MyPageLayout from "@components/templates/MyPageLayout";
import { useRouter } from "next/router";
import PageNotFound from "@components/organisms/common/PageNotFound";
import { useEffect } from "react";

const Page = () => {
  const router = useRouter();
  if (!router.query.nft_type_id && !router.query.reference_id) return <PageNotFound/>;

  return <MyPageLayout>
    <div className="container nft-detail">
      <MypageNFT nftTypeId={Number(router.query.nft_type_id as string)}
                 referenceId={Number(router.query.reference_id as string)} />
    </div>
  </MyPageLayout>;
};
export default Page;
