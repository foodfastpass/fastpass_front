import {
  Alert,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRestaurantsApi } from '../api/restaurantApi'
import ErrorBox from '../components/ErrorBox'
import LoadingBox from '../components/LoadingBox'
import StatusChip from '../components/StatusChip'

function RestaurantListPage() {
  const [keyword, setKeyword] = useState('')
  const { data, isError, isLoading } = useQuery({
    queryKey: ['restaurants'],
    queryFn: getRestaurantsApi,
  })

  const restaurants = useMemo(() => {
    const list = data ?? []
    if (!keyword.trim()) {
      return list
    }
    return list.filter((restaurant) =>
      `${restaurant.name} ${restaurant.address}`.toLowerCase().includes(keyword.toLowerCase()),
    )
  }, [data, keyword])

  if (isLoading) {
    return <LoadingBox />
  }

  if (isError) {
    return <ErrorBox message="음식점 목록을 불러오지 못했습니다." />
  }

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} sx={{ justifyContent: 'space-between' }} spacing={2}>
        <div>
          <Typography sx={{ fontWeight: 800 }} variant="h4">
            음식점 목록
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            승인된 음식점에서 일반 대기와 패스트패스를 테스트할 수 있습니다.
          </Typography>
        </div>
        <TextField          label="검색"
          onChange={(event) => setKeyword(event.target.value)}
          value={keyword}
        />
      </Stack>

      {restaurants.length === 0 ? (
        <Alert severity="info">표시할 음식점이 없습니다.</Alert>
      ) : (
        <Stack direction={{ xs: 'column', md: 'row' }} sx={{ flexWrap: 'wrap', gap: 2 }}>
          {restaurants.map((restaurant) => (
            <Card key={restaurant.id} sx={{ width: { xs: '100%', md: 'calc(33.333% - 11px)' } }}>
              <CardContent>
                <Stack spacing={1.5}>
                  <Stack direction="row" sx={{ justifyContent: 'space-between' }} spacing={1}>
                    <Typography sx={{ fontWeight: 800 }} variant="h6">
                      {restaurant.name}
                    </Typography>
                    <StatusChip status={restaurant.status} />
                  </Stack>
                  <Typography color="text.secondary">{restaurant.address}</Typography>
                  <Typography color="text.secondary" sx={{ minHeight: 48 }}>
                    {restaurant.description || '등록된 소개가 없습니다.'}
                  </Typography>
                  <Button
                    component={Link}
                    to={`/restaurants/${restaurant.id}`}
                    variant="contained"
                  >
                    상세보기
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Stack>
  )
}

export default RestaurantListPage


