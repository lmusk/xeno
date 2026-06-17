import MyPageLayout from "@components/templates/MyPageLayout";
import Histories from "@components/organisms/profile/Histories";

const Page = () => <MyPageLayout>
  <div className="container history-transaction">
    <Histories />
  </div>
</MyPageLayout>;

export default Page;
