import Layout from '../../components/Layout/Layout'
import StatCard from '../../components/StatCard/StatCard'
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
} from 'chart.js'
import type { ChartData, ChartOptions } from 'chart.js'
import { Bar, Doughnut, Line } from 'react-chartjs-2'
import { FiDollarSign, FiEye, FiShoppingCart, FiUsers } from 'react-icons/fi'
import './DashboardPage.css'

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
)

const statCards = [
  {
    title: 'Total Revenue',
    value: '$48,295',
    change: '+12.5%',
    accent: 'green' as const,
    icon: FiDollarSign,
    data: [18, 21, 15, 23, 19, 26, 29, 24, 31, 27, 34, 37],
  },
  {
    title: 'Active Users',
    value: '2,847',
    change: '+8.2%',
    accent: 'cyan' as const,
    icon: FiUsers,
    data: [28, 33, 30, 38, 36, 45, 39, 51, 46, 55, 50, 59],
  },
  {
    title: 'Total Orders',
    value: '1,432',
    change: '-3.1%',
    trend: 'down' as const,
    accent: 'blue' as const,
    icon: FiShoppingCart,
    data: [48, 54, 60, 50, 42, 49, 39, 45, 41, 36, 44, 39],
  },
  {
    title: 'Page Views',
    value: '284K',
    change: '+24.7%',
    accent: 'amber' as const,
    icon: FiEye,
    data: [23, 26, 25, 29, 33, 32, 36, 39, 41, 44, 49, 55],
  },
]

const revenueData = [
  { month: 'Jan', value: 18000 },
  { month: 'Feb', value: 22000 },
  { month: 'Mar', value: 20500 },
  { month: 'Apr', value: 32000 },
  { month: 'May', value: 30500 },
  { month: 'Jun', value: 39000 },
  { month: 'Jul', value: 41000 },
  { month: 'Aug', value: 45500 },
  { month: 'Sep', value: 43000 },
  { month: 'Oct', value: 49500 },
]

const trafficData = [
  { name: 'Direct', value: 35, color: '#00c47a' },
  { name: 'Organic', value: 28, color: '#00a9b8' },
  { name: 'Referral', value: 22, color: '#2996ee' },
  { name: 'Social', value: 15, color: '#b15ccc' },
]

const conversionData = [
  { name: 'Mon', value: 42 },
  { name: 'Tue', value: 55 },
  { name: 'Wed', value: 38 },
  { name: 'Thu', value: 62 },
  { name: 'Fri', value: 70 },
  { name: 'Sat', value: 48 },
  { name: 'Sun', value: 58 },
]

const revenueChartData: ChartData<'line'> = {
  labels: revenueData.map((item) => item.month),
  datasets: [
    {
      data: revenueData.map((item) => item.value),
      borderColor: '#00c47a',
      backgroundColor: 'rgba(0, 196, 122, 0.18)',
      borderWidth: 3,
      fill: true,
      tension: 0.42,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: '#00c47a',
      pointHoverBorderColor: '#07140f',
      pointHoverBorderWidth: 3,
    },
  ],
}

const revenueChartOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#0d0d0d',
      borderColor: '#272727',
      borderWidth: 1,
      displayColors: false,
      callbacks: {
        label: (context) => `$${Number(context.raw).toLocaleString()}`,
      },
    },
  },
  scales: {
    x: {
      border: {
        display: false,
      },
      grid: {
        display: false,
      },
      ticks: {
        color: '#727c84',
      },
    },
    y: {
      border: {
        display: false,
      },
      grid: {
        color: 'rgba(255, 255, 255, 0.06)',
      },
      ticks: {
        color: '#727c84',
        callback: (value) => `$${Number(value) / 1000}K`,
      },
    },
  },
}

const trafficChartData: ChartData<'doughnut'> = {
  labels: trafficData.map((item) => item.name),
  datasets: [
    {
      data: trafficData.map((item) => item.value),
      backgroundColor: trafficData.map((item) => item.color),
      borderColor: '#171717',
      borderWidth: 4,
      hoverOffset: 4,
    },
  ],
}

const trafficChartOptions: ChartOptions<'doughnut'> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '58%',
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#0d0d0d',
      borderColor: '#272727',
      borderWidth: 1,
      callbacks: {
        label: (context) => `${context.label}: ${context.raw}%`,
      },
    },
  },
}

const conversionChartData: ChartData<'bar'> = {
  labels: conversionData.map((item) => item.name),
  datasets: [
    {
      data: conversionData.map((item) => item.value),
      backgroundColor: '#00c47a',
      borderRadius: 8,
      borderSkipped: false,
    },
  ],
}

const conversionChartOptions: ChartOptions<'bar'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#0d0d0d',
      borderColor: '#272727',
      borderWidth: 1,
      displayColors: false,
    },
  },
  scales: {
    x: {
      border: {
        display: false,
      },
      grid: {
        display: false,
      },
      ticks: {
        color: '#727c84',
      },
    },
    y: {
      display: false,
      beginAtZero: true,
    },
  },
}

const DashboardPage = () => {
  return (
    <Layout>
      <section className="dashboard">
        <header className="dashboard__header">
          <h1>Dashboard</h1>
          <p>Welcome back, Aigars. Here's what's happening with your business today.</p>
        </header>

        <div className="dashboard__stats">
          {statCards.map((card) => (
            <StatCard key={card.title} {...card} />
          ))}
        </div>

        <div className="dashboard__grid">
          <section className="dashboard-panel dashboard-panel--wide">
            <div className="dashboard-panel__header">
              <div>
                <h2>Overview</h2>
                <p>Monthly performance for the current year</p>
              </div>
              <div className="dashboard-tabs" aria-label="Metric tabs">
                <button className="active" type="button">Revenue</button>
                <button type="button">Orders</button>
                <button type="button">Profit</button>
              </div>
            </div>

            <div className="dashboard-chart">
              <Line data={revenueChartData} options={revenueChartOptions} />
            </div>
          </section>

          <section className="dashboard-panel traffic-panel">
            <div className="dashboard-panel__header">
              <div>
                <h2>Traffic Sources</h2>
                <p>Where your visitors come from</p>
              </div>
            </div>

            <div className="traffic-panel__body">
              <div className="traffic-panel__chart">
                <Doughnut data={trafficChartData} options={trafficChartOptions} />
                <div className="traffic-panel__total">
                  <strong>284K</strong>
                  <span>Visits</span>
                </div>
              </div>

              <div className="traffic-panel__legend">
                {trafficData.map((item) => (
                  <div key={item.name}>
                    <span style={{ background: item.color }} />
                    <p>{item.name}</p>
                    <strong>{item.value}%</strong>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="dashboard-panel conversion-panel">
            <div className="dashboard-panel__header">
              <div>
                <h2>Conversions</h2>
                <p>Weekly funnel activity</p>
              </div>
              <strong>18.4%</strong>
            </div>
            <div className="conversion-panel__chart">
              <Bar data={conversionChartData} options={conversionChartOptions} />
            </div>
          </section>
        </div>
      </section>
    </Layout>
  )
}

export default DashboardPage
