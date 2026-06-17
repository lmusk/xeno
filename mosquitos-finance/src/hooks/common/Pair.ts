import { useAppSelector } from 'state/hooks'
import { useChainId } from 'state/user/hooks'
import { is_sorted } from 'utils'

const MODULES_ACCOUNT = "0x190d44266241744264b964a37b8f09863167a12d3e70cda39376cfb4e3561e12"

export interface Pair {
  coinX: string
  coinY: string
  curveType?: string
  lpTotal: string
  coinXReserve: string
  coinYReserve: string
  APY?: number
}

export enum PairState {
  LOADING,
  NOT_EXISTS,
  EXISTS,
  INVALID,
}

// export function pairKey(coinXAddress: string, coinYAddress: string) {
//   return `${coinXAddress}, ${coinYAddress}`
// }

export function getCurveType(curveType: string) {
  return `${MODULES_ACCOUNT}::curves::${curveType}`
}

export function pairKey(coinXAddress: string, coinYAddress: string, curveType: string) {
  if (coinXAddress && coinYAddress) {
    if (is_sorted(coinXAddress, coinYAddress)) {
      return `${coinXAddress}, ${coinYAddress}, ${curveType}`
    }
  }
  return `${coinYAddress}, ${coinXAddress}, ${curveType}`
}

export function useNewPair(coinA: string, coinB: string): [PairState, Pair | null | undefined] {
  const chainId = useChainId()
  const pair1 = useAppSelector(
    (state) => state.user.pairs[chainId][pairKey(coinA, coinB, getCurveType('Uncorrelated'))]
  )
  const pair2 = useAppSelector(
    (state) => state.user.pairs[chainId][pairKey(coinA, coinB, getCurveType('Stable'))]
  )
  const pair = pair1 ?? pair2
  let pairState: PairState = PairState.LOADING
  if (pair === undefined) {
    pairState = PairState.NOT_EXISTS
  }
  if (pair) {
    pairState = PairState.EXISTS
  }
  return [pairState, pair]
}

// export function usePair(coinA: string, coinB: string): [PairState, Pair | null | undefined] {
//   const chainId = useChainId()
//   const pair = useAppSelector(
//     (state) => state.user.pairs[chainId][pairKey(coinA, coinB)] || state.user.pairs[chainId][pairKey(coinB, coinA)]
//   )
//   let pairState: PairState = PairState.LOADING
//   if (pair === undefined) {
//     pairState = PairState.NOT_EXISTS
//   }
//   if (pair) {
//     pairState = PairState.EXISTS
//   }
//   return [pairState, pair]
// }
