import {networks} from "../constants/network";

export interface AddEthereumChainParameter {
  chainId: string,
  chainName: string,
  nativeCurrency: {
    name: string,
    symbol: string,
    decimals: 18,
  };
  rpcUrls: string[],
  blockExplorerUrls?: string[],
  iconUrls?: string[],
}

/**
 * @description Connect network wallet
 * @param web3
 * @param callback
 * @returns
 */
export const checkNetwork = async (web3Api: any, chainId = process.env.NEXT_PUBLIC_NETWORK, callback: any) => {

  const accounts = await web3Api.web3.eth.getAccounts();
  let net = await web3Api.web3.eth.net.getId();
  chainId = chainId ?? process.env.NEXT_PUBLIC_NETWORK ?? "97"

  if (accounts.length === 0 || String(net) !== chainId ) {
    try {
      await web3Api.provider.request({
      method: 'wallet_switchEthereumChain',
        params: [{ chainId: web3Api.web3.utils.toHex(Number(chainId)) }],
      });
      return callback();
    } catch (error: any) {

      if (error.code === 4902 || error.message.includes('wallet_addEthereumChain')) {
        try {
            await web3Api.provider.request({
              method: 'wallet_addEthereumChain',
              params: checkInfoNetwork(chainId, web3Api)
            });
          return callback();
          } catch (addError) {
          console.error(addError);
          }
          return;
      }
      callback(error)
      return;
    }
  }
   return callback();
};

/**
 * @description Check information of network
 * @param netId
 * @param web3Api
 * @returns
 */
 export const checkInfoNetwork = (netId: string, web3Api: any) => {
  let params: AddEthereumChainParameter[] | undefined;
  for (let item of networks) {
    if (item.chainId === netId) {
      params = [{
        chainId: web3Api.web3.utils.toHex(Number(item.chainId)),
        rpcUrls: [item.rpcUrls],
        blockExplorerUrls: [item.blockExplorerUrls],
        chainName: item.chainName,
        nativeCurrency: {
          name: item.unit,
          symbol: item.unit,
          decimals: 18
        }
      }];
      return params;
    }
  }
};
