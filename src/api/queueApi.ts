import type { CommonResponse } from '../types/common'
import type { OwnerQueueListResponse, QueueEntry, QueueJoinRequest } from '../types/queue'
import axiosInstance from './axiosInstance'

export const joinQueueApi = async (
  restaurantId: number,
  request: QueueJoinRequest,
): Promise<QueueEntry> => {
  const response = await axiosInstance.post<CommonResponse<QueueEntry>>(
    `/api/restaurants/${restaurantId}/queue`,
    request,
  )
  return response.data.data
}

export const getMyQueueApi = async (): Promise<QueueEntry[]> => {
  const response = await axiosInstance.get<CommonResponse<QueueEntry[]>>('/api/queue/me')
  return response.data.data
}

export const cancelQueueApi = async (queueId: number): Promise<QueueEntry> => {
  const response = await axiosInstance.patch<CommonResponse<QueueEntry>>(
    `/api/queue/${queueId}/cancel`,
  )
  return response.data.data
}

export const getOwnerQueueApi = async (
  restaurantId: number,
): Promise<OwnerQueueListResponse> => {
  const response = await axiosInstance.get<CommonResponse<OwnerQueueListResponse>>(
    `/api/owner/restaurants/${restaurantId}/queue`,
  )
  return response.data.data
}

export const callQueueApi = async (queueId: number): Promise<QueueEntry> => {
  const response = await axiosInstance.patch<CommonResponse<QueueEntry>>(
    `/api/owner/queue/${queueId}/call`,
  )
  return response.data.data
}

export const enterQueueApi = async (queueId: number): Promise<QueueEntry> => {
  const response = await axiosInstance.patch<CommonResponse<QueueEntry>>(
    `/api/owner/queue/${queueId}/enter`,
  )
  return response.data.data
}

export const noShowQueueApi = async (queueId: number): Promise<QueueEntry> => {
  const response = await axiosInstance.patch<CommonResponse<QueueEntry>>(
    `/api/owner/queue/${queueId}/no-show`,
  )
  return response.data.data
}
