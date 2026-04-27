import type { QueueStatus, QueueType } from './queue'

export type QrStatus = 'ACTIVE' | 'USED' | 'EXPIRED'

export interface QrResponse {
  queueId: number
  qrToken: string
  status: QrStatus
  expiredAt: string
  createdAt?: string
}

export interface QrVerifyRequest {
  qrToken: string
}

export interface QrVerifyResponse {
  valid: boolean
  queueId: number
  restaurantId: number
  restaurantName: string
  userName: string
  partySize: number
  queueType: QueueType
  queueStatus: QueueStatus
  message: string
}
