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
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { createRestaurantApi, getRestaurantsApi } from '../api/restaurantApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'
import { useAuth } from '../contexts/AuthContext'

function OwnerRestaurantPage() {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    description: '',
    openTime: '11:00',
    closeTime: '21:00',
  })
  const [notice, setNotice] = useState('')
  const { data, isError, isLoading } = useQuery({
    queryKey: ['restaurants'],
    queryFn: getRestaurantsApi,
  })
  const restaurants = useMemo(
    () => (data ?? []).filter((restaurant) => restaurant.ownerId === user?.id),
    [data, user?.id],
  )
  const createMutation = useMutation({
    mutationFn: () => createRestaurantApi(form),
    onSuccess: () => {
      setNotice('음식점 등록 요청이 완료되었습니다.')
      setForm({
        name: '',
        address: '',
        phone: '',
        description: '',
        openTime: '11:00',
        closeTime: '21:00',
      })
      void queryClient.invalidateQueries({ queryKey: ['restaurants'] })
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
    return <ErrorBox message="음식점 목록을 불러오지 못했습니다." />
  }

  return (
    <Stack spacing={3}>
      <Typography sx={{ fontWeight: 800 }} variant="h4">
        내 음식점
      </Typography>
      <Card>
        <CardContent>
          <Stack component="form" onSubmit={submit} spacing={2}>
            <Typography sx={{ fontWeight: 800 }} variant="h6">
              음식점 등록
            </Typography>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <TextField
                label="이름"
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                required
                value={form.name}
              />
              <TextField
                label="주소"
                onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
                required
                value={form.address}
              />
              <TextField
                label="전화번호"
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                value={form.phone}
              />
            </Stack>
            <TextField
              label="소개"
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              value={form.description}
            />
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <TextField
                label="오픈"
                onChange={(e) => setForm((prev) => ({ ...prev, openTime: e.target.value }))}
                type="time"
                value={form.openTime}
              />
              <TextField
                label="마감"
                onChange={(e) => setForm((prev) => ({ ...prev, closeTime: e.target.value }))}
                type="time"
                value={form.closeTime}
              />
              <Button disabled={createMutation.isPending} type="submit" variant="contained">
                등록 요청
              </Button>
            </Stack>
            {createMutation.isError && <Alert severity="error">음식점 등록에 실패했습니다.</Alert>}
          </Stack>
        </CardContent>
      </Card>

      {restaurants.length === 0 ? (
        <Alert severity="info">현재 표시할 내 음식점이 없습니다.</Alert>
      ) : (
        restaurants.map((restaurant) => (
          <Card key={restaurant.id}>
            <CardContent>
              <Stack direction={{ xs: 'column', md: 'row' }} sx={{ justifyContent: 'space-between' }} spacing={2}>
                <Stack spacing={1}>
                  <Typography sx={{ fontWeight: 800 }} variant="h6">
                    {restaurant.name}
                  </Typography>
                  <Typography color="text.secondary">{restaurant.address}</Typography>
                  <StatusChip status={restaurant.status} />
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                  <Button
                    component={Link}
                    to={`/owner/restaurants/${restaurant.id}/queue`}
                    variant="contained"
                  >
                    대기열 관리
                  </Button>
                  <Button
                    component={Link}
                    to={`/owner/restaurants/${restaurant.id}/fast-pass-products`}
                    variant="outlined"
                  >
                    패스트패스 상품
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))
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

export default OwnerRestaurantPage

