import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import {
  Alert,
  Button,
  Card,
  CardContent,
  Divider,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  confirmFastPassOrderApi,
  createFastPassOrderApi,
  getFastPassProductsApi,
} from '../api/fastPassApi'
import { joinQueueApi } from '../api/queueApi'
import { getRestaurantApi } from '../api/restaurantApi'
import { createReviewApi, getReviewsApi } from '../api/reviewApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'
import { useAuth } from '../contexts/AuthContext'
import type { FastPassOrderCreateResponse } from '../types/fastpass'

function RestaurantDetailPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { restaurantId } = useParams()
  const id = Number(restaurantId)
  const { user } = useAuth()
  const [normalPartySize, setNormalPartySize] = useState(2)
  const [fastPartySize, setFastPartySize] = useState(2)
  const [pendingOrder, setPendingOrder] = useState<FastPassOrderCreateResponse | null>(null)
  const [rating, setRating] = useState(5)
  const [content, setContent] = useState('')
  const [notice, setNotice] = useState('')

  const restaurantQuery = useQuery({
    enabled: Number.isFinite(id),
    queryKey: ['restaurant', id],
    queryFn: () => getRestaurantApi(id),
  })
  const productsQuery = useQuery({
    enabled: Number.isFinite(id),
    queryKey: ['fast-pass-products', id],
    queryFn: () => getFastPassProductsApi(id),
  })
  const reviewsQuery = useQuery({
    enabled: Number.isFinite(id),
    queryKey: ['reviews', id],
    queryFn: () => getReviewsApi(id),
  })

  const joinMutation = useMutation({
    mutationFn: () => joinQueueApi(id, { partySize: normalPartySize }),
    onSuccess: () => {
      setNotice('일반 대기 등록이 완료되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['my-queue'] })
      navigate('/customer/queue')
    },
  })

  const createOrderMutation = useMutation({
    mutationFn: (productId: number) =>
      createFastPassOrderApi({ restaurantId: id, productId, partySize: fastPartySize }),
    onSuccess: (order) => {
      setPendingOrder(order)
      setNotice('패스트패스 주문이 생성되었습니다. Mock 결제를 완료해 주세요.')
    },
  })

  const confirmMutation = useMutation({
    mutationFn: (orderId: number) =>
      confirmFastPassOrderApi(orderId, `mock-payment-${orderId}-${Date.now()}`),
    onSuccess: (order) => {
      setNotice('Mock 결제가 완료되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['my-orders'] })
      if (order.queueId) {
        navigate(`/customer/qr/${order.queueId}`)
      }
    },
  })

  const reviewMutation = useMutation({
    mutationFn: () => createReviewApi(id, { rating, content }),
    onSuccess: () => {
      setContent('')
      setRating(5)
      setNotice('리뷰가 등록되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['reviews', id] })
    },
  })

  const submitReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    reviewMutation.mutate()
  }

  if (restaurantQuery.isLoading) {
    return <LoadingBox />
  }

  if (restaurantQuery.isError || !restaurantQuery.data) {
    return <ErrorBox message="음식점 상세 정보를 불러오지 못했습니다." />
  }

  const restaurant = restaurantQuery.data
  const products = productsQuery.data ?? []
  const reviews = reviewsQuery.data ?? []

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" sx={{ justifyContent: 'space-between' }} spacing={1}>
              <Typography sx={{ fontWeight: 800 }} variant="h4">
                {restaurant.name}
              </Typography>
              <StatusChip status={restaurant.status} />
            </Stack>
            <Typography color="text.secondary">{restaurant.address}</Typography>
            <Typography>{restaurant.description || '등록된 소개가 없습니다.'}</Typography>
            <Typography color="text.secondary">
              운영시간 {restaurant.openTime ?? '-'} ~ {restaurant.closeTime ?? '-'} · 전화{' '}
              {restaurant.phone ?? '-'}
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      {user?.role === 'CUSTOMER' && (
        <Card>
          <CardContent>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <TextField
                label="일반 대기 인원"
                onChange={(event) => setNormalPartySize(Number(event.target.value))}
                type="number"
                value={normalPartySize}
              />
              <Button
                disabled={joinMutation.isPending}
                onClick={() => joinMutation.mutate()}
                variant="contained"
              >
                일반 대기 등록
              </Button>
            </Stack>
            {joinMutation.isError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                대기 등록에 실패했습니다.
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography sx={{ fontWeight: 800 }} variant="h5">
              패스트패스 상품
            </Typography>
            {productsQuery.isLoading && <LoadingBox message="상품을 불러오는 중입니다." />}
            {productsQuery.isError && <ErrorBox message="패스트패스 상품을 불러오지 못했습니다." />}
            <TextField
              label="패스트패스 인원"
              onChange={(event) => setFastPartySize(Number(event.target.value))}
              sx={{ maxWidth: 240 }}
              type="number"
              value={fastPartySize}
            />
            {products.length === 0 ? (
              <Alert severity="info">판매 중인 패스트패스 상품이 없습니다.</Alert>
            ) : (
              <Stack direction={{ xs: 'column', md: 'row' }} sx={{ flexWrap: 'wrap', gap: 2 }}>
                {products.map((product) => (
                  <Card key={product.id} variant="outlined" sx={{ width: { xs: '100%', md: 320 } }}>
                    <CardContent>
                      <Stack spacing={1.5}>
                        <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                          <Typography sx={{ fontWeight: 800 }}>{product.name}</Typography>
                          <StatusChip status={product.status} />
                        </Stack>
                        <Typography>{product.price.toLocaleString()}원</Typography>
                        <Typography color="text.secondary">
                          남은 수량 {product.availableCount} / {product.maxDailyCount}
                        </Typography>
                        <Typography color="text.secondary">
                          {product.startTime ?? '-'} ~ {product.endTime ?? '-'}
                        </Typography>
                        {user?.role === 'CUSTOMER' && (
                          <Button
                            disabled={createOrderMutation.isPending}
                            onClick={() => createOrderMutation.mutate(product.id)}
                            variant="contained"
                          >
                            구매
                          </Button>
                        )}
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            )}
            {pendingOrder && (
              <Alert
                action={
                  <Button
                    color="inherit"
                    disabled={confirmMutation.isPending}
                    onClick={() => confirmMutation.mutate(pendingOrder.orderId)}
                    size="small"
                    startIcon={<ContentCopyIcon />}
                  >
                    Mock 결제 완료
                  </Button>
                }
                severity="info"
              >
                주문 #{pendingOrder.orderId} · 결제금액 {pendingOrder.amount.toLocaleString()}원
              </Alert>
            )}
            {(createOrderMutation.isError || confirmMutation.isError) && (
              <Alert severity="error">패스트패스 처리에 실패했습니다.</Alert>
            )}
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography sx={{ fontWeight: 800 }} variant="h5">
              리뷰
            </Typography>
            {reviews.length === 0 ? (
              <Alert severity="info">등록된 리뷰가 없습니다.</Alert>
            ) : (
              reviews.map((review) => (
                <Stack key={review.id} spacing={1}>
                  <Typography sx={{ fontWeight: 700 }}>
                    {review.userName} · {review.rating}점
                  </Typography>
                  <Typography>{review.content}</Typography>
                  <Divider />
                </Stack>
              ))
            )}
            {user?.role === 'CUSTOMER' && (
              <Stack component="form" onSubmit={submitReview} spacing={2}>
                <TextField
                  label="평점"
                  onChange={(event) => setRating(Number(event.target.value))}
                  type="number"
                  value={rating}
                />
                <TextField
                  label="리뷰 내용"
                  multiline
                  onChange={(event) => setContent(event.target.value)}
                  rows={3}
                  value={content}
                />
                <Button disabled={reviewMutation.isPending} type="submit" variant="outlined">
                  리뷰 작성
                </Button>
              </Stack>
            )}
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

export default RestaurantDetailPage

