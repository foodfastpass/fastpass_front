import {
  Alert,
  Button,
  Card,
  CardContent,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cancelQueueApi, getMyQueueApi } from '../api/queueApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'

function MyQueuePage() {
  const queryClient = useQueryClient()
  const [notice, setNotice] = useState('')
  const { data, isError, isLoading } = useQuery({
    queryKey: ['my-queue'],
    queryFn: getMyQueueApi,
  })
  const cancelMutation = useMutation({
    mutationFn: cancelQueueApi,
    onSuccess: () => {
      setNotice('대기가 취소되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['my-queue'] })
    },
  })

  if (isLoading) {
    return <LoadingBox />
  }

  if (isError) {
    return <ErrorBox message="내 대기 목록을 불러오지 못했습니다." />
  }

  const queues = data ?? []

  return (
    <Stack spacing={3}>
      <Typography sx={{ fontWeight: 800 }} variant="h4">
        내 대기
      </Typography>
      {queues.length === 0 ? (
        <Alert severity="info">현재 대기 내역이 없습니다.</Alert>
      ) : (
        queues.map((queue) => (
          <Card key={queue.queueId}>
            <CardContent>
              <Stack direction={{ xs: 'column', md: 'row' }} sx={{ justifyContent: 'space-between' }} spacing={2}>
                <Stack spacing={1}>
                  <Typography sx={{ fontWeight: 800 }} variant="h6">
                    {queue.restaurantName}
                  </Typography>
                  <Typography color="text.secondary">
                    대기번호 {queue.queueNumber} · {queue.partySize}명 · 예상{' '}
                    {queue.estimatedWaitMinutes ?? '-'}분
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <StatusChip status={queue.queueType} />
                    <StatusChip status={queue.status} />
                  </Stack>
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                  <Button component={Link} to={`/customer/qr/${queue.queueId}`} variant="contained">
                    QR 보기
                  </Button>
                  <Button
                    color="error"
                    disabled={cancelMutation.isPending || queue.status !== 'WAITING'}
                    onClick={() => cancelMutation.mutate(queue.queueId)}
                    variant="outlined"
                  >
                    대기 취소
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))
      )}
      {cancelMutation.isError && <Alert severity="error">대기 취소에 실패했습니다.</Alert>}
      <Snackbar
        autoHideDuration={2500}
        message={notice}
        onClose={() => setNotice('')}
        open={Boolean(notice)}
      />
    </Stack>
  )
}

export default MyQueuePage

