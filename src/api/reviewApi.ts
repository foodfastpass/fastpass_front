import type { CommonResponse } from '../types/common'
import type { Review, ReviewCreateRequest } from '../types/review'
import axiosInstance from './axiosInstance'

export const getReviewsApi = async (restaurantId: number): Promise<Review[]> => {
  const response = await axiosInstance.get<CommonResponse<Review[]>>(
    `/api/restaurants/${restaurantId}/reviews`,
  )
  return response.data.data
}

export const createReviewApi = async (
  restaurantId: number,
  request: ReviewCreateRequest,
): Promise<Review> => {
  const response = await axiosInstance.post<CommonResponse<Review>>(
    `/api/restaurants/${restaurantId}/reviews`,
    request,
  )
  return response.data.data
}
