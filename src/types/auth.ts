export type UserRole = 'CUSTOMER' | 'OWNER' | 'ADMIN'

export type UserStatus = 'ACTIVE' | 'BLOCKED' | 'DELETED'

export interface User {
  id: number
  email: string
  name: string
  phone?: string
  role: UserRole
  status?: UserStatus
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  tokenType: string
  userId: number
  email: string
  name: string
  role: UserRole
}

export interface SignupRequest {
  email: string
  password: string
  name: string
  phone?: string
  role?: UserRole
}
