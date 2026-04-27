export interface Review {
  id: number
  restaurantId: number
  userId: number
  userName: string
  rating: number
  content: string
  createdAt: string
}

export interface ReviewCreateRequest {
  rating: number
  content: string
}
