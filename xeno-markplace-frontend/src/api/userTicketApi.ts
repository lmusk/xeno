import { NFTDetail } from "./nftApi";
import http from "./utils/api";

export interface ITicket {
  id: number,
  ticketId: number,
  balance: number,
}
export interface ITicketNft {
  id: number,
  ticketId: number,
  balance: number,
}

export const userTicketApi = {
  getTickets(params: { ticketId: number }): Promise<ITicket> {
    return http.get(`/markets/nfts/ticket/balance`, {
      params
    });
  },

  useTickets(params: {ticketId:number , nftSalePackageId:number}): Promise<NFTDetail> {
    return http.post('/markets/nfts/ticket/use', params)
  }
}
