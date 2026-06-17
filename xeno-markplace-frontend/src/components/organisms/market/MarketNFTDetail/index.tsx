import NFT from "@components/organisms/common/NFT";
import { Props } from "@components/organisms/market/MarketNFTDetail/type";

const MarketNFTDetail =
  (props: Props) => {
    return <NFT itemId={props.itemId} />;
  };
export default MarketNFTDetail;
