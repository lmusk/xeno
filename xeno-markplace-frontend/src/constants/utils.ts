import BigNumber from "bignumber.js";
import { networks } from "@constants/network";

const assetCdnHost = process.env.NEXT_PUBLIC_ASSET_CDN_HOST;

export const formatAmount = (amount: number | undefined): string => {
  return amount !== undefined ? amount.toLocaleString() : "0";
};

export const formatPointAmount = (amount: number): string => {
  return Number(amount).toLocaleString("ja-JP", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export const formatRate = (amount: number): string => {
  return Number(amount).toLocaleString("ja-JP", { minimumFractionDigits: 2, maximumFractionDigits: 4 });
};

export const getNumber = (amount: number): string => {
  return formatPointAmount(amount).split(".")[0] || "0";
};

export const getDecimalNumber = (amount: number): string => {
  return formatPointAmount(amount).split(".")[1] || "00";
};

export const formatDateTime = (dateTime: string, withoutTime = false): string => {
  const date = new Date(Date.parse(dateTime));
  const month = padWithLeadingZeros(date.getMonth() + 1, 2);
  const day = padWithLeadingZeros(date.getDate(), 2);
  const hour = padWithLeadingZeros(date.getHours(), 2);
  const minute = padWithLeadingZeros(date.getMinutes(), 2);
  const second = padWithLeadingZeros(date.getSeconds(), 2);
  return withoutTime ? `${date.getFullYear()}.${month}.${day}` : `${date.getFullYear()}.${month}.${day} ${hour}:${minute}:${second}`;
};

export const formatDateWithSeparator = (dateTime: string, separator: string): string => {
  const date = new Date(Date.parse(dateTime));
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${date.getFullYear()}${separator}${month}${separator}${day}`;
};

export const formatTime = (dateTime: string): string => {
  const date = new Date(Date.parse(dateTime));
  const hour = padWithLeadingZeros(date.getHours(), 2);
  const minute = padWithLeadingZeros(date.getMinutes(), 2);
  const second = padWithLeadingZeros(date.getSeconds(), 2);
  return `${hour}:${minute}:${second}`;
};

const padWithLeadingZeros = (num: number, totalLength: number): string => {
  return String(num).padStart(totalLength, "0");
};

type TokenMaps = {
  [key: number]: string
}

export const TOKENS: TokenMaps = {
  [1]: "GXE",
  [2]: "UXE",
  [3]: "BUSD",
  [4]: "EPOp",
  [5]: "USDT"
};

export const TokenTypes: {
  [key: string]: number
} = {
  GXE: 1,
  UXE: 2,
  BUSD: 3,
  EPOp: 4,
  USDT: 5
};

export const MappingToken2WalletDevisions: {
  [key: string]: string
} = {
  GXE: "GCOIN_PURCHASE",
  UXE: "UCOIN_PURCHASE",
  EPOp: "POINT_PURCHASE",
  BUSD: "POINT_PURCHASE",
  USDT: "POINT_PURCHASE",
  NFT_DEPOSIT: "NFT_DEPOSIT"
};

export const upperCaseFirstLetter = (str: string): string => {
  return str ? str[0].toUpperCase() + str.substring(1).toLowerCase() : "N/A";
};

export const truncate = (str: string, maxLength: number, separator = "...") => {
  if (!str || str.length <= maxLength) return str;

  const charsToShow = maxLength - separator.length;
  return str.substring(0, Math.ceil(charsToShow / 2)) +
    separator +
    str.substring(str.length - Math.floor(charsToShow / 2));
};

export const shortWalletAddress = (walletAddress: string) => {
  if (walletAddress.length > 38) {
    return walletAddress.substring(0, 7) + "..." + walletAddress.substring(33);
  }
  return "";
};

export const shortEmail = (email: string) => {
  if (email.length) {
    return email.substring(0, 12) + "...";
  }
  return "";
};

export const shortTxHash = (txHash: string) => {
  if (txHash && txHash.length > 20) {
    return txHash.substring(0, 20) + "...";
  }
  return "";
};

export const chunk = (arr: any[], size: number): any[][] =>
  Array.from({ length: Math.ceil(arr.length / size) }, (v, i) =>
    arr.slice(i * size, i * size + size)
  );

export const shortSaleName = (saleName: string) => {
  if (saleName && saleName.length > 10) {
    return saleName.substring(0, 10) + "...";
  }
  return "";
};

export const hasMobileUserAgent = (): boolean => {
  if (
    /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(
      navigator.userAgent
    ) ||
    /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw-(n|u)|c55\/|capi|ccwa|cdm-|cell|chtm|cldc|cmd-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc-s|devi|dica|dmob|do(c|p)o|ds(12|-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(-|_)|g1 u|g560|gene|gf-5|g-mo|go(.w|od)|gr(ad|un)|haie|hcit|hd-(m|p|t)|hei-|hi(pt|ta)|hp( i|ip)|hs-c|ht(c(-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i-(20|go|ma)|i230|iac( |-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|-[a-w])|libw|lynx|m1-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|-([1-8]|c))|phil|pire|pl(ay|uc)|pn-2|po(ck|rt|se)|prox|psio|pt-g|qa-a|qc(07|12|21|32|60|-[2-7]|i-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h-|oo|p-)|sdk\/|se(c(-|0|1)|47|mc|nd|ri)|sgh-|shar|sie(-|m)|sk-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h-|v-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl-|tdg-|tel(i|m)|tim-|t-mo|to(pl|sh)|ts(70|-|m3|m5)|tx-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas-|your|zeto|zte-/i.test(
      navigator.userAgent.substr(0, 4)
    )
  ) {
    return true;
  }
  return false;
};

export const linkNetwork = (networkChainId: number, txHash: string) => {
  switch (networkChainId) {
    case 1: {
      return "https://etherscan.io/tx/" + txHash;
    }
    case 5: {
      return "https://goerli.etherscan.io/tx/" + txHash;
    }
    case 56: {
      return "https://bscscan.com/tx/" + txHash;
    }
    case 97: {
      return "https://testnet.bscscan.com/tx/" + txHash;
    }
    default:
      return "";
  }
};

export const formatExpireDare = (expire: string): string => {
  if (expire.length < 4) return expire;
  return expire.substring(2) + "/" + expire.substring(0, 2);
};

export const isOwnerWalletAddress = (userAddress?: string, walletAddress?: string): boolean => {
  if (!userAddress || !walletAddress) return false;
  return userAddress === walletAddress;
};


export const roundUpNumbers = (rate: number, fraction: number, price: number, BigNumber: any) => {
  let amountInit = BigNumber(rate).multipliedBy(price).div(fraction); // init value
  let amountConver = amountInit.integerValue(BigNumber.ROUND_UP).toNumber() * fraction; // round value
  return amountConver;
};

export const calculateCommissionFee = (rate: number, price: number) => {
  return new BigNumber(rate * price / 100).toFixed(2, BigNumber.ROUND_UP);
};

export const networkUnitOf = (networkId: number) => {
  switch (networkId) {
    case 1:
      return "ETH";
    case 2:
      return "BNB";
  }
  return "";
};

export const supportNetworks = () => {
  const _supports = process.env.NEXT_PUBLIC_NETWORKS?.split(",")?.map(Number) || [];
  const _networks = networks && networks.filter((net) => _supports.find((support) => support === Number(net.chainId))) || [];
  return _networks;
};
export const supportNetworksOfNetworkId = (networkId: number) => {
  const _supports = supportNetworks();
  const _networks = _supports.filter((net) => net.networkId === networkId) || [];
  return _networks;
};

export const supportNetworksOfChainId = (chainId: string) => {
  const _supports = supportNetworks();
  const _networks = _supports.filter((net) => net.chainId === chainId) || [];
  return _networks;
};

export const tokenOfChainId = (chainId: string, tokenCode: string) => {
  const _networks = supportNetworksOfChainId(chainId);
  if (_networks.length === 0) return undefined;
  const tokens = _networks[0].token;
  const index = tokens.findIndex(({ code }) => code === tokenCode);
  return tokens[index];
};

export const networkOfToken = (networkId: number, tokenCode: string) => {
  const _networks = supportNetworksOfNetworkId(networkId);
  if (_networks.length === 0) return undefined;
  const tokens = _networks[0].token;
  const index = tokens.findIndex(({ code }) => code === tokenCode);
  return { ..._networks[0], token: [tokens[index]] };
};

export const handleNumberOnlyInput = (e: any, min = 0.01, max = 99999999.99, isInputDot = true) => {
  const code = e.keyCode;
  const pressDot = (code === 190 || e.nativeEvent.code === "Period");
  const targetValue = e.target.value;
  const indexDot = targetValue.indexOf(".");
  const isDot = indexDot != -1;
  const isDoubleDot = isDot && pressDot;
  const value = targetValue + (!(isNaN(e.key) || pressDot) ? e.key : "");
  const number = BigNumber(value).toNumber();
  const numberText = number.toString();
  const isOverFraction = isDot && numberText.substring(indexDot).length > 3 || false;
  const isMoreMax = number > max;
  const isLessMin = number != 0 && number < min;

  if (!isInputDot && e.nativeEvent.code === "Period" && e.nativeEvent.code !== "Backspace") e.preventDefault();

  //Validate format
  if (
    (isMoreMax || isLessMin || isOverFraction || isDoubleDot)
    && e.nativeEvent.code !== "Backspace"
    && (e.nativeEvent.code.indexOf("Arrow") < 0 || code === 38 || code === 40)) {
    e.preventDefault();
  }

  if (
    //Used for sp
    code > 31
    && code != 190
    && (code < 48 || code > 57)
    //Used for pc
    && e.nativeEvent.code !== "Backspace"
    && e.nativeEvent.code !== "Period"
    && e.nativeEvent.code.indexOf("Arrow") < 0
    && e.nativeEvent.code.indexOf("Digit") < 0
  ) {
    e.preventDefault();
  }
};

export const handleNumberOnlyInputNotDot = (e: any, min = 1, max = 99999999) => {
  return handleNumberOnlyInput(e, min, max, false);
};

export const imgSkillUrl = (skillId: number) => {
  return `${assetCdnHost}/skillCard/cardicon_00${skillId}.png`;
};

export const imgPassiveUrl = (passiveId: number) => {
  return `${assetCdnHost}/passive/passiveicon_00${passiveId}.png`;
};

export const getImgRare = (index: number): string => {
  switch (index) {
    case 0:
      return "/img/filter-icon/rarerity/rarity_common.png";
    case 1:
      return "/img/filter-icon/rarerity/rarity_uncommon.png";
    case 2:
      return "/img/filter-icon/rarerity/rarity_rare.png";
    case 3:
      return "/img/filter-icon/rarerity/rarity_epic.png";
    case 4:
      return "/img/filter-icon/rarerity/rarity_legendary.png";
    default:
      return "";
  }
};

export const getImgRareNFTBox = (index: number): string => {
  switch (index) {
    case 0:
      return "/img/point/point_c.png";
    case 1:
      return "/img/point/point_u.png";
    case 2:
      return "/img/point/point_r.png";
    case 3:
      return "/img/point/point_e.png";
    case 4:
      return "/img/point/point_l.png";
    default:
      return "";
  }
};

export const XENONFTHardCodes: string[] = ["HIKARU XENO"];
export const zeroPad = (num: number, places: number) => String(num).padStart(places, "0");

// NFTを購入してから出品、取り出しできない日数
export const NFT_UNLOCK_DATE = 14;
export const NFT_PARTNER_UNLOCK_DATE = 14;