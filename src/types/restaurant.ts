export type RestaurantStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CLOSED'

export interface Restaurant {
  id: number
  ownerId: number
  ownerName: string
  name: string
  address: string
  phone?: string
  description?: string
  openTime?: string
  closeTime?: string
  status: RestaurantStatus
  createdAt?: string
  updatedAt?: string
}

export interface RestaurantCreateRequest {
  name: string
  address: string
  phone?: string
  description?: string
  openTime?: string
  closeTime?: string
}

export interface RestaurantUpdateRequest {
  name?: string
  address?: string
  phone?: string
  description?: string
  openTime?: string
  closeTime?: string
}
