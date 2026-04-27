import { Box, CircularProgress, Stack, Typography } from '@mui/material'

interface LoadingBoxProps {
  message?: string
}

function LoadingBox({ message = '불러오는 중입니다.' }: LoadingBoxProps) {
  return (
    <Box sx={{ display: 'grid', minHeight: 220, placeItems: 'center' }}>
      <Stack sx={{ alignItems: 'center' }} spacing={2}>
        <CircularProgress />
        <Typography color="text.secondary">{message}</Typography>
      </Stack>
    </Box>
  )
}

export default LoadingBox

