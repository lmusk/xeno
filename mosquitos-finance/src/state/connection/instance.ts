import SDK, {
  AptosCoinInfoResource,
  AptosCoinStoreResource,
  AptosLedgerInfo,
  AptosResource,
  AptosResourceType,
  AptosTransaction,
  Decimal,
  BigNumber,
  NetworkType,
  Payload,
  SwapPoolResource,
  Utils,
  Swap
} from '@animeswap.org/v1-sdk'
import { SDK as LiquidSDK } from '@pontem/liquidswap-sdk'
import { AptosClient } from 'aptos'
import { CHAIN_IDS_TO_SDK_NETWORK, SupportedChainId } from 'constants/chains'
import { Pair, pairKey, getCurveType } from 'hooks/common/Pair'
import { Farm, UserInfo } from 'hooks/common/Farm'
import store from 'state'
import { RESOURCES_ACCOUNT_CURSOR } from 'constants/masterchefInfo'
import { WhiteListPool, getWhiteListPoolInfoOrDefault, Reward_Decimals } from 'constants/coinInfo'
import { addCoin, addTempCoin, setAllPairs, updatePair } from 'state/user/reducer'
import { resetCoinBalances, resetLpBalances, setCoinBalances } from 'state/wallets/reducer'
import { getMasterChefInfo } from 'constants/masterchefInfo'
import { is_sorted } from 'utils'
import { PoolData } from 'components/pools/PoolTable'

import { ConnectionType, getRPCURL } from './reducer'
import { RouteModule } from 'components/swap/RouteModule'

const PERCENT_PRECISION = 1000

const RESOURCES_ACCOUNT = "0x05a97986a9d031c4567e15b797be516910cfcb4156312482efc6a19c0a30c948"
const MODULES_ACCOUNT = "0x190d44266241744264b964a37b8f09863167a12d3e70cda39376cfb4e3561e12"

export type AddLiquidityPayload = {
  coinX: AptosResourceType
  coinY: AptosResourceType
  amountX: BigNumber
  amountY: BigNumber
  slippage: BigNumber
}

export type RemoveLiquidityPayload = {
  coinX: AptosResourceType
  coinY: AptosResourceType
  amount: BigNumber
  amountXDesired: BigNumber
  amountYDesired: BigNumber
  slippage: BigNumber
}

export declare type LiquidityPoolResource = {
  coin_x_reserve: {
      value: string;
  };
  coin_y_reserve: {
      value: string;
  };
  dao_fee: string;
  fee: string;
  last_block_timestamp: string;
  last_price_x_cumulative: string;
  last_price_y_cumulative: string;
  locked: boolean;
  lp_burn_cap: {
      dummy_field: boolean;
  };
  lp_mint_cap: {
      dummy_field: boolean;
  };
  x_scale: string;
  y_scale: string;
};

class ConnectionInstance {
  private static aptosClient: AptosClient
  private static sdk: SDK
  private static liquidSdk: LiquidSDK
  private static route: RouteModule

  public static addLiquidityPayload({
    coinX,
    coinY,
    amountX,
    amountY,
    slippage,
  }: AddLiquidityPayload): Payload {
    if (!is_sorted(coinX, coinY)) {
      const tempCoin = coinX
      const tempAmount = amountX
      coinX = coinY, coinY = tempCoin
      amountX = amountY, amountY = tempAmount
    }
    amountX = Utils.d(amountX)
    amountY = Utils.d(amountY)
    slippage = Utils.d(slippage)

    if (slippage.gte(1) || slippage.lte(0)) {
      throw new Error(`Invalid slippage (${slippage}) value`)
    }

    const { modules } = this.getLiquidSDK().networkOptions
    const functionName = Utils.composeType(modules.Scripts, 'add_liquidity')
    const curveType = this.getCurveType('Uncorrelated')
    const typeArguments = [
      coinX,
      coinY,
      curveType
    ]
    const amountXDesired = amountX
    const amountYDesired = amountY
    const amountXMin = Swap.withSlippage(amountX, slippage, 'minus')
    const amountYMin = Swap.withSlippage(amountY, slippage, 'minus')

    const args = [amountXDesired.toString(), amountXMin.toString(), amountYDesired.toString(), amountYMin.toString()]

    return {
      type: 'entry_function_payload',
      function: functionName,
      type_arguments: typeArguments,
      arguments: args,
    }
  }

  public static registerAndAddLiquidityPayload({
    coinX,
    coinY,
    amountX,
    amountY,
    slippage,
  }: AddLiquidityPayload): Payload {
    if (!is_sorted(coinX, coinY)) {
      const tempCoin = coinX
      const tempAmount = amountX
      coinX = coinY, coinY = tempCoin
      amountX = amountY, amountY = tempAmount
    }
    amountX = Utils.d(amountX)
    amountY = Utils.d(amountY)
    slippage = Utils.d(slippage)

    if (slippage.gte(1) || slippage.lte(0)) {
      throw new Error(`Invalid slippage (${slippage}) value`)
    }

    const { modules } = this.getLiquidSDK().networkOptions
    const functionName = Utils.composeType(modules.Scripts, 'register_pool_and_add_liquidity')
    const curveType = this.getCurveType('Uncorrelated')
    const typeArguments = [
      coinX,
      coinY,
      curveType
    ]
    const amountXDesired = amountX
    const amountYDesired = amountY
    const amountXMin = Swap.withSlippage(amountX, slippage, 'minus')
    const amountYMin = Swap.withSlippage(amountY, slippage, 'minus')

    const args = [amountXDesired.toString(), amountXMin.toString(), amountYDesired.toString(), amountYMin.toString()]

    return {
      type: 'entry_function_payload',
      function: functionName,
      type_arguments: typeArguments,
      arguments: args,
    }
  }

  public static removeLiquidityPayload({
    coinX,
    coinY,
    amount,
    amountXDesired,
    amountYDesired,
    slippage,
  }: RemoveLiquidityPayload): Payload {
    if (!is_sorted(coinX, coinY)) {
      const tempCoin = coinX
      const tempAmount = amountXDesired
      coinX = coinY, coinY = tempCoin
      amountXDesired = amountYDesired, amountYDesired = tempAmount
    }
    amount = Utils.d(amount)
    amountXDesired = Utils.d(amountXDesired)
    amountYDesired = Utils.d(amountYDesired)
    slippage = Utils.d(slippage)

    if (slippage.gte(1) || slippage.lte(0)) {
      throw new Error(`Invalid slippage (${slippage}) value`)
    }
    const { modules } = this.getLiquidSDK().networkOptions
    const functionName = Utils.composeType(modules.Scripts, 'remove_liquidity')
    const curveType = this.getCurveType('Uncorrelated')
    const typeArguments = [
      coinX,
      coinY,
      curveType
    ]

    const amountXMin = Swap.withSlippage(amountXDesired, slippage, 'minus')
    const amountYMin = Swap.withSlippage(amountYDesired, slippage, 'minus')

    const args = [amount.toString(), amountXMin.toString(), amountYMin.toString()]

    return {
      type: 'entry_function_payload',
      function: functionName,
      type_arguments: typeArguments,
      arguments: args,
    }
  }

  public static getAptosClient(): AptosClient {
    if (!ConnectionInstance.aptosClient) {
      const state = store.getState()
      ConnectionInstance.aptosClient = new AptosClient(
        getRPCURL(state.connection.currentConnection, state.user.chainId)
      )
    }
    return ConnectionInstance.aptosClient
  }

  public static renewAptosClient(connection: ConnectionType, chainId: SupportedChainId) {
    ConnectionInstance.aptosClient = new AptosClient(getRPCURL(connection, chainId))
  }

  public static getCurveType(curveType: string): string {
    return `${MODULES_ACCOUNT}::curves::${curveType}`
  }

  public static getLPNamespace(): string {
    return MODULES_ACCOUNT + '::liquidity_pool::LiquidityPool'
  }

  public static getLPCoinAddress(): string {
    return '0x5a97986a9d031c4567e15b797be516910cfcb4156312482efc6a19c0a30c948::lp_coin::LP'
  }

  public static compose(namespace:string, coinX: string, coinY: string, curveType: string): string {
    return namespace + '<' + coinX + ',' + coinY + ',' + curveType + '>'
  }

  public static getSDK(): SDK {
    if (!ConnectionInstance.sdk) {
      const state = store.getState()
      const networkType: NetworkType = CHAIN_IDS_TO_SDK_NETWORK[state.user.chainId]
      ConnectionInstance.sdk = new SDK(getRPCURL(state.connection.currentConnection, state.user.chainId), networkType)
    }
    return ConnectionInstance.sdk
  }

  public static getLiquidSDK(): LiquidSDK {
    if (!ConnectionInstance.liquidSdk) {
      const state = store.getState()
      ConnectionInstance.liquidSdk = new LiquidSDK({
        nodeUrl: getRPCURL(state.connection.currentConnection, state.user.chainId)
      })
    }
    return ConnectionInstance.liquidSdk
  }

  public static getRoute(): RouteModule {
    if (!ConnectionInstance.route) {
      const state = store.getState()
      const networkType: NetworkType = CHAIN_IDS_TO_SDK_NETWORK[state.user.chainId]
      ConnectionInstance.sdk = new SDK(getRPCURL(state.connection.currentConnection, state.user.chainId), networkType)
      ConnectionInstance.liquidSdk = new LiquidSDK({
        nodeUrl: getRPCURL(state.connection.currentConnection, state.user.chainId)
      })
      ConnectionInstance.route = new RouteModule(
        ConnectionInstance.sdk,
        ConnectionInstance.liquidSdk
      )
    }
    return ConnectionInstance.route
  }

  public static renewSDK(connection: ConnectionType, chainId: SupportedChainId) {
    const networkType: NetworkType = CHAIN_IDS_TO_SDK_NETWORK[chainId]
    ConnectionInstance.sdk = new SDK(getRPCURL(connection, chainId), networkType)
    ConnectionInstance.liquidSdk = new LiquidSDK({
      nodeUrl: getRPCURL(connection, chainId)
    })
  }

  public static async syncAccountResources(account: string) {
    try {
      if (!account) return undefined
      const aptosClient = ConnectionInstance.getAptosClient()
      const res: AptosResource<any>[] = await aptosClient.getAccountResources(account)
      const coinStore = this.getSDK().networkOptions.modules.CoinStore
      // const lpCoinNamespace = Utils.composeLPCoinType(this.getSDK().networkOptions.modules.ResourceAccountAddress)
      const lpCoinNamespace = this.getLPCoinAddress()
      const coinBalances = {}
      const lpBalances = {}
      for (const resource of res) {
        const type = resource.type
        // coin balance filter
        if (type.startsWith(`${coinStore}<`)) {
          const coinType = type.substring(coinStore.length + 1, type.length - 1)
          coinBalances[coinType] = resource.data.coin.value
          // LP balance filter
          if (coinType.startsWith(`${lpCoinNamespace}<`)) {
            const lpCoinType = coinType.substring(lpCoinNamespace.length + 1, coinType.length - 1)
            const [coinX, coinY, curveType] = lpCoinType.split(', ')
            lpBalances[lpCoinType] = resource.data.coin.value

            this.getPair(coinX, coinY, curveType)
          }
        }
      }
      store.dispatch(resetCoinBalances({ coinBalances }))
      store.dispatch(resetLpBalances({ lpBalances }))
      return res
    } catch (error) {
      store.dispatch(resetCoinBalances({ coinBalances: {} }))
      store.dispatch(resetLpBalances({ lpBalances: {} }))
      return undefined
    }
  }

  public static async getAccountResource(account: string, type: string) {
    try {
      if (!account || !type) {
        return undefined
      }
      const aptosClient = ConnectionInstance.getAptosClient()
      const res: AptosResource<any> = await aptosClient.getAccountResource(account, type)
      const data = res.data
      return data
    } catch (error) {
      return undefined
    }
  }

  public static async getCoinBalance(account: string, type: string) {
    try {
      if (!account || !type) {
        return undefined
      }
      // console.log(`getCoinBalance ${account} ${type}`)
      const coinStore = this.getSDK().networkOptions.modules.CoinStore
      const res: AptosCoinStoreResource = await ConnectionInstance.getAccountResource(
        account,
        Utils.composeCoinStore(coinStore, type)
      )
      // console.log(`getCoinBalance return`, res)
      const amount = res.coin.value
      store.dispatch(setCoinBalances({ coinBalances: { [type]: amount } }))
      return amount
    } catch (error) {
      return undefined
    }
  }

  public static async getPricePerLPCoinBatch(
    ledgerVersion: bigint | number | undefined,
    pools: PoolData[],
    chainId: SupportedChainId
  ): Promise<{ [key: string]: Decimal }> {
    const { modules } = this.getLiquidSDK().networkOptions
    const coinPair2SwapPoolResource: { [key: string]: Decimal } = {}
    const coinPair2LPSupply: { [key: string]: Decimal } = {}
    const coinPair2PricePerLPCoin: { [key: string]: Decimal } = {}

    const lpCoinType1 = `${MODULES_ACCOUNT}::liquidity_pool::LiquidityPool<`
    const lpCoinType2 = `${modules.CoinInfo}<${this.getLPCoinAddress()}<`

    for (let i = 0; i < pools.length; i ++) {
      if (!pools[i].isRelatedToRewardToken && chainId == SupportedChainId.APTOS) continue

      const key = `${pools[i].pair.coinX}, ${pools[i].pair.coinY}, ${pools[i].pair.curveType}`
      try {
        const poolType = lpCoinType1 + key + '>'
        const coinType = lpCoinType2 + key + '>>'
        const poolInfoResource = ledgerVersion
          ? await this.aptosClient.getAccountResource(RESOURCES_ACCOUNT, poolType, { ledgerVersion })
          : await this.aptosClient.getAccountResource(RESOURCES_ACCOUNT, poolType)
        const coinInfoResource = ledgerVersion
          ? await this.aptosClient.getAccountResource(RESOURCES_ACCOUNT, coinType, { ledgerVersion })
          : await this.aptosClient.getAccountResource(RESOURCES_ACCOUNT, coinType)
        const poolInfo = poolInfoResource.data as LiquidityPoolResource
        const coinInfo = coinInfoResource.data as AptosCoinInfoResource
        if (poolInfo && coinInfo) {
          coinPair2SwapPoolResource[key] = Utils.d(poolInfo.coin_x_reserve.value).mul(Utils.d(poolInfo.coin_y_reserve.value)).sqrt()
          coinPair2LPSupply[key] = Utils.d(coinInfo.supply.vec[0].integer.vec[0].value)
          coinPair2PricePerLPCoin[key] = coinPair2SwapPoolResource[key].div(coinPair2LPSupply[key])
        }
      } catch (e) {
        coinPair2PricePerLPCoin[key] = null
      }
    }

    return coinPair2PricePerLPCoin
  }

  // sync from pool pair
  public static async getPair(coinX: string, coinY: string, curveType?: string): Promise<Pair> {
    try {
      if (!coinX || !coinY) return undefined
      if (!is_sorted(coinX, coinY)) {
        const tempCoin = coinX
        coinX = coinY, coinY = tempCoin
      }

      const modules = this.getSDK().networkOptions.modules
      const lpCoin = this.compose(this.getLPCoinAddress(), coinX, coinY, curveType ?? this.getCurveType('Uncorrelated'))
      const lpType = this.compose(this.getLPNamespace(), coinX, coinY, curveType ?? this.getCurveType('Uncorrelated'))
      const getLPCoinInfo: AptosCoinInfoResource = await ConnectionInstance.getAccountResource(
        RESOURCES_ACCOUNT,
        Utils.composeType(modules.CoinInfo, [lpCoin])
      )
      const getLPPool: SwapPoolResource = await ConnectionInstance.getAccountResource(
        RESOURCES_ACCOUNT,
        lpType
      )
      const [lpCoinInfo, lpPool] = await Promise.all([getLPCoinInfo, getLPPool])
      // pair not exist
      if (lpCoinInfo == undefined || lpPool == undefined) {
        return null
      }
      const lpTotal = lpCoinInfo.supply.vec[0].integer.vec[0].value
      const coinXReserve = lpPool.coin_x_reserve.value
      const coinYReserve = lpPool.coin_y_reserve.value
      const pair: Pair = {
        coinX,
        coinY,
        curveType,
        lpTotal,
        coinXReserve,
        coinYReserve,
      }

      store.dispatch(updatePair({ pair }))
      return pair
    } catch (error) {
      store.dispatch(updatePair({ pair: undefined }))
      return undefined
    }
  }

  public static async getAllPair(): Promise<{ [pairKey: string]: Pair }> {
    try {
      const liquidSdk = this.getLiquidSDK()
      const pairs: { [pairKey: string]: Pair } = {}
      const aptosClient = ConnectionInstance.getAptosClient()
      const modules = liquidSdk.networkOptions.modules
      const allResources: AptosResource<any>[] = await aptosClient.getAccountResources(RESOURCES_ACCOUNT)

      const cursor = RESOURCES_ACCOUNT_CURSOR
      let baseURL = `https://fullnode.mainnet.aptoslabs.com/v1/accounts/${RESOURCES_ACCOUNT}/resources`
      if (cursor) {
        baseURL += `?start=${cursor}`
      }
      try {
        const response = await fetch(baseURL, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        })
        if (response.ok) {
          const data: AptosResource[] = await response.json()
          data.forEach(resource => {
            allResources.push(resource)
          })
        }
      } catch (e) {}

      // parse coinX, coinY, LP, reserve
      const coinInfoPrefix = `${modules.CoinInfo}<${this.getLPCoinAddress()}<`
      const poolPrefix = `${MODULES_ACCOUNT}::liquidity_pool::LiquidityPool<`
      for (const resource of allResources) {
        if (resource.type.startsWith(coinInfoPrefix)) {
          const pairKey = resource.type.substring(coinInfoPrefix.length, resource.type.length - 2)
          const [coinX, coinY, curveType ] = pairKey.split(', ')
          if (pairs[pairKey]) {
            pairs[pairKey].lpTotal = resource.data.supply.vec[0].integer.vec[0].value
          } else {
            pairs[pairKey] = {
              coinX,
              coinY,
              curveType,
              coinXReserve: '0',
              coinYReserve: '0',
              lpTotal: resource.data.supply.vec[0].integer.vec[0].value,
            }
          }
          continue
        }
        if (resource.type.startsWith(poolPrefix)) {
          const pairKey = resource.type.substring(poolPrefix.length, resource.type.length - 1)
          if (pairs[pairKey]) {
            const oldVal = Utils.d(pairs[pairKey].coinXReserve).mul(Utils.d(pairs[pairKey].coinYReserve)).sqrt()
            const newVal = Utils.d(resource.data.coin_x_reserve.value).mul(Utils.d(resource.data.coin_y_reserve.value)).sqrt()
            if (newVal.greaterThan(oldVal)) {
              pairs[pairKey].coinXReserve = resource.data.coin_x_reserve.value
              pairs[pairKey].coinYReserve = resource.data.coin_y_reserve.value
            }
          } else {
            const [coinX, coinY, curveType] = pairKey.split(', ')
            pairs[pairKey] = {
              coinX,
              coinY,
              curveType,
              lpTotal: '0',
              coinXReserve: resource.data.coin_x_reserve.value,
              coinYReserve: resource.data.coin_y_reserve.value,
            }
          }
          continue
        }
      }
      // const windowSeconds = deltaTimestamp.div(1e6).floor()
      return pairs
    } catch (error) {
      return {}
    }
  }

  public static async getPoolAPY(pools: PoolData[], chainId: SupportedChainId): Promise<PoolData[]> {
    const sdk = this.getSDK()
    const ledgerInfo = await sdk.resources.fetchLedgerInfo<AptosLedgerInfo>()
    // APY code
    const timestampNow = ledgerInfo.ledger_timestamp
    const currentLedgerVersion = ledgerInfo.ledger_version
    const oldestLedgerVersion = ledgerInfo.oldest_ledger_version
    const queryDeltaVersion = Utils.d(3e6) // APY window
    const queryLedgerVersion = Utils.d(currentLedgerVersion).sub(queryDeltaVersion).gte(Utils.d(oldestLedgerVersion))
      ? Utils.d(currentLedgerVersion).sub(queryDeltaVersion)
      : Utils.d(oldestLedgerVersion)
    console.log(currentLedgerVersion)
    // txn
    const task: Promise<AptosTransaction> = this.sdk.resources.fetchTransactionByVersion<AptosTransaction>(
      BigInt(queryLedgerVersion.toString())
    )
    const [txn] = await Promise.all([task])

    const coinX2coinY2DecimalCurrent = await this.getPricePerLPCoinBatch(undefined, pools, chainId)
    const coinX2coinY2DecimalPast = await this.getPricePerLPCoinBatch(
      BigInt(queryLedgerVersion.toString()),
      pools,
      chainId
    )
    const deltaTimestamp = Utils.d(timestampNow).sub(Utils.d(txn.timestamp))

    // write APY
    const newPools: PoolData[] = []
    for (let i = 0; i < pools.length; i ++) {
      let APY: number
      if (!pools[i].isRelatedToRewardToken && chainId == SupportedChainId.APTOS) {
          APY = pools[i].APY
      }
      else {
        const key = `${pools[i].pair.coinX}, ${pools[i].pair.coinY}, ${pools[i].pair.curveType}`
        const base = coinX2coinY2DecimalPast[key]
        if (base && coinX2coinY2DecimalCurrent[key]) {
          if (base.greaterThan(coinX2coinY2DecimalCurrent[key])) {
            APY = 0.0025
          } else {
            APY = coinX2coinY2DecimalCurrent[key]
              .sub(base)
              .div(base)
              .mul(Utils.YEAR_NS)
              .div(deltaTimestamp)
              .toNumber()
          }
        }
      }
      newPools.push({
        ...pools[i],
        APY
      })
    }

    return newPools
  }

  public static async getTotalTVL(chainId: SupportedChainId): Promise<Decimal> {
    if (chainId != SupportedChainId.APTOS) {
      return Utils.d(0)
    }
    try {
      const baseURL = 'https://sentrio-api.pontem.network/api/tvl'
      const response = await fetch(baseURL)
      if (response.ok) {
        const json = await response.json()
        return Utils.d(json.data)
      }
      return Utils.d(0)
    } catch (e) {
      return Utils.d(0)
    }
  }

  public static async getWhiteListPair(chainId: SupportedChainId): Promise<{ [pairKey: string]: Pair }> {
    try {
      const pairs: { [pairKey: string]: Pair } = {}
      const { modules } = this.getLiquidSDK().networkOptions
      const lpCoinType1 = `${MODULES_ACCOUNT}::liquidity_pool::LiquidityPool<`
      const lpCoinType2 = `${modules.CoinInfo}<${this.getLPCoinAddress()}<`
      let pools: WhiteListPool[] = getWhiteListPoolInfoOrDefault(chainId)

      const pairsAPR: { [ symbol: string ]: number } = {}
      try {
        const baseURL = 'https://sentrio-api.pontem.network/api/apr'
        const response = await fetch(baseURL)
        if (response.ok) {
          const json = await response.json()
          const data = json.data
          for (let i = 0; i < data.length; i ++) {
            const { alias } = data[i]
            const symbols = (alias.pair as string).split('-')
            const key = alias.curve + '-' + alias.pair
            const anotherKey = alias.curve + '-' + symbols[1] + '-' + symbols[0]
            pairsAPR[key] = data[i].apr
            pairsAPR[anotherKey] = data[i].apr
          }
        }
      } catch (e) {
      }

      while (1) {
        const failedPools: WhiteListPool[] = []
        for (let i = 0; i < pools.length; i ++) {
          const pairKey = pools[i].address
          const aprKey = pools[i].curve + '-' + pools[i].pair
          try {
            const poolType = lpCoinType1 + pairKey + '>'
            const coinType = lpCoinType2 + pairKey + '>>'
            const poolInfoResource = await this.aptosClient.getAccountResource(RESOURCES_ACCOUNT, poolType)
            const coinInfoResource = await this.aptosClient.getAccountResource(RESOURCES_ACCOUNT, coinType)
            const poolInfo = poolInfoResource.data as LiquidityPoolResource
            const coinInfo = coinInfoResource.data as AptosCoinInfoResource
            if (poolInfo && coinInfo) {
              const [coinX, coinY, curveType ] = pairKey.split(', ')
              pairs[pairKey] = {
                coinX,
                coinY,
                curveType,
                coinXReserve: poolInfo.coin_x_reserve.value,
                coinYReserve: poolInfo.coin_y_reserve.value,
                lpTotal: coinInfo.supply.vec[0].integer.vec[0].value,
                APY: pairsAPR[aprKey] / 100 > 0 ? pairsAPR[aprKey] / 100 : 0.000001
              }
            }
          } catch (e) {
            if (e.status == 429) {
              failedPools.push(pools[i])
            }
          }
        }
        // Retry when face to 429 error
        if (failedPools.length) {
          setTimeout(() => {
            pools = failedPools
          }, 1000)
        } else {
          break
        }
      }
      
      return pairs
    } catch (e) {
      return {}
    }
  }

  public static async getFarmInfoFromMasterChef(
    chainId: SupportedChainId,
    userAddr: string,
    rewardCoinAddr: string
  ) {
    try {
      const sdk = this.getSDK()
      const farms: { [farmKey: string]: Farm } = {}
      const aptosClient = ConnectionInstance.getAptosClient()
      const masterchefInfo = getMasterChefInfo(chainId)
      const ledgerInfo = await sdk.resources.fetchLedgerInfo<AptosLedgerInfo>()
      const timestampNow = Utils.d(ledgerInfo.ledger_timestamp).div(1000000)
      const allResources: AptosResource<any>[] = await aptosClient.getAccountResources(masterchefInfo.resourceAddress)

      const masterChefPrefix = `${masterchefInfo.deployerAddress}::MasterChefV1::MasterChefData`
      const masterChefResource: AptosResource<any> = await aptosClient.getAccountResource(masterchefInfo.deployerAddress, masterChefPrefix)
      const perSecondReward = Utils.d(masterChefResource.data.per_second_reward)
      const percentOfFarming = Utils.d(masterChefResource.data.farming_percent).div(Utils.d(PERCENT_PRECISION))
      const totalAllocPoint = Utils.d(masterChefResource.data.total_alloc_point)

      // parse coinX, coinY, LP, reserve
      for (const resource of allResources) {
        const poolPrefix = `${masterchefInfo.deployerAddress}::MasterChefV1::PoolInfo<`
        const lpCoinInfoPrefix = this.getLPCoinAddress() + '<'
        const prefix = poolPrefix + lpCoinInfoPrefix
        if (resource.type.startsWith(poolPrefix)) {
          let _pairKey = ''
          let isStakingPool = false
          const lpAddress = resource.type.substring(poolPrefix.length, resource.type.length - 1)
          if (lpAddress == rewardCoinAddr) {
            isStakingPool = true
            _pairKey = pairKey(rewardCoinAddr, rewardCoinAddr, getCurveType('Stable'))
          }
          else {
            _pairKey = resource.type.substring(prefix.length, resource.type.length - 2)
          }

          const [coinX, coinY, curveType] = _pairKey.split(', ')
          const totalStaked = resource.data.total_share
          const poolAllocPoint = Utils.d(resource.data.alloc_point)
          const APY = perSecondReward.mul(Utils.d(365 * 24 * 3600)).mul(poolAllocPoint).div(totalAllocPoint).mul(percentOfFarming)
          
          let userInfo: UserInfo = {
            depositAmount: Utils.d(0),
            pendingReward: Utils.d(0)
          }
          try {
            const userInfoPrefix = `${masterchefInfo.deployerAddress}::MasterChefV1::UserInfo<` + lpAddress + '>'
            const userResources: AptosResource<any> = await aptosClient.getAccountResource(userAddr, userInfoPrefix)
            const deltaTimestamp = timestampNow.sub(Utils.d(resource.data.last_reward_timestamp))
            const userDepositAmount = Utils.d(userResources.data.amount)    // Current user balance staked in pool
            const userRewardDebt = Utils.d(userResources.data.reward_debt)  // User reward debt
            const oldAccReward = Utils.d(resource.data.acc_reward_per_share).div(Utils.pow10(Reward_Decimals))  // Old account reward per share
            const newRewardAmount = perSecondReward.mul(deltaTimestamp).mul(poolAllocPoint).div(totalAllocPoint).mul(percentOfFarming)  // Newly generated account reward per share
            const newAccReward = oldAccReward.add(newRewardAmount.div(Utils.d(totalStaked)))  // New account reward per share
            const pendingReward = userDepositAmount.mul(newAccReward).sub(userRewardDebt)

            userInfo = {
              pendingReward,
              depositAmount: userDepositAmount,
            }
          } catch (error) {
          }

          farms[_pairKey] = {
            APY,
            coinX,
            coinY,
            curveType,
            lpAddress,
            userInfo,
            isStakingPool,
            lpStaked: totalStaked,
            multiplier: poolAllocPoint.div(10).toNumber(),
            depositFee: parseInt(resource.data.fee) * 100 / PERCENT_PRECISION,
          }
        }
      }

      return farms
    } catch (error) {
      return {}
    }
  }

  public static depositFarmPayload(chainId: SupportedChainId, typeArgs: string[], args: string[]): Payload {
    const masterchefInfo = getMasterChefInfo(chainId)
    const payload: Payload = {
      type: "entry_function_payload",
      function: `${masterchefInfo.deployerAddress}::MasterChefV1::deposit`,
      type_arguments: typeArgs,
      arguments: args
    }

    return payload
  }

  public static withdrawFarmPayload(chainId: SupportedChainId, typeArgs: string[], args: string[]): Payload {
    const masterchefInfo = getMasterChefInfo(chainId)
    const payload: Payload = {
      type: "entry_function_payload",
      function: `${masterchefInfo.deployerAddress}::MasterChefV1::withdraw`,
      type_arguments: typeArgs,
      arguments: args
    }

    return payload
  }

  public static async addCoin(address: string) {
    try {
      const splits = address.split('::')
      const account = splits[0]
      const coin: AptosCoinInfoResource = await this.getAccountResource(account, `0x1::coin::CoinInfo<${address}>`)
      if (coin) {
        store.dispatch(
          addCoin({
            coin: {
              address,
              decimals: coin.decimals,
              symbol: coin.symbol,
              name: coin.name,
            },
          })
        )
      }
    } catch (error) {
      console.error('addCoin', error)
    }
  }

  public static async addTempCoin(address: string) {
    try {
      const splits = address.split('::')
      const account = splits[0]
      const coin: AptosCoinInfoResource = await this.getAccountResource(account, `0x1::coin::CoinInfo<${address}>`)
      if (coin) {
        store.dispatch(
          addTempCoin({
            tempCoin: {
              address,
              decimals: coin.decimals,
              symbol: coin.symbol,
              name: coin.name,
            },
          })
        )
      }
    } catch (error) {
      console.error('addCoin', error)
    }
  }
}

export default ConnectionInstance
