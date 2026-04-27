import type { CommonResponse } from '../types/common'
import type { LoginRequest, LoginResponse, SignupRequest, User } from '../types/auth'
import axiosInstance from './axiosInstance'

export const loginApi = async (request: LoginRequest): Promise<LoginResponse> => {
  const response = await axiosInstance.post<CommonResponse<LoginResponse>>(
    '/api/auth/login',
    request,
  )
  return response.data.data
}

export const signupApi = async (request: SignupRequest): Promise<User> => {
  const response = await axiosInstance.post<CommonResponse<User>>(
    '/api/auth/signup',
    request,
  )
  return response.data.data
}

export const getMeApi = async (): Promise<User> => {
  const response = await axiosInstance.get<CommonResponse<User>>('/api/users/me')
  return response.data.data
}
