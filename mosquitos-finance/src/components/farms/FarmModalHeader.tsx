import { Decimal, Utils } from '@animeswap.org/v1-sdk'
import { Trans } from '@lingui/macro'
import { AutoColumn } from 'components/Column'
import { LoadingOpacityContainer, loadingOpacityMixin } from 'components/Loader/styled'
import { isSupportedChain } from 'constants/chains'
import { Coin, CoinAmount } from 'hooks/common/Coin'
import { darken } from 'polished'
import { ReactNode, useCallback, useState } from 'react'
import { useChainId } from 'state/user/hooks'
import { useAccount, useCoinBalance } from 'state/wallets/hooks'
import styled from 'styled-components/macro'

import useTheme from '../../hooks/useTheme'
import { ThemedText } from '../../theme'
import { ButtonGray } from '../Button'
import { Input as NumericalInput } from '../NumericalInput'
import Row, { RowBetween, RowFixed } from '../Row'

const InputPanel = styled.div<{ hideInput?: boolean }>`
  ${({ theme }) => theme.flexColumnNoWrap}
  position: relative;
  border-radius: ${({ hideInput }) => (hideInput ? '16px' : '20px')};
  // background-color: ${({ theme, hideInput }) => (hideInput ? 'transparent' : theme.deprecated_bg2)};
  z-index: 1;
  width: ${({ hideInput }) => (hideInput ? '100%' : 'initial')};
  // transition: height 1s ease;
  // will-change: height;
`

const Container = styled.div<{ hideInput: boolean; disabled: boolean }>`
  border-radius: ${({ hideInput }) => (hideInput ? '16px' : '20px')};
  border: 1px solid ${({ theme }) => theme.deprecated_bg0};
  background-color: ${({ theme }) => theme.deprecated_bg1};
  width: ${({ hideInput }) => (hideInput ? '100%' : 'initial')};
  margin-top: 20px;
  margin-bottom: 20px;
  ${({ theme, hideInput, disabled }) =>
    !disabled &&
    `
    :focus,
    :hover {
      border: 1px solid ${hideInput ? ' transparent' : theme.deprecated_bg3};
    }
  `}
`

const InputRow = styled.div<{ selected: boolean }>`
  ${({ theme }) => theme.flexRowNoWrap}
  align-items: center;
  justify-content: space-between;
  padding: ${({ selected }) => (selected ? ' 1rem 1rem 0.75rem 1rem' : '1rem 1rem 1rem 1rem')};
`

const RowEnd = styled(Row)`
  justify-content: end;
`

const StyledTokenName = styled.span<{ active?: boolean }>`
  ${({ active }) => (active ? '  margin: 0 0.25rem 0 0.25rem;' : '  margin: 0 0.25rem 0 0.25rem;')}
  font-size:  ${({ active }) => (active ? '18px' : '18px')};
`

const StyledBalanceMax = styled.button<{ disabled?: boolean }>`
  background-color: transparent;
  border: white solid 2px;
  border-radius: 12px;
  color: ${({ theme }) => theme.white};
  cursor: pointer;
  font-size: 11px;
  font-weight: 500;
  margin-left: 0.25rem;
  opacity: ${({ disabled }) => (!disabled ? 1 : 0.4)};
  padding: 4px 6px;
  pointer-events: ${({ disabled }) => (!disabled ? 'initial' : 'none')};

  :hover {
    opacity: ${({ disabled }) => (!disabled ? 0.8 : 0.4)};
  }

  :focus {
    outline: none;
  }
`

const StyledNumericalInput = styled(NumericalInput)<{ $loading: boolean }>`
  ${loadingOpacityMixin};
  text-align: left;
`

interface CoinInputPanelProps {
  value: string
  coin?: Coin | null
  symbol: string | null
  hideBalance?: boolean
  hideInput?: boolean
  id: string
  label: string
  balance: string
  onUserInput: (value: string) => void
  onButtonInput?: (percent: number) => void
}

export default function FarmModalHeader({
  id,
  label,
  value,
  onUserInput,
  onButtonInput,
  coin,
  symbol,
  balance,
  hideBalance = false,
  hideInput = false,
  ...rest
}: CoinInputPanelProps) {
  const account = useAccount()
  const chainId = useChainId()
  const theme = useTheme()

  const chainAllowed = isSupportedChain(chainId)

  return (
    <InputPanel id={id} hideInput={hideInput} {...rest}>
      <Container hideInput={hideInput} disabled={!chainAllowed}>
        {!hideInput && !hideBalance && coin && (
          <RowBetween padding="19px 19px 0px 19px">
            <ThemedText.DeprecatedLabel fontWeight={300} fontSize={13}>
              {label}
            </ThemedText.DeprecatedLabel>
            {account ? (
              <RowFixed style={{ height: '17px' }}>
                <ThemedText.DeprecatedLabel
                  color={theme.white}
                  fontWeight={300}
                  fontSize={13}
                  style={{ display: 'inline', cursor: 'pointer' }}
                >
                  {!hideBalance && coin && balance ? (
                    <>
                      <Trans>Balance:</Trans> {balance}
                    </>
                  ) : null}
                </ThemedText.DeprecatedLabel>
              </RowFixed>
            ) : (
              <span />
            )}
          </RowBetween>
      )}
        <InputRow style={hideInput ? { padding: '0', borderRadius: '8px' } : {}} selected={false}>
          {!hideInput && (
            <StyledNumericalInput
              className="token-amount-input"
              value={value}
              onUserInput={onUserInput}
              disabled={!chainAllowed}
              $loading={false}
            />
          )}
          <RowFixed>
              <StyledTokenName className="token-symbol-container" active={true}>
                {symbol}
              </StyledTokenName>
          </RowFixed>
        </InputRow>
        {!hideInput && !hideBalance && coin && (
          <RowEnd padding="0px 19px 19px 0px">
              <RowFixed style={{ height: '17px' }}>
                <StyledBalanceMax onClick={() => onButtonInput(25)}>
                  25%
                </StyledBalanceMax>
                <StyledBalanceMax onClick={() => onButtonInput(50)} style={{ marginLeft: '5px' }}>
                  50%
                </StyledBalanceMax>
                <StyledBalanceMax onClick={() => onButtonInput(75)} style={{ marginLeft: '5px' }}>
                  75%
                </StyledBalanceMax>
                <StyledBalanceMax onClick={() => onButtonInput(100)} style={{ marginLeft: '5px' }}>
                  <Trans>MAX</Trans>
                </StyledBalanceMax>
              </RowFixed>
          </RowEnd>
        )}
      </Container>
    </InputPanel>
  )
}
