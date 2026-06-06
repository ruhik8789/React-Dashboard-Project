import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardPage from '../pages/Dashboard/DashboardPage'
import AnalyticsPage from '../pages/Analytics/AnalyticsPage'

const AppRoutes = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<DashboardPage/>}/>
        <Route path="/analytics" element={<AnalyticsPage/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
