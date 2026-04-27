import type { CommonResponse } from '../types/common'
import type {
  Restaurant,
  RestaurantCreateRequest,
  RestaurantUpdateRequest,
} from '../types/restaurant'
import axiosInstance from './axiosInstance'

export const getRestaurantsApi = async (): Promise<Restaurant[]> => {
  const response = await axiosInstance.get<CommonResponse<Restaurant[]>>('/api/restaurants')
  return response.data.data
}

export const getRestaurantApi = async (restaurantId: number): Promise<Restaurant> => {
  const response = await axiosInstance.get<CommonResponse<Restaurant>>(
    `/api/restaurants/${restaurantId}`,
  )
  return response.data.data
}

export const createRestaurantApi = async (
  request: RestaurantCreateRequest,
): Promise<Restaurant> => {
  const response = await axiosInstance.post<CommonResponse<Restaurant>>(
    '/api/restaurants',
    request,
  )
  return response.data.data
}

export const updateOwnerRestaurantApi = async (
  restaurantId: number,
  request: RestaurantUpdateRequest,
): Promise<Restaurant> => {
  const response = await axiosInstance.put<CommonResponse<Restaurant>>(
    `/api/owner/restaurants/${restaurantId}`,
    request,
  )
  return response.data.data
}

export const getPendingRestaurantsApi = async (): Promise<Restaurant[]> => {
  const response = await axiosInstance.get<CommonResponse<Restaurant[]>>(
    '/api/admin/restaurants/pending',
  )
  return response.data.data
}

export const approveRestaurantApi = async (restaurantId: number): Promise<Restaurant> => {
  const response = await axiosInstance.patch<CommonResponse<Restaurant>>(
    `/api/admin/restaurants/${restaurantId}/approve`,
  )
  return response.data.data
}

export const rejectRestaurantApi = async (restaurantId: number): Promise<Restaurant> => {
  const response = await axiosInstance.patch<CommonResponse<Restaurant>>(
    `/api/admin/restaurants/${restaurantId}/reject`,
  )
  return response.data.data
}
