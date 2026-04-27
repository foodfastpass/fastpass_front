import { Alert, Button, Stack } from '@mui/material'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import type { UserRole } from '../types/auth'
import ProtectedRoute from './ProtectedRoute'

interface RoleRouteProps {
  allowedRoles: UserRole[]
  children: ReactNode
}

function RoleRoute({ allowedRoles, children }: RoleRouteProps) {
  const { user } = useAuth()
  const hasRole = user?.role ? allowedRoles.includes(user.role) : false

  return (
    <ProtectedRoute>
      {hasRole ? (
        children
      ) : (
        <Stack spacing={2}>
          <Alert severity="warning">현재 계정으로 접근할 수 없는 화면입니다.</Alert>
          <Button component={Link} to="/" variant="contained">
            홈으로 이동
          </Button>
        </Stack>
      )}
    </ProtectedRoute>
  )
}

export default RoleRoute

