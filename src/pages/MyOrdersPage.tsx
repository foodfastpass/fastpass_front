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
import {
  cancelFastPassOrderApi,
  confirmFastPassOrderApi,
  getMyFastPassOrdersApi,
} from '../api/fastPassApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'

function MyOrdersPage() {
  const queryClient = useQueryClient()
  const [notice, setNotice] = useState('')
  const { data, isError, isLoading } = useQuery({
    queryKey: ['my-orders'],
    queryFn: getMyFastPassOrdersApi,
  })
  const confirmMutation = useMutation({
    mutationFn: (orderId: number) =>
      confirmFastPassOrderApi(orderId, `mock-payment-${orderId}-${Date.now()}`),
    onSuccess: () => {
      setNotice('Mock 결제가 완료되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['my-orders'] })
      void queryClient.invalidateQueries({ queryKey: ['my-queue'] })
    },
  })
  const cancelMutation = useMutation({
    mutationFn: cancelFastPassOrderApi,
    onSuccess: () => {
      setNotice('주문이 취소되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['my-orders'] })
    },
  })

  if (isLoading) {
    return <LoadingBox />
  }

  if (isError) {
    return <ErrorBox message="내 주문 목록을 불러오지 못했습니다." />
  }

  const orders = data ?? []

  return (
    <Stack spacing={3}>
      <Typography sx={{ fontWeight: 800 }} variant="h4">
        내 패스트패스 주문
      </Typography>
      {orders.length === 0 ? (
        <Alert severity="info">주문 내역이 없습니다.</Alert>
      ) : (
        orders.map((order) => (
          <Card key={order.orderId}>
            <CardContent>
              <Stack direction={{ xs: 'column', md: 'row' }} sx={{ justifyContent: 'space-between' }} spacing={2}>
                <Stack spacing={1}>
                  <Typography sx={{ fontWeight: 800 }} variant="h6">
                    {order.restaurantName} · {order.productName}
                  </Typography>
                  <Typography color="text.secondary">
                    주문 #{order.orderId} · {order.amount.toLocaleString()}원
                  </Typography>
                  <StatusChip status={order.paymentStatus} />
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                  {order.paymentStatus === 'READY' && (
                    <Button
                      disabled={confirmMutation.isPending}
                      onClick={() => confirmMutation.mutate(order.orderId)}
                      variant="contained"
                    >
                      Mock 결제 완료
                    </Button>
                  )}
                  {order.paymentStatus === 'PAID' && order.queueId && (
                    <Button component={Link} to={`/customer/qr/${order.queueId}`} variant="contained">
                      QR 보기
                    </Button>
                  )}
                  <Button
                    color="error"
                    disabled={cancelMutation.isPending || order.paymentStatus === 'CANCELLED'}
                    onClick={() => cancelMutation.mutate(order.orderId)}
                    variant="outlined"
                  >
                    주문 취소
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))
      )}
      {(confirmMutation.isError || cancelMutation.isError) && (
        <Alert severity="error">주문 처리에 실패했습니다.</Alert>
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

export default MyOrdersPage

