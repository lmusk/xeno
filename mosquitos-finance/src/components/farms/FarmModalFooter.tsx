import { Trans } from '@lingui/macro'
import { Text } from 'rebass'

import { ButtonGray, ButtonPrimary } from '../Button'
import { RowBetween } from '../Row'

export default function FarmModalFooter({
  txHash,
  onConfirm,
  onDismiss,
  disabledConfirm,
}: {
  txHash: string | undefined
  onConfirm: () => void
  disabledConfirm: boolean
  onDismiss: () => void
}) {
  return (
    <>
      <RowBetween>
        <ButtonGray onClick={onDismiss} style={{ width: "43%" }} >
          <Text fontSize={16} fontWeight={400}>
            <Trans>Cancel</Trans>
          </Text>
        </ButtonGray>
        <ButtonPrimary onClick={onConfirm} disabled={disabledConfirm} style={{ width: "43%" }} >
          <Text fontSize={16} fontWeight={400}>
            <Trans>Confirm</Trans>
          </Text>
        </ButtonPrimary>
      </RowBetween>
    </>
  )
}
