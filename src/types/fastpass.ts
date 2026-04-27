export type FastPassProductStatus = 'ACTIVE' | 'INACTIVE'
export type PaymentStatus = 'READY' | 'PAID' | 'FAILED' | 'CANCELLED' | 'REFUNDED'

export interface FastPassProduct {
  id: number
  restaurantId: number
  restaurantName: string
  name: string
  price: number
  maxDailyCount: number
  availableCount: number
  startTime?: string
  endTime?: string
  status: FastPassProductStatus
  createdAt?: string
}

export interface FastPassProductCreateRequest {
  name: string
  price: number
  maxDailyCount: number
  availableCount: number
  startTime?: string
  endTime?: string
}

export interface FastPassProductUpdateRequest extends Partial<FastPassProductCreateRequest> {
  status?: FastPassProductStatus
}

export interface FastPassOrderCreateRequest {
  restaurantId: number
  productId: number
  partySize: number
}

export interface FastPassOrderCreateResponse {
  orderId: number
  amount: number
  paymentStatus: PaymentStatus
  paymentUrl: string
}

export interface FastPassOrder {
  orderId: number
  restaurantId: number
  restaurantName: string
  productId: number
  productName: string
  amount: number
  paymentStatus: PaymentStatus
  queueId?: number
  orderedAt?: string
  paidAt?: string
  cancelledAt?: string
}
