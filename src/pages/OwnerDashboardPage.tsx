import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner'
import StoreIcon from '@mui/icons-material/Store'
import { Button, Card, CardContent, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function OwnerDashboardPage() {
  return (
    <Stack spacing={3}>
      <div>
        <Typography sx={{ fontWeight: 800 }} variant="h4">
          점주 대시보드
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          음식점, 패스트패스 상품, 대기열과 QR 입장을 관리합니다.
        </Typography>
      </div>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack spacing={2}>
              <StoreIcon color="primary" />
              <Typography sx={{ fontWeight: 800 }}>내 음식점</Typography>
              <Button component={Link} to="/owner/restaurants" variant="contained">
                이동
              </Button>
            </Stack>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack spacing={2}>
              <QrCodeScannerIcon color="primary" />
              <Typography sx={{ fontWeight: 800 }}>QR 검증</Typography>
              <Button component={Link} to="/owner/qr-verify" variant="contained">
                이동
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Stack>
  )
}

export default OwnerDashboardPage

