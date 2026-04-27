export type QueueType = 'NORMAL' | 'FAST_PASS'
export type QueueStatus = 'WAITING' | 'CALLED' | 'ENTERED' | 'CANCELLED' | 'NO_SHOW'

export interface QueueEntry {
  queueId: number
  restaurantId: number
  restaurantName: string
  userId: number
  userName: string
  partySize: number
  queueType: QueueType
  status: QueueStatus
  queueNumber: number
  estimatedWaitMinutes?: number
  createdAt?: string
}

export interface QueueJoinRequest {
  partySize: number
}

export interface OwnerQueueListResponse {
  restaurantId: number
  waitingCount: number
  fastPassCount: number
  normalCount: number
  entries: QueueEntry[]
}
