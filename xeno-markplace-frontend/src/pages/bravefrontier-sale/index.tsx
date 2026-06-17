import BraveFrontierSale from "@components/organisms/sale/BraveFrontierSale";
import MarketPlaceLayout from "@components/templates/MarketPlaceLayout";
import { braveSaleInfo } from "@constants/NFTSale";
import { breaveTicketInfo } from "@constants/NFTTicket";
import { useState } from "react";

const Top = () => {
    return <MarketPlaceLayout>
        <div className="container marketplace-top-wrapper ly_sale_page bravefrontier">
            <BraveFrontierSale
                ticketInfo={breaveTicketInfo}
                saleInfo={braveSaleInfo}
            />
        </div>
    </MarketPlaceLayout>
}

export default Top;