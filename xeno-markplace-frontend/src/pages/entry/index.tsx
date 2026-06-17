import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import Entry from "@components/organisms/profile/Entry";

const Page = () => {
  return <MarketPlaceLayout>
    <div className="login-out entry">
      <div className="container">
        <Entry />
      </div>
    </div>
  </MarketPlaceLayout>;
};

export default Page;
