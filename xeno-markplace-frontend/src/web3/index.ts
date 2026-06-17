import { networks } from "@constants/network";
import Web3 from "web3";
import { Wallet, WalletType, Web3Item } from "@redux/slices/walletSlice";
import { IRPCMap } from "@walletconnect/types";
import WalletConnectProvider from "@walletconnect/web3-provider";
import detectEthereumProvider from "@metamask/detect-provider";
import QRCodeModal from "@walletconnect/qrcode-modal";

export interface InfoNetwork {
  chainId: string,
  rpcUrls: string,
  blockExplorerUrls: string,
  chainName: string,
  unitMain: string,
  type: {
    unitItem: string,
    addressContract: string
  }[]
}

export const chainId = process.env.NEXT_PUBLIC_NETWORK || "97";

export async function loadWalletProviders() {
  const metamask: any = await detectEthereumProvider();
  const walletConnect: any = new WalletConnectProvider({
    infuraId: "dc42e1a4e90c49fea1db99da0819fca1",
    rpc: generateRPCMap(),
    chainId: Number(chainId),
    bridge: "https://bridge.walletconnect.org",
    qrcodeModal: QRCodeModal
  });
  return {
    web3Metamask: metamask && web3ItemWith(metamask),
    web3WalletConnect: web3ItemWith(walletConnect)
  };
}

function generateRPCMap(): IRPCMap {
  const network = networks.find(net => net.chainId === chainId);
  return { [chainId]: network?.rpcUrls as string };
}

function web3ItemWith(provider: any): Web3Item {
  const web3 = new Web3(provider);
  const listNetwork = generateInfoNetworks(web3);
  return { web3, provider, chainID: chainId, listNetwork, networkItem: listNetwork[0] };
}

function generateInfoNetworks(web3: Web3): InfoNetwork[] {
  const network = networks.find(net => net.chainId === chainId);
  if (!network) return [];

  return [{
    chainId: web3.utils.toHex(Number(network.chainId)),
    rpcUrls: network.rpcUrls,
    blockExplorerUrls: network.blockExplorerUrls,
    chainName: network.chainName,
    unitMain: network.unit,
    type: network.token.map((data) => ({
      unitItem: data?.code || "",
      addressContract: data?.address || ""
    }))
  }];
}

export async function tryConnectWallet(web3Item: Web3Item, type: WalletType): Promise<Wallet> {
  const { provider, web3 } = web3Item;

  if (type === "walletConnect") {
    if (provider.connector.key) {
      provider.qrcodeModal.open(provider.connector.uri, provider.qrcodeModalOptions);
    }
    await provider.enable();
  } else {
    await provider.request({ method: "eth_requestAccounts" });
  }

  const netId = await web3.eth.net.getId();
  if (String(netId) !== chainId) {
    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: web3.utils.toHex(Number(chainId)) }]
      });
    } catch (error: any) {
      if (error.code === 4001) throw error;

      try {
        await provider.request({
          method: "wallet_addEthereumChain",
          params: generateChainParameter(web3)
        });
      } catch (error: any) {
        throw {
          code: error.code ?? "4001",
          message: error.message
        };
      }
    }
  }
  const accounts = await web3.eth.getAccounts();
  const address = web3.utils.isAddress(accounts[0]) ? accounts[0] : undefined;
  return {
    walletType: type,
    address: address,
    connected: !!address
  };
}

function generateChainParameter(web3: Web3) {
  const network = networks.find(net => net.chainId === chainId);
  if (!network) return [];

  return [{
    chainId: web3.utils.toHex(Number(network.chainId)),
    rpcUrls: [network.rpcUrls],
    blockExplorerUrls: [network.blockExplorerUrls],
    chainName: network.chainName,
    nativeCurrency: {
      name: network.unit,
      symbol: network.unit,
      decimals: 18
    }
  }];
}
