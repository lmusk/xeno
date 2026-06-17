import MyPageLayout from "@components/templates/MyPageLayout";
import Settings from "@components/organisms/profile/Settings";

const Page = () => <MyPageLayout>
  <div className="container mypage-account">
    <Settings />
  </div>
</MyPageLayout>;

export default Page;
