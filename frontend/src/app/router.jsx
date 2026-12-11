import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from '../shared/layouts/DashboardLayout'
import ApplicationDetailPage from '../features/applications/pages/ApplicationDetailPage'
import ApplicationsPage from '../features/applications/pages/ApplicationsPage'

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/board" element={<ApplicationsPage board />} />
        <Route path="/applications/:id" element={<ApplicationDetailPage />} />
        <Route path="*" element={<Navigate to="/applications" replace />} />
      </Route>
    </Routes>
  )
}
