import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import RoleRoute from './components/RoleRoute'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminRestaurantApprovalPage from './pages/AdminRestaurantApprovalPage'
import CustomerDashboardPage from './pages/CustomerDashboardPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import MyOrdersPage from './pages/MyOrdersPage'
import MyQrPage from './pages/MyQrPage'
import MyQueuePage from './pages/MyQueuePage'
import NotFoundPage from './pages/NotFoundPage'
import OwnerDashboardPage from './pages/OwnerDashboardPage'
import OwnerFastPassProductPage from './pages/OwnerFastPassProductPage'
import OwnerQrVerifyPage from './pages/OwnerQrVerifyPage'
import OwnerQueuePage from './pages/OwnerQueuePage'
import OwnerRestaurantPage from './pages/OwnerRestaurantPage'
import RestaurantDetailPage from './pages/RestaurantDetailPage'
import RestaurantListPage from './pages/RestaurantListPage'
import SignupPage from './pages/SignupPage'

function Router() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/restaurants" element={<RestaurantListPage />} />
        <Route path="/restaurants/:restaurantId" element={<RestaurantDetailPage />} />

        <Route
          path="/customer"
          element={
            <RoleRoute allowedRoles={['CUSTOMER']}>
              <CustomerDashboardPage />
            </RoleRoute>
          }
        />
        <Route
          path="/customer/queue"
          element={
            <RoleRoute allowedRoles={['CUSTOMER']}>
              <MyQueuePage />
            </RoleRoute>
          }
        />
        <Route
          path="/customer/orders"
          element={
            <RoleRoute allowedRoles={['CUSTOMER']}>
              <MyOrdersPage />
            </RoleRoute>
          }
        />
        <Route
          path="/customer/qr/:queueId"
          element={
            <RoleRoute allowedRoles={['CUSTOMER']}>
              <MyQrPage />
            </RoleRoute>
          }
        />

        <Route
          path="/owner"
          element={
            <RoleRoute allowedRoles={['OWNER']}>
              <OwnerDashboardPage />
            </RoleRoute>
          }
        />
        <Route
          path="/owner/restaurants"
          element={
            <RoleRoute allowedRoles={['OWNER']}>
              <OwnerRestaurantPage />
            </RoleRoute>
          }
        />
        <Route
          path="/owner/restaurants/:restaurantId/queue"
          element={
            <RoleRoute allowedRoles={['OWNER']}>
              <OwnerQueuePage />
            </RoleRoute>
          }
        />
        <Route
          path="/owner/restaurants/:restaurantId/fast-pass-products"
          element={
            <RoleRoute allowedRoles={['OWNER']}>
              <OwnerFastPassProductPage />
            </RoleRoute>
          }
        />
        <Route
          path="/owner/qr-verify"
          element={
            <RoleRoute allowedRoles={['OWNER']}>
              <OwnerQrVerifyPage />
            </RoleRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <RoleRoute allowedRoles={['ADMIN']}>
              <AdminDashboardPage />
            </RoleRoute>
          }
        />
        <Route
          path="/admin/restaurants/pending"
          element={
            <RoleRoute allowedRoles={['ADMIN']}>
              <AdminRestaurantApprovalPage />
            </RoleRoute>
          }
        />

        <Route path="/queue/:queueId/qr" element={<Navigate replace to="/customer/queue" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default Router

