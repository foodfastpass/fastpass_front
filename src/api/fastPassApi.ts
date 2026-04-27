import type { CommonResponse } from '../types/common'
import type {
  FastPassOrder,
  FastPassOrderCreateRequest,
  FastPassOrderCreateResponse,
  FastPassProduct,
  FastPassProductCreateRequest,
  FastPassProductUpdateRequest,
} from '../types/fastpass'
import axiosInstance from './axiosInstance'

export const getFastPassProductsApi = async (
  restaurantId: number,
): Promise<FastPassProduct[]> => {
  const response = await axiosInstance.get<CommonResponse<FastPassProduct[]>>(
    `/api/restaurants/${restaurantId}/fast-pass/products`,
  )
  return response.data.data
}

export const createFastPassOrderApi = async (
  request: FastPassOrderCreateRequest,
): Promise<FastPassOrderCreateResponse> => {
  const response = await axiosInstance.post<CommonResponse<FastPassOrderCreateResponse>>(
    '/api/fast-pass/orders',
    request,
  )
  return response.data.data
}

export const confirmFastPassOrderApi = async (
  orderId: number,
  paymentKey: string,
): Promise<FastPassOrder> => {
  const response = await axiosInstance.post<CommonResponse<FastPassOrder>>(
    `/api/fast-pass/orders/${orderId}/confirm`,
    { paymentKey },
  )
  return response.data.data
}

export const getMyFastPassOrdersApi = async (): Promise<FastPassOrder[]> => {
  const response = await axiosInstance.get<CommonResponse<FastPassOrder[]>>(
    '/api/fast-pass/orders/me',
  )
  return response.data.data
}

export const cancelFastPassOrderApi = async (orderId: number): Promise<FastPassOrder> => {
  const response = await axiosInstance.patch<CommonResponse<FastPassOrder>>(
    `/api/fast-pass/orders/${orderId}/cancel`,
  )
  return response.data.data
}

export const createOwnerFastPassProductApi = async (
  restaurantId: number,
  request: FastPassProductCreateRequest,
): Promise<FastPassProduct> => {
  const response = await axiosInstance.post<CommonResponse<FastPassProduct>>(
    `/api/owner/restaurants/${restaurantId}/fast-pass/products`,
    request,
  )
  return response.data.data
}

export const updateOwnerFastPassProductApi = async (
  productId: number,
  request: FastPassProductUpdateRequest,
): Promise<FastPassProduct> => {
  const response = await axiosInstance.put<CommonResponse<FastPassProduct>>(
    `/api/owner/fast-pass/products/${productId}`,
    request,
  )
  return response.data.data
}
