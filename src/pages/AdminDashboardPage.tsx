import FactCheckIcon from '@mui/icons-material/FactCheck'
import { Button, Card, CardContent, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function AdminDashboardPage() {
  return (
    <Stack spacing={3}>
      <div>
        <Typography sx={{ fontWeight: 800 }} variant="h4">
          관리자 대시보드
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          승인 대기 음식점을 검토하고 승인 또는 거절 처리합니다.
        </Typography>
      </div>
      <Card sx={{ maxWidth: 420 }}>
        <CardContent>
          <Stack spacing={2}>
            <FactCheckIcon color="primary" />
            <Typography sx={{ fontWeight: 800 }}>승인 대기 음식점</Typography>
            <Button component={Link} to="/admin/restaurants/pending" variant="contained">
              이동
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default AdminDashboardPage

