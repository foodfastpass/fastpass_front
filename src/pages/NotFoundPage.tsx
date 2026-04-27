import { Button, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <Stack sx={{ alignItems: 'center' }} spacing={2}>
      <Typography sx={{ fontWeight: 800 }} variant="h3">
        404
      </Typography>
      <Typography color="text.secondary">페이지를 찾을 수 없습니다.</Typography>
      <Button component={Link} to="/" variant="contained">
        홈으로 이동
      </Button>
    </Stack>
  )
}

export default NotFoundPage

