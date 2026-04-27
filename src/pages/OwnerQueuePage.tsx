import {
  Alert,
  Button,
  Card,
  CardContent,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { callQueueApi, enterQueueApi, getOwnerQueueApi, noShowQueueApi } from '../api/queueApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'

function OwnerQueuePage() {
  const { restaurantId } = useParams()
  const id = Number(restaurantId)
  const queryClient = useQueryClient()
  const [notice, setNotice] = useState('')
  const { data, isError, isLoading } = useQuery({
    enabled: Number.isFinite(id),
    queryKey: ['owner-queue', id],
    queryFn: () => getOwnerQueueApi(id),
  })
  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ['owner-queue', id] })
  }
  const callMutation = useMutation({
    mutationFn: callQueueApi,
    onSuccess: () => {
      setNotice('호출 처리되었습니다.')
      refresh()
    },
  })
  const enterMutation = useMutation({
    mutationFn: enterQueueApi,
    onSuccess: () => {
      setNotice('입장 처리되었습니다.')
      refresh()
    },
  })
  const noShowMutation = useMutation({
    mutationFn: noShowQueueApi,
    onSuccess: () => {
      setNotice('노쇼 처리되었습니다.')
      refresh()
    },
  })

  if (isLoading) {
    return <LoadingBox />
  }

  if (isError || !data) {
    return <ErrorBox message="대기열을 불러오지 못했습니다." />
  }

  const isPending = callMutation.isPending || enterMutation.isPending || noShowMutation.isPending

  return (
    <Stack spacing={3}>
      <Typography sx={{ fontWeight: 800 }} variant="h4">
        대기열 관리
      </Typography>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography color="text.secondary">전체 대기</Typography>
            <Typography sx={{ fontWeight: 800 }} variant="h4">
              {data.waitingCount}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography color="text.secondary">패스트패스</Typography>
            <Typography sx={{ fontWeight: 800 }} variant="h4">
              {data.fastPassCount}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography color="text.secondary">일반</Typography>
            <Typography sx={{ fontWeight: 800 }} variant="h4">
              {data.normalCount}
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      {data.entries.length === 0 ? (
        <Alert severity="info">현재 대기열이 비어 있습니다.</Alert>
      ) : (
        <Card>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>번호</TableCell>
                <TableCell>고객</TableCell>
                <TableCell>인원</TableCell>
                <TableCell>유형</TableCell>
                <TableCell>상태</TableCell>
                <TableCell align="right">관리</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.entries.map((entry) => (
                <TableRow key={entry.queueId}>
                  <TableCell>{entry.queueNumber}</TableCell>
                  <TableCell>{entry.userName}</TableCell>
                  <TableCell>{entry.partySize}</TableCell>
                  <TableCell>
                    <StatusChip status={entry.queueType} />
                  </TableCell>
                  <TableCell>
                    <StatusChip status={entry.status} />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" sx={{ justifyContent: 'flex-end' }} spacing={1}>
                      <Button
                        disabled={isPending || entry.status !== 'WAITING'}
                        onClick={() => callMutation.mutate(entry.queueId)}
                        size="small"
                        variant="outlined"
                      >
                        호출
                      </Button>
                      <Button
                        disabled={isPending || !['WAITING', 'CALLED'].includes(entry.status)}
                        onClick={() => enterMutation.mutate(entry.queueId)}
                        size="small"
                        variant="contained"
                      >
                        입장
                      </Button>
                      <Button
                        color="error"
                        disabled={isPending || !['WAITING', 'CALLED'].includes(entry.status)}
                        onClick={() => noShowMutation.mutate(entry.queueId)}
                        size="small"
                        variant="outlined"
                      >
                        노쇼
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
      {(callMutation.isError || enterMutation.isError || noShowMutation.isError) && (
        <Alert severity="error">대기열 처리에 실패했습니다.</Alert>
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

export default OwnerQueuePage

