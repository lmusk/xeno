import MarketNFT from "@components/organisms/market/MarketNFT";
import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import React from "react";

const Page = () => {

  return <MarketPlaceLayout>
    <div className={["marketplace", "xeno-plate-wrapper"].join(" ")}>
      <div id="marketplace" className={["container"].join(" ")}>
        <MarketNFT />
      </div>
    </div>
  </MarketPlaceLayout>;
};

export default Page;
