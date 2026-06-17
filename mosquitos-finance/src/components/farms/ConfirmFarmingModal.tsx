import { Decimal, Utils } from '@animeswap.org/v1-sdk'
import { Trans } from '@lingui/macro'
import { ReactNode, useCallback, useMemo, useState } from 'react'
import { Coin, CoinAmount } from 'hooks/common/Coin'
import { useCoinBalance } from 'state/wallets/hooks'

import TransactionConfirmationModal, {
  ConfirmationModalContent,
  TransactionErrorContent,
} from '../TransactionConfirmationModal'
import FarmModalHeader from './FarmModalHeader'
import FarmModalFooter from './FarmModalFooter'

export default function ConfirmFarmingModal({
  label,
  title,
  coin,
  symbol,
  depositBalance,
  isOpen,
  swapErrorMessage,
  attemptingTxn,
  txHash,
  onConfirm,
  onDismiss,
}: {
  label: string | undefined
  title: string | undefined
  isOpen: boolean
  attemptingTxn: boolean
  txHash: string | undefined
  coin: Coin | undefined
  symbol: string | undefined
  depositBalance: Decimal | undefined
  swapErrorMessage: ReactNode | undefined
  onConfirm: (amount: string) => void
  onDismiss: () => void
}) {
  const [amount, setAmount] = useState('')
  
  const coinBalance = useCoinBalance(coin?.address)
  const selectedCoinAmount = new CoinAmount(coin, Utils.d(coinBalance))

  const onModalDismiss = useCallback(() => {
    setAmount('')
    onDismiss()
  }, [isOpen, onDismiss])

  const handleTypeInput = (value: string) => {
    setAmount(value)
  }

  const handleButtonInput = (percent: number) => {
    if (label == 'Stake') {
      if (selectedCoinAmount) {
        const value = Utils.d(coinBalance).mul(Utils.d(percent)).div(Utils.d(100)).div(Utils.pow10(coin?.decimals ?? 0)).toString()
        handleTypeInput(value)
      }
    } else {
      const value = depositBalance.mul(Utils.d(percent)).div(Utils.d(100)).div(Utils.pow10(coin?.decimals ?? 0)).toString()
      handleTypeInput(value)
    }
  }

  // text to show while loading
  const pendingText = (
    <>
    </>
  )

  const modalHeader = () => {
    let balance = ''
    if (label == 'Stake') {
      balance = selectedCoinAmount.pretty(4).toString()
    } else if (label == 'Unstake') {
      balance = depositBalance.div(Utils.pow10(coin.decimals)).toString()
    }

    return (
      <FarmModalHeader
        label={label}
        value={amount}
        coin={coin}
        symbol={symbol}
        id={'COIN_INPUT_PANEL'}
        balance={balance}
        onUserInput={handleTypeInput}
        onButtonInput={handleButtonInput}
      />
    )
  }

  const modalBottom = () => {
    let value = ''
    if (amount) {
      value = (Utils.d(amount).mul(Utils.pow10(coin?.decimals ?? 0)).toFixed(0)).toString()
    }
    return (
      <FarmModalFooter
        onConfirm={() => onConfirm(value)}
        txHash={txHash}
        disabledConfirm={value ? false : true}
        onDismiss={onModalDismiss}
      />
    )
  }

  const confirmationContent = useCallback(
    () =>
      swapErrorMessage ? (
        <TransactionErrorContent onDismiss={onModalDismiss} message={swapErrorMessage} />
      ) : (
        <ConfirmationModalContent
          title={<span>{title}</span>}
          onDismiss={onModalDismiss}
          topContent={modalHeader}
          bottomContent={modalBottom}
        />
      ),
    [onModalDismiss, modalHeader, modalBottom, swapErrorMessage]
  )

  return (
    <TransactionConfirmationModal
      isOpen={isOpen}
      onDismiss={onModalDismiss}
      attemptingTxn={attemptingTxn}
      hash={txHash}
      content={confirmationContent}
      pendingText={pendingText}
    />
  )
}
