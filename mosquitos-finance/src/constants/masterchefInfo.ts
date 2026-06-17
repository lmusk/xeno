import { SupportedChainId } from './chains'

interface BaseMasterChefInfo {
  readonly deployerAddress: string
  readonly resourceAddress?: string
}

export type MasterChefInfoMap = { readonly [chainId: number]: BaseMasterChefInfo }

export const RESOURCES_ACCOUNT_CURSOR = "0005a97986a9d031c4567e15b797be516910cfcb4156312482efc6a19c0a30c948d80101190d44266241744264b964a37b8f09863167a12d3e70cda39376cfb4e3561e120e6c69717569646974795f706f6f6c0b4576656e747353746f72650307accf6e0d08862a8d95484273b19cc58576c1e124f27879bf640e757512a6c852056265656368054265656368000700000000000000000000000000000000000000000000000000000000000000010a6170746f735f636f696e094170746f73436f696e0007190d44266241744264b964a37b8f09863167a12d3e70cda39376cfb4e3561e12066375727665730c556e636f7272656c6174656400"

const MASTERCHEF_INFO: MasterChefInfoMap = {
  [SupportedChainId.APTOS]: {
    deployerAddress: '0x4db735a9d57f0ed393e44638540efc8e2ef2dccca3bd30c29bd09353b6285832',
    resourceAddress: '0xe1996571b77b4fc6feeae1f426f124e68ff31bb30508562106479456f6ecaabd'
  },
  [SupportedChainId.APTOS_TESTNET]: {
    deployerAddress: '0x29bbed61d3a6625c2c0038e289ae937cfe3cb9ad5f42871078e96ed49a074dac',
    resourceAddress: '0xb7c6a7f706c966691d28e6bb6fa235f217b2b9182a54f4905dec63bea111a308'
  }
}

export function getMasterChefInfo(chainId: SupportedChainId): BaseMasterChefInfo {
  if (chainId) {
    return MASTERCHEF_INFO[chainId] ?? undefined
  }
  return undefined
}

export function getMasterChefInfoOrDefault(chainId: number | undefined) {
  return getMasterChefInfo(chainId) ?? MASTERCHEF_INFO[SupportedChainId.APTOS]
}
