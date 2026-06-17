import { Text } from 'rebass'
import { Decimal, Utils } from '@animeswap.org/v1-sdk'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { RowFixed } from 'components/Row'
import { ButtonPrimary } from 'components/Button'
import DoubleCoinLogo from 'components/DoubleLogo'
import Column, { AutoColumn } from 'components/Column'
import Loader, { LoadingRows } from 'components/Loader'
import { ClickableText, Label } from 'components/Text'
import { Coin, useTempCoin } from 'hooks/common/Coin'
import { Arrow, Break, PageButtons } from 'components/shared'
import ConfirmFarmingModal from 'components/farms/ConfirmFarmingModal'
import useTheme from 'hooks/useTheme'
import { Farm } from 'hooks/common/Farm'
import { useChainId } from 'state/user/hooks'
import { useCountUp } from 'use-count-up'
import ConnectionInstance from 'state/connection/instance'
import { SignAndSubmitTransaction, useAccount } from 'state/wallets/hooks'
import { DarkCard, PrimaryBadge, PinkBadge, PrimaryButton } from 'components/Card'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { ThemedText } from 'theme'
import { formatDollarAmount } from 'utils/formatDollarAmt'

import { ReactComponent as DropDown } from '../../assets/dropdown.svg'
import { LP_Coin_Decimals, Reward_Decimals } from 'constants/coinInfo'

const Wrapper = styled(DarkCard)`
  width: 100%;
`

const ResponsiveGrid = styled.div`
  display: grid;
  grid-gap: 1em;
  align-items: center;
  user-select: none;
  grid-template-columns: 20px 1.5fr repeat(3, 1fr) 50px;

  &:hover {
    cursor: pointer;
    opacity: 0.6;
  }

  @media screen and (max-width: 900px) {
    grid-template-columns: 20px 1.5fr repeat(2, 1fr) 50px;
    & :nth-child(3) {
      display: none;
    }
  }

  @media screen and (max-width: 500px) {
    grid-template-columns: 20px 1.5fr repeat(1, 1fr);
    & :nth-child(5) {
      display: none;
    }
    > *:nth-child(6) {
      display: none;
    }
  }

  @media screen and (max-width: 480px) {
    grid-template-columns: 2.5fr repeat(1, 1fr);
    > *:nth-child(1) {
      display: none;
    }
    > *:nth-child(6) {
      display: none;
    }
  }
`

const ResponsiveDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-between;
  width: 100%;
  background: ${({ theme }) => theme.deprecated_bg1};
  padding: 10px 20px;
  margin-top: 10px;
  margin-bottom: -16px;
`

const ResponsiveButtonPrimary = styled(ButtonPrimary)`
  width: fit-content;
  border-radius: 12px;
`

const LinkWrapper = styled(Link)`
  text-decoration: none;
  :hover {
    cursor: pointer;
    opacity: 0.7;
  }
`

const StyledDropDown = styled(DropDown)`
  margin-left: 1rem;
  margin-right: 1rem;

  path {
    stroke-width: 1.5px;
  }
`

const StyledLeftArrow = styled(DropDown)`
  margin-left: 10px;
  margin-right: 10px;
  transform: rotate(-90deg);

  path {
    stroke-width: 1.5px;
  }
`

const SORT_FIELD = {
  feeTier: 'feeTier',
  volumeUSD: 'volumeUSD',
  tvlUSD: 'tvlUSD',
  APY: 'APY',
  volumeUSDWeek: 'volumeUSDWeek',
}

interface FarmStateInfo {
  showConfirm: boolean
  attemptingTxn: boolean
  swapErrorMessage: string | undefined
  txHash: string | undefined
  label: string | undefined
  lpCoin: Coin | undefined
  lpSymbol: string | undefined
  isStakingPool: boolean
  userDepositBalance: Decimal | undefined
  callbackFunc: (amount:string) => Promise<any>,
}

const DataRow = ({
  poolData,
  index,
  handleSetFarmState
}: {
  poolData: FarmData
  index: number
  handleSetFarmState: ({
    showConfirm,
    attemptingTxn,
    swapErrorMessage,
    txHash,
    label,
    lpCoin,
    lpSymbol,
    userDepositBalance,
    callbackFunc
  }: FarmStateInfo) => void
}) => {
  const userInfo = poolData.farm.userInfo

  const chainId = useChainId()
  const lpCoin = useTempCoin(poolData.farm.lpAddress)
  const coinX = useTempCoin(poolData.farm.coinX)
  const coinY = useTempCoin(poolData.farm.coinY)
  const depositBalance = Utils.d(userInfo.depositAmount).div(
    poolData.farm.isStakingPool
      ? Utils.pow10(8)
      : Utils.pow10(LP_Coin_Decimals)
  )
  const apyCounting = useCountUp({
    isCounting: true,
    end: poolData.APY * 100,
    duration: 2
  })
  const tvlCounting = useCountUp({
    isCounting: true,
    end: poolData.tvlUSD,
    duration: 3
  })

  const [isShowDetails, setShowDetails] = useState(false)

  const depositCallback = async (amount: string) => {
    try {
      const payload = ConnectionInstance.depositFarmPayload(
        chainId,
        [ poolData.farm.lpAddress ],
        [ amount ]
      )
      const txid = await SignAndSubmitTransaction(payload)
      window.dispatchEvent(new CustomEvent('refetchFarmInfo'))
      return txid
    } catch (error) {
      console.error('depositCallbackError', error)
      throw error
    }
  }

  const withdrawCallback = async (amount: string) => {
    try {
      const payload = ConnectionInstance.withdrawFarmPayload(
        chainId,
        [ poolData.farm.lpAddress ],
        [ amount ]
      )
      const txid = await SignAndSubmitTransaction(payload)
      window.dispatchEvent(new CustomEvent('refetchFarmInfo'))
      return txid
    } catch (error) {
      console.error('withdrawCallbackError', error)
      throw error
    }
  }

  const harvestCallback = async () => {
    handleSetFarmState({
      label: "Harvest", showConfirm: true, attemptingTxn: true, swapErrorMessage: undefined, txHash: undefined,
      lpCoin, lpSymbol: undefined, isStakingPool: false, userDepositBalance: undefined, callbackFunc: undefined
    })
    try {
      const payload = ConnectionInstance.depositFarmPayload(
        chainId,
        [ poolData.farm.lpAddress ],
        [ '0' ]
      )
      const txid = await SignAndSubmitTransaction(payload)
      handleSetFarmState({
        label: "Harvest", showConfirm: true, attemptingTxn: false, swapErrorMessage: undefined, txHash: txid,
        lpCoin, lpSymbol: undefined, isStakingPool: false, userDepositBalance: undefined, callbackFunc: undefined
      })
      window.dispatchEvent(new CustomEvent('refetchFarmInfo'))
      return txid
    } catch (error) {
      console.error('harvestCallbackError', error)
      handleSetFarmState({
        label: undefined, showConfirm: false, attemptingTxn: false, swapErrorMessage: undefined, txHash: error,
        lpCoin, lpSymbol: undefined, isStakingPool: false, userDepositBalance: undefined, callbackFunc: undefined
      })
      throw error
    }
  }

  return (
    <Column>
      <ResponsiveGrid onClick={() => setShowDetails(!isShowDetails)}>
        <Label fontWeight={400}>{index + 1}</Label>
        <Label fontWeight={400}>
          <RowFixed>
            <DoubleCoinLogo coinX={coinX} coinY={coinY} size={24} sizeraw={44} margin={true} />
            <ThemedText.DeprecatedLabel ml="8px">
              {poolData.farm.isStakingPool
                ? 'Stake SUCKR'
                : `${coinX?.symbol}/${coinY?.symbol}`
              }
            </ThemedText.DeprecatedLabel>
            {!poolData.farm.depositFee && (
              <PinkBadge ml="10px" fontSize="14px">No Fee</PinkBadge>
            )}
            <PrimaryBadge ml="10px" fontSize="14px">{poolData.farm.multiplier}x</PrimaryBadge>
          </RowFixed>
        </Label>
        <Label end={1} fontWeight={300} fontSize="15px">
            <ThemedText.DeprecatedLabel>SUCKR</ThemedText.DeprecatedLabel>
        </Label>
        <Label end={2} fontWeight={300}>
          {poolData.APY > 0 ? Utils.d(apyCounting.value as string).toNumber().toFixed(2) + '%' : '-'}
        </Label>
        <Label end={3} fontWeight={300} fontSize="15px">
          {formatDollarAmount(Utils.d(tvlCounting.value as string).toNumber())}
        </Label>
        <Label end={4} fontWeight={300} fontSize="15px">
          <ClickableText onClick={() => setShowDetails(!isShowDetails)}>
            <StyledDropDown />
          </ClickableText>
        </Label>
        {/* <Label end={1} fontWeight={400}>
          {formatDollarAmount(poolData.volumeUSD)}
        </Label>
        <Label end={1} fontWeight={400}>
          {formatDollarAmount(poolData.volumeUSDWeek)}
        </Label> */}
      </ResponsiveGrid>
      
      {isShowDetails && (
        <ResponsiveDetails>
          <RowFixed>
            <LinkWrapper to={
              poolData.farm.isStakingPool
                ? '/swap/' + poolData.farm.coinX
                : '/add/' + poolData.farm.coinX + '/' + poolData.farm.coinY
            }>
              <PrimaryButton fontSize="16px" fontWeight={400}>
                {poolData.farm.isStakingPool ? 'Get SUCKR' : 'Get LP Tokens'}
              </PrimaryButton>
            </LinkWrapper>
            <StyledLeftArrow />
            <ResponsiveButtonPrimary
              padding="6px 8px"
              onClick={() => handleSetFarmState({
                label: "Stake",
                showConfirm: true,
                attemptingTxn: false,
                swapErrorMessage: undefined,
                txHash: undefined,
                lpCoin,
                isStakingPool: poolData.farm.isStakingPool,
                lpSymbol: (poolData.farm.isStakingPool ? 'SUCKR' : coinX?.symbol + '-' + coinY?.symbol),
                userDepositBalance: Utils.d(userInfo.depositAmount),
                callbackFunc: depositCallback,
              })}
            >
              <Text fontWeight={400} fontSize={16}>Stake</Text>
            </ResponsiveButtonPrimary>
            <ResponsiveButtonPrimary
              padding="6px 8px" style={{ marginLeft: '10px' }}
              onClick={() => handleSetFarmState({
                label: "Unstake",
                showConfirm: true,
                attemptingTxn: false,
                swapErrorMessage: undefined,
                txHash: undefined,
                lpCoin,
                isStakingPool: poolData.farm.isStakingPool,
                lpSymbol: (poolData.farm.isStakingPool ? 'SUCKR' : coinX?.symbol + '-' + coinY?.symbol),
                userDepositBalance: Utils.d(userInfo.depositAmount),
                callbackFunc: withdrawCallback,
              })}
            >
              <Text fontWeight={400} fontSize={16}>Withdraw</Text>
            </ResponsiveButtonPrimary>
          </RowFixed>
          <RowFixed>
            <Column>
              <ThemedText.DeprecatedLabel fontWeight="300" fontSize="12px">
                Deposit balance:
              </ThemedText.DeprecatedLabel>
              <ThemedText.DeprecatedLabel>
                {depositBalance.toFixed(3).toString()}
              </ThemedText.DeprecatedLabel>
            </Column>
            <Column style={{ marginLeft: '50px' }}>
              <ThemedText.DeprecatedLabel fontWeight="300" fontSize="12px">
                Stake:
              </ThemedText.DeprecatedLabel>
              <ThemedText.DeprecatedLabel>
                {poolData.farm.isStakingPool
                  ? 'SUCKR'
                  : `${coinX?.symbol}/${coinY?.symbol} LP`
                }
                
              </ThemedText.DeprecatedLabel>
            </Column>
            <Column style={{ marginLeft: '50px' }}>
              <ThemedText.DeprecatedLabel fontWeight="300" fontSize="12px">
                Deposit Fee:
              </ThemedText.DeprecatedLabel>
              <ThemedText.DeprecatedLabel>
                {poolData.farm.depositFee} %
              </ThemedText.DeprecatedLabel>
            </Column>
          </RowFixed>
          <RowFixed>
            <ResponsiveButtonPrimary
              padding="6px 8px"
              onClick={harvestCallback}
            >
              <Text fontWeight={400} fontSize={16}>Harvest</Text>
            </ResponsiveButtonPrimary>
            <Column style={{ marginLeft: '50px' }}>
              <ThemedText.DeprecatedLabel fontWeight="300" fontSize="12px">
                Earned SUCKR:
              </ThemedText.DeprecatedLabel>
              <ThemedText.DeprecatedLabel>
                {(Utils.d(userInfo.pendingReward).div(Utils.pow10(Reward_Decimals))).toFixed(3).toString()}
              </ThemedText.DeprecatedLabel>
            </Column>
          </RowFixed>
        </ResponsiveDetails>
      )}
    </Column>
  )
}

export interface FarmData {
  farm: Farm
  APY: number
  tvlUSD: number
  volumeUSD?: number
  volumeUSDWeek?: number
  isRelatedToRewardToken?: boolean
}

export default function FarmTable({ poolDatas, maxItems = 10 }: { poolDatas: FarmData[]; maxItems?: number }) {
  const theme = useTheme()

  const [sortField, setSortField] = useState(SORT_FIELD.tvlUSD)
  const [sortDirection, setSortDirection] = useState<boolean>(true)

  const [page, setPage] = useState(1)
  const [maxPage, setMaxPage] = useState(1)
  const [
    { showConfirm, swapErrorMessage, attemptingTxn, txHash, label, lpCoin, lpSymbol, userDepositBalance, isStakingPool, callbackFunc },
    setFarmState
  ] = useState<FarmStateInfo>({
    showConfirm: false,
    attemptingTxn: false,
    swapErrorMessage: undefined,
    txHash: undefined,
    label: undefined,
    lpCoin: undefined,
    lpSymbol: undefined,
    isStakingPool: false,
    userDepositBalance: undefined,
    callbackFunc: undefined,
  })

  useEffect(() => {
    let extraPages = 1
    if (poolDatas.length % maxItems === 0) {
      extraPages = 0
    }
    setMaxPage(Math.floor(poolDatas.length / maxItems) + extraPages)
    setPage(1)
  }, [maxItems, poolDatas])

  const sortedPools = useMemo(() => {
    return poolDatas
      ? poolDatas
          .sort((a, b) => {
            if (a && b) {
              if (!a.isRelatedToRewardToken && b.isRelatedToRewardToken) { return 1 }
              if (a.isRelatedToRewardToken && !b.isRelatedToRewardToken) { return -1 }
              return a[sortField as keyof FarmData] > b[sortField as keyof FarmData]
                ? (sortDirection ? -1 : 1) * 1
                : (sortDirection ? -1 : 1) * -1
            } else {
              return -1
            }
          })
          .slice(maxItems * (page - 1), page * maxItems)
      : []
  }, [maxItems, page, poolDatas, sortDirection, sortField])

  const handleSort = useCallback(
    (newField: string) => {
      setSortField(newField)
      setSortDirection(sortField !== newField ? true : !sortDirection)
    },
    [sortDirection, sortField]
  )

  const handleSetFarmState = ({
    showConfirm,
    attemptingTxn,
    swapErrorMessage,
    txHash,
    label,
    lpCoin,
    lpSymbol,
    isStakingPool,
    userDepositBalance,
    callbackFunc
  }: FarmStateInfo) => {
    setFarmState({
      showConfirm,
      attemptingTxn,
      swapErrorMessage,
      txHash,
      label,
      lpCoin,
      lpSymbol,
      isStakingPool,
      userDepositBalance,
      callbackFunc
    })
  }

  const handleConfirm = async(amount: string) => {
    if (!callbackFunc) {
      return
    }
    setFarmState({
      showConfirm, attemptingTxn: true, swapErrorMessage, txHash: undefined,
      label, lpCoin, lpSymbol, isStakingPool, userDepositBalance, callbackFunc
    })
    try {
      const hash = await callbackFunc(amount)
      setFarmState({
        showConfirm, attemptingTxn: false, swapErrorMessage, txHash: hash,
        label, lpCoin, lpSymbol, isStakingPool, userDepositBalance, callbackFunc
      })
    } catch (error) {
      setFarmState({
        showConfirm, attemptingTxn: false, swapErrorMessage: error.message, txHash: undefined,
        label, lpCoin, lpSymbol, isStakingPool: false, userDepositBalance: undefined, callbackFunc: undefined
      })
    }
  }

  const handleConfirmDismiss = useCallback(() => {
    setFarmState({
      showConfirm: false,
      attemptingTxn,
      swapErrorMessage,
      txHash,
      label: undefined,
      lpCoin: undefined,
      lpSymbol: undefined,
      isStakingPool: false,
      userDepositBalance: undefined,
      callbackFunc: undefined
    })
  }, [attemptingTxn, swapErrorMessage, txHash])

  const arrow = useCallback(
    (field: string) => {
      return sortField === field ? (!sortDirection ? '↑' : '↓') : ''
    },
    [sortDirection, sortField]
  )

  if (!poolDatas) {
    return <Loader />
  }

  return (
    <Wrapper>
      <ConfirmFarmingModal
        label={label}
        title={isStakingPool ? label + ' SUCKR' : label + ' LP tokens'}
        coin={lpCoin}
        symbol={isStakingPool ? lpSymbol : lpSymbol + ' LP'}
        depositBalance={userDepositBalance}
        isOpen={showConfirm}
        attemptingTxn={attemptingTxn}
        txHash={txHash}
        swapErrorMessage={swapErrorMessage}
        onConfirm={handleConfirm}
        onDismiss={handleConfirmDismiss}
       />
      {sortedPools.length > 0 ? (
        <AutoColumn gap="16px">
          <ResponsiveGrid>
            <Label color={theme.deprecated_text2}>#</Label>
            <Label color={theme.deprecated_text2}>Farm</Label>
            <Label color={theme.deprecated_text2} end={1}>Earn</Label>
            <ClickableText color={theme.deprecated_text2} end={1} onClick={() => handleSort(SORT_FIELD.APY)}>
              APY {arrow(SORT_FIELD.APY)}
            </ClickableText>
            <ClickableText color={theme.deprecated_text2} end={1} onClick={() => handleSort(SORT_FIELD.tvlUSD)}>
              TVL {arrow(SORT_FIELD.tvlUSD)}
            </ClickableText>
          </ResponsiveGrid>
          <Break />
          {sortedPools.map((poolData, i) => {
            if (poolData) {
              return (
                <React.Fragment key={i}>
                  <DataRow
                    index={(page - 1) * maxItems + i}
                    poolData={poolData}
                    handleSetFarmState={handleSetFarmState}
                  />
                  <Break />
                </React.Fragment>
              )
            }
            return null
          })}
          <PageButtons>
            <div
              onClick={() => {
                setPage(page === 1 ? page : page - 1)
              }}
            >
              <Arrow faded={page === 1 ? true : false}>←</Arrow>
            </div>
            <ThemedText.DeprecatedBody>{'Page ' + page + ' of ' + maxPage}</ThemedText.DeprecatedBody>
            <div
              onClick={() => {
                setPage(page === maxPage ? page : page + 1)
              }}
            >
              <Arrow faded={page === maxPage ? true : false}>→</Arrow>
            </div>
          </PageButtons>
        </AutoColumn>
      ) : (
        <LoadingRows>
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
          <div />
        </LoadingRows>
      )}
    </Wrapper>
  )
}
