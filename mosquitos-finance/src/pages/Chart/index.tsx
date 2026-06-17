import { Decimal, Utils } from '@animeswap.org/v1-sdk'
import { ButtonPrimary } from 'components/Button'
import PoolTable, { PoolData } from 'components/pools/PoolTable'
import { getChainInfoOrDefault } from 'constants/chainInfo'
import { BIG_INT_ZERO } from 'constants/misc'
import { Pair, pairKey, getCurveType } from 'hooks/common/Pair'
import { useEffect, useState } from 'react'
import { Text } from 'rebass'
import { useCountUp } from 'use-count-up'
import ConnectionInstance from 'state/connection/instance'
import { useChainId } from 'state/user/hooks'
import { useUpdateLoadedPage } from 'featureFlags'
import styled from 'styled-components/macro'
import { formatDollarAmount } from 'utils/formatDollarAmt'

import { Coin, useCoinList, useCoinMap } from '../../hooks/common/Coin'
import { AutoColumn } from '../../components/Column'
import { RowBetween } from '../../components/Row'
import { ThemedText } from '../../theme'
import { SupportedChainId } from 'constants/chains'

const FILTER_COUNT = 18

const ChartContainer = styled.div`
  width: 100%;
  min-width: 320px;
  max-width: 1200px;
  padding: 0px 12px;
`

const TitleRow = styled(RowBetween)`
  ${({ theme }) => theme.mediaWidth.upToSmall`
    flex-wrap: wrap;
    gap: 12px;
    width: 100%;
  `};
`

const ResponsiveButtonPrimary = styled(ButtonPrimary)`
  width: fit-content;
  border-radius: 12px;
`

function queryPrice(pairs: { [pairKey: string]: Pair }, coinX: string, coinY: string): Decimal {
  if (coinX === coinY) return Utils.d(1)
  let y_per_x = BIG_INT_ZERO
  const pair_x_y = pairs[pairKey(coinX, coinY, getCurveType('Uncorrelated'))] ?? pairs[pairKey(coinX, coinY, getCurveType('Stable'))]
  if (pair_x_y) {
    if (pair_x_y.coinX == coinX) {
      y_per_x = Utils.d(pair_x_y.coinYReserve).div(Utils.d(pair_x_y.coinXReserve))
    } else {
      y_per_x = Utils.d(pair_x_y.coinXReserve).div(Utils.d(pair_x_y.coinYReserve))
    }
  }

  return y_per_x
}

function queryToUnitCoin(
  pairs: { [pairKey: string]: Pair },
  coinX: string,
  coinXReserve: string,
  coinY: string,
  coinYReserve: string,
  unitCoin: string
): Decimal {
  const unit_per_x = queryPrice(pairs, coinX, unitCoin)
  if (unit_per_x.gt(0)) {
    return unit_per_x.mul(Utils.d(coinXReserve)).mul(2)
  }
  const unit_per_y = queryPrice(pairs, coinY, unitCoin)
  if (unit_per_y.gt(0)) {
    return unit_per_y.mul(Utils.d(coinYReserve)).mul(2)
  }
  return BIG_INT_ZERO
}

export default function Explore() {
  const chainId = useChainId()
  const updateLoadedPage = useUpdateLoadedPage()
  const { nativeCoin, stableCoin, rewardCoin } = getChainInfoOrDefault(chainId)
  const [poolDatas, setPoolDatas] = useState<PoolData[]>([])
  const [seeAll, setSeeAll] = useState<boolean>(false)
  const [tvlUSD, setTvlUSD] = useState<number>(0)
  const tvlUSDCounting = useCountUp({
    isCounting: true,
    end: tvlUSD,
    duration: 3.2
  })
  const allCoins = useCoinMap()

  useEffect(() => {
    if (tvlUSD > 0) {
      tvlUSDCounting.reset()
    }
  }, [tvlUSD])

  useEffect(() => {
    const key1 = pairKey(nativeCoin?.address, rewardCoin?.address, getCurveType('Uncorrelated'))
    const key2 = pairKey(stableCoin?.address, rewardCoin?.address, getCurveType('Uncorrelated'))

    const preparePoolData = async () => {
      const totalTvlUSD = await ConnectionInstance.getTotalTVL(chainId)
      const pairs = await ConnectionInstance.getWhiteListPair(chainId)
      const USD_per_APT = queryPrice(pairs, nativeCoin.address, stableCoin.address)
      let tempPoolData: PoolData[] = []
      for (const pair of Object.values(pairs)) {
        let tvlAPT = BIG_INT_ZERO
        let tvlUSD = BIG_INT_ZERO
        tvlAPT = queryToUnitCoin(
          pairs,
          pair.coinX,
          pair.coinXReserve,
          pair.coinY,
          pair.coinYReserve,
          nativeCoin.address
        )
        if (tvlAPT.gt(0)) {
          tvlUSD = tvlAPT.mul(USD_per_APT)
        } else {
          tvlUSD = queryToUnitCoin(
            pairs,
            pair.coinX,
            pair.coinXReserve,
            pair.coinY,
            pair.coinYReserve,
            stableCoin.address
          )
          tvlAPT = tvlUSD.div(USD_per_APT)
        }

        if (!allCoins[pair.coinX] || !allCoins[pair.coinY]) {
          continue
        }

        // totalTvlUSD = totalTvlUSD.add(tvlUSD)
        const key = pairKey(pair.coinX, pair.coinY, pair.curveType)
        tempPoolData.push({
          pair,
          APY: Number.isNaN(pair.APY) ? 0 : pair.APY,
          tvlAPT,
          tvlUSD: tvlUSD.div(Utils.pow10(stableCoin.decimals)).toNumber(),
          volumeUSD: 0,
          volumeUSDWeek: 0,
          isRelatedToRewardToken: key == key1 || key == key2 ? true : false
        })
      }
      tempPoolData.sort((a, b) => {
        if (!a.isRelatedToRewardToken && b.isRelatedToRewardToken) { return 1 }
        if (a.isRelatedToRewardToken && !b.isRelatedToRewardToken) { return -1 }
        return (a.tvlUSD > b.tvlUSD) ? -1 : 1
      })
      tempPoolData = await ConnectionInstance.getPoolAPY(tempPoolData, chainId)
      
      setPoolDatas(tempPoolData)
      setTvlUSD(totalTvlUSD.toNumber())
      updateLoadedPage('pool')
      // setTvlUSD(totalTvlUSD.div(Utils.pow10(stableCoin.decimals)).toNumber())
    }
    preparePoolData()
  }, [])

  return (
    <ChartContainer>
      <AutoColumn gap="lg" justify="center">
        <AutoColumn gap="md" style={{ width: '100%' }}>
          <TitleRow style={{ marginTop: '1rem' }} padding={'0'}>
            <ThemedText.DeprecatedMediumHeader style={{ marginTop: '0.5rem', justifySelf: 'flex-start' }}>
              All Pools
            </ThemedText.DeprecatedMediumHeader>
            <ThemedText.DeprecatedMediumHeader style={{ marginTop: '0.5rem', justifySelf: 'flex-start' }}>
              TVL: {formatDollarAmount(Utils.d(tvlUSDCounting.value as string).toNumber())}
            </ThemedText.DeprecatedMediumHeader>
            {!seeAll && (
              <ResponsiveButtonPrimary
                padding="6px 8px"
                style={{ marginTop: '0.5rem', justifySelf: 'flex-end' }}
                onClick={() => {
                  setSeeAll(true)
                }}
              >
                <Text fontWeight={500} fontSize={16}>
                  See All
                </Text>
              </ResponsiveButtonPrimary>
            )}
          </TitleRow>
          <PoolTable poolDatas={poolDatas} maxItems={seeAll ? 200 : 10} />
        </AutoColumn>
      </AutoColumn>
    </ChartContainer>
  )
}
