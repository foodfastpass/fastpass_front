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
import {
  approveRestaurantApi,
  getPendingRestaurantsApi,
  rejectRestaurantApi,
} from '../api/restaurantApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'

function AdminRestaurantApprovalPage() {
  const queryClient = useQueryClient()
  const [notice, setNotice] = useState('')
  const { data, isError, isLoading } = useQuery({
    queryKey: ['pending-restaurants'],
    queryFn: getPendingRestaurantsApi,
  })
  const approveMutation = useMutation({
    mutationFn: approveRestaurantApi,
    onSuccess: () => {
      setNotice('승인 처리되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['pending-restaurants'] })
    },
  })
  const rejectMutation = useMutation({
    mutationFn: rejectRestaurantApi,
    onSuccess: () => {
      setNotice('거절 처리되었습니다.')
      void queryClient.invalidateQueries({ queryKey: ['pending-restaurants'] })
    },
  })

  if (isLoading) {
    return <LoadingBox />
  }

  if (isError) {
    return <ErrorBox message="승인 대기 음식점을 불러오지 못했습니다." />
  }

  const restaurants = data ?? []
  const isPending = approveMutation.isPending || rejectMutation.isPending

  return (
    <Stack spacing={3}>
      <Typography sx={{ fontWeight: 800 }} variant="h4">
        승인 대기 음식점
      </Typography>
      {restaurants.length === 0 ? (
        <Alert severity="info">승인 대기 중인 음식점이 없습니다.</Alert>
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
                  <Typography color="text.secondary">점주: {restaurant.ownerName}</Typography>
                  <StatusChip status={restaurant.status} />
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                  <Button
                    disabled={isPending}
                    onClick={() => approveMutation.mutate(restaurant.id)}
                    variant="contained"
                  >
                    승인
                  </Button>
                  <Button
                    color="error"
                    disabled={isPending}
                    onClick={() => rejectMutation.mutate(restaurant.id)}
                    variant="outlined"
                  >
                    거절
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))
      )}
      {(approveMutation.isError || rejectMutation.isError) && (
        <Alert severity="error">승인/거절 처리에 실패했습니다.</Alert>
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

export default AdminRestaurantApprovalPage

