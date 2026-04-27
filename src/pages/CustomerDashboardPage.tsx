import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber'
import ListAltIcon from '@mui/icons-material/ListAlt'
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu'
import { Button, Card, CardContent, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function CustomerDashboardPage() {
  return (
    <Stack spacing={3}>
      <div>
        <Typography sx={{ fontWeight: 800 }} variant="h4">
          고객 대시보드
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          음식점 탐색, 일반 대기, 패스트패스 주문과 QR 확인을 진행합니다.
        </Typography>
      </div>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack spacing={2}>
              <RestaurantMenuIcon color="primary" />
              <Typography sx={{ fontWeight: 800 }}>음식점 목록</Typography>
              <Button component={Link} to="/restaurants" variant="contained">
                이동
              </Button>
            </Stack>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack spacing={2}>
              <ListAltIcon color="primary" />
              <Typography sx={{ fontWeight: 800 }}>내 대기</Typography>
              <Button component={Link} to="/customer/queue" variant="contained">
                이동
              </Button>
            </Stack>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack spacing={2}>
              <ConfirmationNumberIcon color="primary" />
              <Typography sx={{ fontWeight: 800 }}>내 주문</Typography>
              <Button component={Link} to="/customer/orders" variant="contained">
                이동
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Stack>
  )
}

export default CustomerDashboardPage

