import type { CommonResponse } from '../types/common'
import type { QrResponse, QrVerifyResponse } from '../types/qr'
import axiosInstance from './axiosInstance'

export const getQrApi = async (queueId: number): Promise<QrResponse> => {
  const response = await axiosInstance.get<CommonResponse<QrResponse>>(
    `/api/queue/${queueId}/qr`,
  )
  return response.data.data
}

export const verifyQrApi = async (qrToken: string): Promise<QrVerifyResponse> => {
  const response = await axiosInstance.post<CommonResponse<QrVerifyResponse>>(
    '/api/owner/qr/verify',
    { qrToken },
  )
  return response.data.data
}

export const useQrApi = async (qrToken: string): Promise<QrVerifyResponse> => {
  const response = await axiosInstance.post<CommonResponse<QrVerifyResponse>>(
    '/api/owner/qr/use',
    { qrToken },
  )
  return response.data.data
}
