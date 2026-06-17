
export type Unit = "mwei" | "wei"
export interface TokenContract {
  code: string,
  address: string,
  convertUnit: Unit
}

export interface Network {
  chainId: string,
  rpcUrls: string,
  blockExplorerUrls: string,
  chainName: string,
  unit: string,
  networkId: number,
  token: TokenContract[]
}

export const networks = [
  {
    chainId: '56',
    rpcUrls: 'https://bsc-dataseed.binance.org/',
    blockExplorerUrls: 'https://bscscan.com/',
    chainName: 'Binance Smart Chain',
    unit: 'BNB',
    networkId: 2,
    token: [
      {
        code: 'BUSD',
        address: '0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56',
        convertUnit: "wei"
      },
      {
        code: 'USDT',
        address: '0x55d398326f99059fF775485246999027B3197955',
        convertUnit: "wei"
      },
      {
        code: 'GXE',
        address: '0x510975edA48A97E0cA228dD04d1217292487bea6',
        convertUnit: "wei"
      },
      {
        code: 'UXE',
        address: '0x94EF1c2d0F7Dc899978944F2898d78a255AFad3E',
        convertUnit: "wei"
      },
      {
        code: 'XENO_NFT',
        address: '0xC891Ae89cE2E140fFBd47862a2a9e19130232C4a',
        convertUnit: "wei"
      }]
  },
  {
    chainId: '97',
    rpcUrls: 'https://data-seed-prebsc-1-s1.binance.org:8545/',
    blockExplorerUrls: 'https://testnet.bscscan.com/',
    chainName: 'Binance Smart Chain Testnet',
    unit: 'BNB',
    networkId: 2,
    token: [{
      code: 'BUSD',
      address: '0xeD24FC36d5Ee211Ea25A80239Fb8C4Cfd80f12Ee',
      convertUnit: "wei",
    },
      {
        code: 'USDT',
        address: '0x604e89Fd1F58460fB957C6b3bEf9413fEd9cd229',
        convertUnit: "wei"
      },
      {
        code: 'GXE',
        address: '0x6dCf7E69d0d1D7E04093DaBff3075CBC436956d0',
        convertUnit: "wei"
      },
      {
        code: 'UXE',
        address: '0xa0fC7515f5aC4eA4aD36fd7C51287c256859f50F',
        convertUnit: "wei"
      },
      {
        code: 'XENO_NFT',
        address: '0x515B6139a4666a8E5786DB9DAa05249b8F666720',
        convertUnit: "wei"
      }
    ]
  },
  {
    chainId: '1',
    rpcUrls: 'https://mainnet.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161',
    blockExplorerUrls: 'https://etherscan.io/',
    chainName: 'Ethereum Mainnet',
    unit: 'ETH',
    networkId: 1,
    token: [{
      code: 'USDT',
      address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
      convertUnit: "mwei"
    },
      {
        code: 'GXE',
        address: '0x510975edA48A97E0cA228dD04d1217292487bea6',
        convertUnit: "wei"
      }
    ]
  },
  {
    chainId: '5',
    rpcUrls: 'https://goerli.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161',
    blockExplorerUrls: 'https://goerli.etherscan.io/',
    chainName: 'Goerli Test Network',
    unit: 'GoerliETH',
    networkId: 1,
    token: [{
      code: 'GXE',
      address: '0xdc8A16BC3C072B9386666bC245c62d13Cfde710F',
      convertUnit: "wei"
    }, {
      code: 'UXE',
      address: '0xd41b7BE39ad14cdA1f8891c7aa34144Bd54da78D',
      convertUnit: "wei"
    }, {
      code: 'USDT',
      address: '0xF5ee8c9f3BF634E49829B9358A1fb5f1FfcC7044',
      convertUnit: "wei"
    }]
  }
] as const
