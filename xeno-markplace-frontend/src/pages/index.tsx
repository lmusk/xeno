import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import MarketTop from "@components/organisms/market/MarketTop";

const Top = () => {
  return <MarketPlaceLayout>
    <div className="container marketplace-top-wrapper">
      <MarketTop />
    </div>
  </MarketPlaceLayout>;
};

export default Top;
