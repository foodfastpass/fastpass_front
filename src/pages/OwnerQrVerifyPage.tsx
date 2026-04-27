import {
  Alert,
  Button,
  Card,
  CardContent,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useQrApi, verifyQrApi } from '../api/qrApi'
import StatusChip from '../components/StatusChip'
import type { QrVerifyResponse } from '../types/qr'

function OwnerQrVerifyPage() {
  const [qrToken, setQrToken] = useState('')
  const [result, setResult] = useState<QrVerifyResponse | null>(null)
  const [notice, setNotice] = useState('')
  const verifyMutation = useMutation({
    mutationFn: verifyQrApi,
    onSuccess: (response) => {
      setResult(response)
      setNotice(response.message)
    },
  })
  const useMutationResult = useMutation({
    mutationFn: useQrApi,
    onSuccess: (response) => {
      setResult(response)
      setNotice('입장 처리가 완료되었습니다.')
    },
  })

  return (
    <Stack spacing={3}>
      <Typography sx={{ fontWeight: 800 }} variant="h4">
        QR 수동 검증
      </Typography>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <TextField
              label="qrToken"
              multiline
              onChange={(event) => setQrToken(event.target.value)}
              rows={3}
              value={qrToken}
            />
            <Button
              disabled={verifyMutation.isPending || !qrToken.trim()}
              onClick={() => verifyMutation.mutate(qrToken.trim())}
              variant="contained"
            >
              QR 검증
            </Button>
            {verifyMutation.isError && <Alert severity="error">QR 검증에 실패했습니다.</Alert>}
          </Stack>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardContent>
            <Stack spacing={1.5}>
              <Typography sx={{ fontWeight: 800 }} variant="h6">
                검증 결과
              </Typography>
              <Alert severity={result.valid ? 'success' : 'warning'}>{result.message}</Alert>
              <Typography>고객명: {result.userName}</Typography>
              <Typography>음식점: {result.restaurantName}</Typography>
              <Typography>인원수: {result.partySize}</Typography>
              <Stack direction="row" spacing={1}>
                <StatusChip status={result.queueType} />
                <StatusChip status={result.queueStatus} />
              </Stack>
              <Button
                disabled={!result.valid || useMutationResult.isPending}
                onClick={() => useMutationResult.mutate(qrToken.trim())}
                variant="contained"
              >
                입장 처리
              </Button>
              {useMutationResult.isError && <Alert severity="error">입장 처리에 실패했습니다.</Alert>}
            </Stack>
          </CardContent>
        </Card>
      )}
      <Snackbar
        autoHideDuration={2500}
        message={notice}
        onClose={() => setNotice('')}
        open={Boolean(notice)}
      />
    </Stack>
  )
}

export default OwnerQrVerifyPage

