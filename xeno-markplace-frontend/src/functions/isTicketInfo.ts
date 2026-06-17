import { ticketInfo } from "@constants/NFTTicket";

export const getTicketInfo = () => {
  for(let key in ticketInfo) {
    let now = new Date(new Date().toLocaleString('ja-JP', {
      timeZone: 'Asia/Tokyo',
    }));
    var start = new Date(ticketInfo[key].startDate);
    var end = new Date(ticketInfo[key].endDate);
    if (end >= now && now >= start) {
      return ticketInfo[key]
    }
  }
  return null;
};