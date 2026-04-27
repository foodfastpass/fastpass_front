import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { Alert, Button, Card, CardContent, Snackbar, Stack, Typography } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import QRCode from 'react-qr-code'
import { useParams } from 'react-router-dom'
import { getQrApi } from '../api/qrApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'

function MyQrPage() {
  const { queueId } = useParams()
  const id = Number(queueId)
  const [notice, setNotice] = useState('')
  const { data, isError, isLoading } = useQuery({
    enabled: Number.isFinite(id),
    queryKey: ['qr', id],
    queryFn: () => getQrApi(id),
  })

  const copyToken = async () => {
    if (!data?.qrToken) {
      return
    }
    await navigator.clipboard.writeText(data.qrToken)
    setNotice('QR 토큰을 복사했습니다.')
  }

  if (isLoading) {
    return <LoadingBox />
  }

  if (isError || !data) {
    return <ErrorBox message="QR을 불러오지 못했습니다." />
  }

  return (
    <Stack spacing={3}>
      <Typography sx={{ fontWeight: 800 }} variant="h4">
        내 QR
      </Typography>
      <Card>
        <CardContent>
          <Stack sx={{ alignItems: 'center' }} spacing={3}>
            <QRCode value={data.qrToken} />
            <StatusChip status={data.status} />
            <Typography color="text.secondary">만료시간 {data.expiredAt}</Typography>
            <Alert severity="info" sx={{ overflowWrap: 'anywhere', width: '100%' }}>
              {data.qrToken}
            </Alert>
            <Button onClick={() => void copyToken()} startIcon={<ContentCopyIcon />} variant="contained">
              QR 토큰 복사
            </Button>
          </Stack>
        </CardContent>
      </Card>
      <Snackbar
        autoHideDuration={2500}
        message={notice}
        onClose={() => setNotice('')}
        open={Boolean(notice)}
      />
    </Stack>
  )
}

export default MyQrPage

