import MyPageLayout from "@components/templates/MyPageLayout";
import Activities from "@components/organisms/profile/Activities";

const Page = () => <MyPageLayout>
  <div className="container accontent history-activity">
    <Activities />
  </div>
</MyPageLayout>;

export default Page;
