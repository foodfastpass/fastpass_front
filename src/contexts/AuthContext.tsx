import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { getMeApi, loginApi } from '../api/authApi'
import type { LoginResponse, User, UserRole } from '../types/auth'

interface AuthContextValue {
  accessToken: string | null
  isAuthenticated: boolean
  loading: boolean
  user: User | null
  login: (email: string, password: string) => Promise<LoginResponse>
  logout: () => void
  fetchMe: () => Promise<void>
  quickLogin: (role: UserRole) => Promise<LoginResponse>
}

const quickLoginAccounts: Record<UserRole, { email: string; password: string }> = {
  CUSTOMER: {
    email: 'customer@fastpass.com',
    password: 'customer1234!',
  },
  OWNER: {
    email: 'owner@fastpass.com',
    password: 'owner1234!',
  },
  ADMIN: {
    email: 'admin@fastpass.com',
    password: 'admin1234!',
  },
}

const AuthContext = createContext<AuthContextValue | null>(null)

const toUser = (loginResponse: LoginResponse): User => ({
  id: loginResponse.userId,
  email: loginResponse.email,
  name: loginResponse.name,
  role: loginResponse.role,
})

export function AuthProvider({ children }: PropsWithChildren) {
  const [accessToken, setAccessToken] = useState<string | null>(() =>
    localStorage.getItem('accessToken'),
  )
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('accessToken')))

  const logout = useCallback(() => {
    localStorage.removeItem('accessToken')
    setAccessToken(null)
    setUser(null)
  }, [])

  const fetchMe = useCallback(async () => {
    const storedAccessToken = localStorage.getItem('accessToken')

    if (!storedAccessToken) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const me = await getMeApi()
      setAccessToken(storedAccessToken)
      setUser(me)
    } catch {
      logout()
    } finally {
      setLoading(false)
    }
  }, [logout])

  const login = useCallback(async (email: string, password: string) => {
    const response = await loginApi({ email, password })
    localStorage.setItem('accessToken', response.accessToken)
    setAccessToken(response.accessToken)
    setUser(toUser(response))
    return response
  }, [])

  const quickLogin = useCallback(
    (role: UserRole) => {
      const account = quickLoginAccounts[role]
      return login(account.email, account.password)
    },
    [login],
  )

  useEffect(() => {
    void fetchMe()
  }, [fetchMe])

  const value = useMemo<AuthContextValue>(
    () => ({
      accessToken,
      isAuthenticated: Boolean(accessToken),
      loading,
      user,
      login,
      logout,
      fetchMe,
      quickLogin,
    }),
    [accessToken, fetchMe, loading, login, logout, quickLogin, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth는 AuthProvider 안에서만 사용할 수 있습니다.')
  }

  return context
}

