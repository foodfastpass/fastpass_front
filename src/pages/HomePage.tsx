import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import RestaurantIcon from '@mui/icons-material/Restaurant'
import StorefrontIcon from '@mui/icons-material/Storefront'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import type { UserRole } from '../types/auth'

const dashboardPath: Record<UserRole, string> = {
  CUSTOMER: '/customer',
  OWNER: '/owner',
  ADMIN: '/admin',
}

function HomePage() {
  const navigate = useNavigate()
  const { quickLogin } = useAuth()
  const [error, setError] = useState('')
  const [loadingRole, setLoadingRole] = useState<UserRole | null>(null)

  const startAs = async (role: UserRole) => {
    try {
      setError('')
      setLoadingRole(role)
      const loginResponse = await quickLogin(role)
      navigate(dashboardPath[loginResponse.role])
    } catch {
      setError('빠른 로그인에 실패했습니다. 백엔드가 실행 중인지 확인해 주세요.')
    } finally {
      setLoadingRole(null)
    }
  }

  return (
    <Stack spacing={3}>
      <Box>
        <Typography color="primary" sx={{ fontWeight: 800 }} gutterBottom>
          Food FastPass MVP
        </Typography>
        <Typography component="h1" sx={{ fontWeight: 800 }} variant="h3">
          대기 등록부터 QR 입장까지 한 번에 확인하는 프론트
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 720 }} variant="h6">
          고객은 음식점 대기와 패스트패스 구매를 진행하고, 점주는 QR 검증과 대기열을
          처리하며, 관리자는 음식점 승인 상태를 관리합니다.
        </Typography>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack spacing={2}>
              <RestaurantIcon color="primary" />
              <Typography sx={{ fontWeight: 800 }} variant="h6">
                고객 테스트
              </Typography>
              <Button
                disabled={loadingRole !== null}
                onClick={() => void startAs('CUSTOMER')}
                variant="contained"
              >
                {loadingRole === 'CUSTOMER' ? '로그인 중' : 'CUSTOMER로 시작'}
              </Button>
            </Stack>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack spacing={2}>
              <StorefrontIcon color="primary" />
              <Typography sx={{ fontWeight: 800 }} variant="h6">
                점주 테스트
              </Typography>
              <Button
                disabled={loadingRole !== null}
                onClick={() => void startAs('OWNER')}
                variant="contained"
              >
                {loadingRole === 'OWNER' ? '로그인 중' : 'OWNER로 시작'}
              </Button>
            </Stack>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack spacing={2}>
              <AdminPanelSettingsIcon color="primary" />
              <Typography sx={{ fontWeight: 800 }} variant="h6">
                관리자 테스트
              </Typography>
              <Button
                disabled={loadingRole !== null}
                onClick={() => void startAs('ADMIN')}
                variant="contained"
              >
                {loadingRole === 'ADMIN' ? '로그인 중' : 'ADMIN으로 시작'}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      <Button component={Link} to="/restaurants" variant="outlined">
        음식점 목록 보기
      </Button>
    </Stack>
  )
}

export default HomePage

