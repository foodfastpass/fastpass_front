import { Chip } from '@mui/material'
import type { FastPassProductStatus, PaymentStatus } from '../types/fastpass'
import type { QrStatus } from '../types/qr'
import type { QueueStatus, QueueType } from '../types/queue'
import type { RestaurantStatus } from '../types/restaurant'

type StatusValue =
  | QueueType
  | QueueStatus
  | PaymentStatus
  | RestaurantStatus
  | FastPassProductStatus
  | QrStatus

const statusColor = (status: StatusValue) => {
  switch (status) {
    case 'FAST_PASS':
    case 'PAID':
    case 'APPROVED':
    case 'ACTIVE':
    case 'ENTERED':
      return 'success'
    case 'CALLED':
    case 'READY':
    case 'PENDING':
      return 'warning'
    case 'CANCELLED':
    case 'NO_SHOW':
    case 'FAILED':
    case 'REJECTED':
    case 'EXPIRED':
      return 'error'
    default:
      return 'default'
  }
}

interface StatusChipProps {
  label?: string
  status: StatusValue
}

function StatusChip({ label, status }: StatusChipProps) {
  return (
    <Chip
      color={statusColor(status)}
      label={label ?? status}
      size="small"
      variant={status === 'NORMAL' ? 'outlined' : 'filled'}
    />
  )
}

export default StatusChip

