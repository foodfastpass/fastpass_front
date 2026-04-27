import {
  Alert,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import type { UserRole } from '../types/auth'

const dashboardPath: Record<UserRole, string> = {
  CUSTOMER: '/customer',
  OWNER: '/owner',
  ADMIN: '/admin',
}

function LoginPage() {
  const navigate = useNavigate()
  const { login, quickLogin } = useAuth()
  const [email, setEmail] = useState('customer@fastpass.com')
  const [password, setPassword] = useState('customer1234!')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      setLoading(true)
      setError('')
      const response = await login(email, password)
      navigate(dashboardPath[response.role])
    } catch {
      setError('로그인에 실패했습니다. 이메일과 비밀번호를 확인해 주세요.')
    } finally {
      setLoading(false)
    }
  }

  const quick = async (role: UserRole) => {
    try {
      setLoading(true)
      setError('')
      const response = await quickLogin(role)
      navigate(dashboardPath[response.role])
    } catch {
      setError('빠른 로그인에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Stack sx={{ alignItems: 'center' }}>
      <Card sx={{ maxWidth: 480, width: '100%' }}>
        <CardContent>
          <Stack component="form" onSubmit={(event) => void submit(event)} spacing={2}>
            <Typography sx={{ fontWeight: 800 }} variant="h4">
              로그인
            </Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="이메일"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
            <TextField
              label="비밀번호"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
            <Button disabled={loading} type="submit" variant="contained">
              로그인
            </Button>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <Button disabled={loading} onClick={() => void quick('CUSTOMER')} variant="outlined">
                CUSTOMER
              </Button>
              <Button disabled={loading} onClick={() => void quick('OWNER')} variant="outlined">
                OWNER
              </Button>
              <Button disabled={loading} onClick={() => void quick('ADMIN')} variant="outlined">
                ADMIN
              </Button>
            </Stack>
            <Button component={Link} to="/signup">
              회원가입으로 이동
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default LoginPage

