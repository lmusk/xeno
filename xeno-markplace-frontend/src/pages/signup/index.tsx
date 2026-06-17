import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import Signup from "@components/organisms/profile/Signup";

const Page = () => {
  return <MarketPlaceLayout>
    <div className="login-out">
      <div className="container">
        <div className="container-center-horizontal">
          <Signup />
        </div>
      </div>
    </div>
  </MarketPlaceLayout>;
};

export default Page;
