import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import HikaruSecondSale from "@components/organisms/sale/HikaruSecondSale";
import { saleInfo } from "@constants/NFTSale";
import { ticketInfo } from "@constants/NFTTicket";

const Top = () => {
  return <MarketPlaceLayout>
    <div className="container marketplace-top-wrapper ly_sale_page">
      <HikaruSecondSale
        ticketInfo={ticketInfo}
        saleInfo={saleInfo}
      />
    </div>
  </MarketPlaceLayout>;
};

export default Top;
