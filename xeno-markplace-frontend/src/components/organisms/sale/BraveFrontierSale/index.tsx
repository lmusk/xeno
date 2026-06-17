import SaleFirstView from "./SaleFirstView"
import SaleOverview from "./SaleOverview"
import GiveAway from "./GiveAway"
import BuyPack from "./BuyPack"
import SaleRanking from "./SaleRanking"
import NFTInformation from "./NFTInformation"
import UseTicket from "./UseTicket"
import GamePack from "./GamePack"
import SaleFaq from "./SaleFaq"
import SaleNotes from "./SaleNotes"
import { TicketInfo } from "@constants/NFTTicket"
import { SaleInfo } from "@constants/NFTSale"
import SaleFooter from "./SaleFooter"

export interface Props {
    ticketInfo: TicketInfo[]
    saleInfo: SaleInfo[]
}

const BraveFrontierSale = (info: Props) => {

    return <div className="bravefrontier_inner">
        <SaleFirstView />
        <SaleOverview />
        <GiveAway />
        <UseTicket ticketInfo={info.ticketInfo} />
        <BuyPack saleInfo={info.saleInfo} />
        {/* <SaleRanking /> */}
        {/* <NFTInformation /> */}
        {/* <PartnerInfo /> */}
        {/* <GamePack /> */}
        {/* <SaleFaq /> */}
        <SaleNotes />
        <SaleFooter />
    </div>
}

export default BraveFrontierSale
