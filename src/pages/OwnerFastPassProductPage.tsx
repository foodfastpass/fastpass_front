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
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import {
  createOwnerFastPassProductApi,
  getFastPassProductsApi,
  updateOwnerFastPassProductApi,
} from '../api/fastPassApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'

function OwnerFastPassProductPage() {
  const { restaurantId } = useParams()
  const id = Number(restaurantId)
  const queryClient = useQueryClient()
  const [notice, setNotice] = useState('')
  const [form, setForm] = useState({
    name: '',
    price: 10000,
    maxDailyCount: 20,
    availableCount: 20,
    startTime: '11:30',
    endTime: '13:30',
  })
  const { data, isError, isLoading } = useQuery({
    enabled: Number.isFinite(id),
    queryKey: ['fast-pass-products', id],
    queryFn: () => getFastPassProductsApi(id),
  })
  const createMutation = useMutation({
    mutationFn: () => createOwnerFastPassProductApi(id, form),
    onSuccess: () => {
      setNotice('상품이 생성되었습니다.')
      setForm({
        name: '',
        price: 10000,
        maxDailyCount: 20,
        availableCount: 20,
        startTime: '11:30',
        endTime: '13:30',
      })
      void queryClient.invalidateQueries({ queryKey: ['fast-pass-products', id] })
    },
  })
  const toggleMutation = useMutation({
    mutationFn: ({ productId, active }: { productId: number; active: boolean }) =>
      updateOwnerFastPassProductApi(productId, { status: active ? 'ACTIVE' : 'INACTIVE' }),
    onSuccess: () => {
      setNotice('상품 상태가 변경되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['fast-pass-products', id] })
    },
  })

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    createMutation.mutate()
  }

  if (isLoading) {
    return <LoadingBox />
  }

  if (isError) {
    return <ErrorBox message="패스트패스 상품을 불러오지 못했습니다." />
  }

  const products = data ?? []

  return (
    <Stack spacing={3}>
      <Typography sx={{ fontWeight: 800 }} variant="h4">
        패스트패스 상품 관리
      </Typography>
      <Card>
        <CardContent>
          <Stack component="form" onSubmit={submit} spacing={2}>
            <Typography sx={{ fontWeight: 800 }} variant="h6">
              상품 생성
            </Typography>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <TextField
                label="상품명"
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                required
                value={form.name}
              />
              <TextField
                label="가격"
                onChange={(e) => setForm((prev) => ({ ...prev, price: Number(e.target.value) }))}
                required
                type="number"
                value={form.price}
              />
              <TextField
                label="최대수량"
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, maxDailyCount: Number(e.target.value) }))
                }
                required
                type="number"
                value={form.maxDailyCount}
              />
              <TextField
                label="남은수량"
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, availableCount: Number(e.target.value) }))
                }
                required
                type="number"
                value={form.availableCount}
              />
            </Stack>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <TextField
                label="시작시간"
                onChange={(e) => setForm((prev) => ({ ...prev, startTime: e.target.value }))}
                type="time"
                value={form.startTime}
              />
              <TextField
                label="종료시간"
                onChange={(e) => setForm((prev) => ({ ...prev, endTime: e.target.value }))}
                type="time"
                value={form.endTime}
              />
              <Button disabled={createMutation.isPending} type="submit" variant="contained">
                생성
              </Button>
            </Stack>
            {createMutation.isError && <Alert severity="error">상품 생성에 실패했습니다.</Alert>}
          </Stack>
        </CardContent>
      </Card>

      {products.length === 0 ? (
        <Alert severity="info">등록된 상품이 없습니다.</Alert>
      ) : (
        <Stack direction={{ xs: 'column', md: 'row' }} sx={{ flexWrap: 'wrap', gap: 2 }}>
          {products.map((product) => (
            <Card key={product.id} sx={{ width: { xs: '100%', md: 340 } }}>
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
                  <Button
                    disabled={toggleMutation.isPending}
                    onClick={() =>
                      toggleMutation.mutate({
                        productId: product.id,
                        active: product.status !== 'ACTIVE',
                      })
                    }
                    variant="outlined"
                  >
                    {product.status === 'ACTIVE' ? '비활성화' : '활성화'}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
      {toggleMutation.isError && <Alert severity="error">상품 상태 변경에 실패했습니다.</Alert>}
      <Snackbar
        autoHideDuration={2500}
        message={notice}
        onClose={() => setNotice('')}
        open={Boolean(notice)}
      />
    </Stack>
  )
}

export default OwnerFastPassProductPage

