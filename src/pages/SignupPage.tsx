import {
  Alert,
  Button,
  Card,
  CardContent,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { signupApi } from '../api/authApi'
import type { UserRole } from '../types/auth'

function SignupPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState<UserRole>('CUSTOMER')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      setLoading(true)
      setError('')
      await signupApi({ email, password, name, phone, role })
      navigate('/login')
    } catch {
      setError('회원가입에 실패했습니다. 입력값을 확인해 주세요.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Stack sx={{ alignItems: 'center' }}>
      <Card sx={{ maxWidth: 520, width: '100%' }}>
        <CardContent>
          <Stack component="form" onSubmit={(event) => void submit(event)} spacing={2}>
            <Typography sx={{ fontWeight: 800 }} variant="h4">
              회원가입
            </Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField label="이메일" onChange={(e) => setEmail(e.target.value)} required value={email} />
            <TextField
              label="비밀번호"
              onChange={(e) => setPassword(e.target.value)}
              required
              type="password"
              value={password}
            />
            <TextField label="이름" onChange={(e) => setName(e.target.value)} required value={name} />
            <TextField label="전화번호" onChange={(e) => setPhone(e.target.value)} value={phone} />
            <TextField
              label="역할"
              onChange={(e) => setRole(e.target.value as UserRole)}
              select
              value={role}
            >
              <MenuItem value="CUSTOMER">CUSTOMER</MenuItem>
              <MenuItem value="OWNER">OWNER</MenuItem>
              <MenuItem value="ADMIN">ADMIN</MenuItem>
            </TextField>
            <Button disabled={loading} type="submit" variant="contained">
              가입하기
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default SignupPage

