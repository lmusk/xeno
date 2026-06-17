import MyPageLogin from "@components/organisms/profile/MyPageLogin";
import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";

const Page = () => {
  return <MarketPlaceLayout>
    <div className="login-out">
      <div className="container">
        <MyPageLogin />
      </div>
    </div>
  </MarketPlaceLayout>;
};

export default Page;
