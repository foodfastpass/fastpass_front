import LogoutIcon from '@mui/icons-material/Logout'
import MenuIcon from '@mui/icons-material/Menu'
import {
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

interface NavItem {
  label: string
  to: string
}

function Header() {
  const navigate = useNavigate()
  const { isAuthenticated, logout, user } = useAuth()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const commonItems: NavItem[] = [
    { label: '홈', to: '/' },
    { label: '음식점 목록', to: '/restaurants' },
  ]

  const roleItems: NavItem[] =
    user?.role === 'CUSTOMER'
      ? [
          { label: '고객 대시보드', to: '/customer' },
          { label: '내 대기', to: '/customer/queue' },
          { label: '내 주문', to: '/customer/orders' },
        ]
      : user?.role === 'OWNER'
        ? [
            { label: '점주 대시보드', to: '/owner' },
            { label: '내 음식점', to: '/owner/restaurants' },
            { label: 'QR 검증', to: '/owner/qr-verify' },
          ]
        : user?.role === 'ADMIN'
          ? [
              { label: '관리자 대시보드', to: '/admin' },
              { label: '승인 대기 음식점', to: '/admin/restaurants/pending' },
            ]
          : []

  const navItems = [...commonItems, ...roleItems]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <AppBar color="inherit" elevation={0} position="sticky">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, minHeight: 68 }}>
          <Typography
            color="primary"
            component={Link}
            sx={{ fontWeight: 800, mr: 2, textDecoration: 'none' }}
            to="/"
            variant="h6"
          >
            Food FastPass
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, flex: 1, gap: 1 }}>
            {navItems.map((item) => (
              <Button
                component={NavLink}
                key={item.to}
                sx={{ '&.active': { bgcolor: 'action.selected' } }}
                to={item.to}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, flex: 1 }}>
            <IconButton
              aria-label="메뉴 열기"
              onClick={(event) => setAnchorEl(event.currentTarget)}
            >
              <MenuIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} onClose={() => setAnchorEl(null)} open={Boolean(anchorEl)}>
              {navItems.map((item) => (
                <MenuItem
                  component={Link}
                  key={item.to}
                  onClick={() => setAnchorEl(null)}
                  to={item.to}
                >
                  {item.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {isAuthenticated && user ? (
            <>
              <Chip label={`${user.name} · ${user.role}`} size="small" />
              <Button onClick={handleLogout} startIcon={<LogoutIcon />} variant="outlined">
                로그아웃
              </Button>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button component={Link} to="/login" variant="outlined">
                로그인
              </Button>
              <Button component={Link} to="/signup" variant="contained">
                회원가입
              </Button>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Header

