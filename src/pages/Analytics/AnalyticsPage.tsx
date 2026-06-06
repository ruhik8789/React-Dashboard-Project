import type { ChartData, ChartOptions } from 'chart.js'
import { FiCalendar, FiClock, FiEye, FiMousePointer, FiUsers } from 'react-icons/fi'
import ChartCard from '../../components/ChartCard/ChartCard'
import Layout from '../../components/Layout/Layout'
import StatCard from '../../components/StatCard/StatCard'
import './AnalyticsPage.css'

const analyticsCards = [
  {
    title: 'Page Views',
    value: '284,392',
    change: '+24.7%',
    accent: 'green' as const,
    icon: FiEye,
    data: [24, 30, 28, 39, 42, 38, 47, 50, 54, 51, 58, 61],
  },
  {
    title: 'Unique Visitors',
    value: '42,847',
    change: '+12.3%',
    accent: 'cyan' as const,
    icon: FiUsers,
    data: [18, 22, 24, 29, 27, 34, 36, 40, 39, 44, 48, 52],
  },
  {
    title: 'Bounce Rate',
    value: '32.4%',
    change: '-5.2%',
    trend: 'down' as const,
    accent: 'blue' as const,
    icon: FiMousePointer,
    data: [48, 44, 46, 40, 38, 37, 34, 36, 33, 32, 31, 29],
  },
  {
    title: 'Avg. Session',
    value: '4m 32s',
    change: '+8.1%',
    accent: 'amber' as const,
    icon: FiClock,
    data: [26, 28, 27, 31, 34, 35, 37, 36, 40, 42, 43, 46],
  },
]

const pageViewsData = [
  { month: 'Jan', views: 245 },
  { month: 'Feb', views: 310 },
  { month: 'Mar', views: 280 },
  { month: 'Apr', views: 390 },
  { month: 'May', views: 420 },
  { month: 'Jun', views: 385 },
  { month: 'Jul', views: 470 },
  { month: 'Aug', views: 495 },
  { month: 'Sep', views: 535 },
  { month: 'Oct', views: 515 },
  { month: 'Nov', views: 575 },
  { month: 'Dec', views: 612 },
]

const categoryRevenue = [
  { category: 'Templates', revenue: 28500 },
  { category: 'Licenses', revenue: 12600 },
  { category: 'Plans', revenue: 9100 },
  { category: 'Modules', revenue: 6200 },
]

const topPages = [
  { page: '/products/pro-dashboard', views: '12,847', unique: '8,392', bounce: '28%' },
  { page: '/products/enterprise', views: '9,234', unique: '6,128', bounce: '31%' },
  { page: '/pricing', views: '8,456', unique: '5,843', bounce: '24%' },
  { page: '/docs/getting-started', views: '7,123', unique: '4,891', bounce: '18%' },
  { page: '/blog/nextjs-guide', views: '5,892', unique: '3,746', bounce: '35%' },
]

const topCountries = [
  { country: 'United States', visitors: '12,847', percent: 30 },
  { country: 'United Kingdom', visitors: '6,423', percent: 15 },
  { country: 'Germany', visitors: '5,134', percent: 12 },
  { country: 'Canada', visitors: '3,847', percent: 9 },
  { country: 'France', visitors: '2,983', percent: 7 },
  { country: 'Australia', visitors: '2,561', percent: 6 },
]

const pageViewsChartData: ChartData<'line'> = {
  labels: pageViewsData.map((item) => item.month),
  datasets: [
    {
      data: pageViewsData.map((item) => item.views),
      borderColor: '#00c47a',
      backgroundColor: 'rgba(0, 196, 122, 0.14)',
      borderWidth: 3,
      fill: false,
      tension: 0.42,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: '#00c47a',
      pointHoverBorderColor: '#101010',
      pointHoverBorderWidth: 3,
    },
  ],
}

const pageViewsChartOptions: ChartOptions<'line'> = {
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
        label: (context) => `${Number(context.raw).toLocaleString()}K views`,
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
      min: 200,
      max: 900,
      border: {
        display: false,
      },
      grid: {
        color: 'rgba(255, 255, 255, 0.06)',
      },
      ticks: {
        color: '#727c84',
        stepSize: 200,
      },
    },
  },
}

const categoryRevenueChartData: ChartData<'bar'> = {
  labels: categoryRevenue.map((item) => item.category),
  datasets: [
    {
      data: categoryRevenue.map((item) => item.revenue),
      backgroundColor: '#0b9da0',
      borderRadius: 7,
      borderSkipped: false,
      barThickness: 34,
    },
  ],
}

const categoryRevenueChartOptions: ChartOptions<'bar'> = {
  indexAxis: 'y',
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
      min: 0,
      max: 30000,
      border: {
        display: false,
      },
      grid: {
        color: 'rgba(255, 255, 255, 0.05)',
      },
      ticks: {
        color: '#727c84',
        callback: (value) => `$${Number(value) / 1000}k`,
      },
    },
    y: {
      border: {
        display: false,
      },
      grid: {
        display: false,
      },
      ticks: {
        color: '#727c84',
        font: {
          size: 15,
        },
      },
    },
  },
}

const AnalyticsPage = () => {
  return (
    <Layout>
      <section className="analytics">
        <header className="analytics__header">
          <div>
            <h1>Analytics</h1>
            <p>Track your business performance and key metrics.</p>
          </div>

          <div className="analytics__filters">
            <div className="analytics__range-tabs" aria-label="Date range">
              <button type="button">7d</button>
              <button type="button">30d</button>
              <button className="active" type="button">90d</button>
              <button type="button">1y</button>
            </div>
            <button className="analytics__date-button" type="button">
              <FiCalendar />
              Feb 23, 2026 - May 24, 2026
            </button>
          </div>
        </header>

        <div className="analytics__stats">
          {analyticsCards.map((card) => (
            <StatCard key={card.title} {...card} />
          ))}
        </div>

        <div className="analytics__chart-grid">
          <ChartCard
            type="line"
            title="Page Views Over Time"
            subtitle="Monthly visitor traffic trends"
            data={pageViewsChartData}
            options={pageViewsChartOptions}
            className="analytics__line-card"
            chartClassName="analytics__line-chart"
          />

          <ChartCard
            type="bar"
            title="Revenue by Category"
            subtitle="Distribution across product types"
            data={categoryRevenueChartData}
            options={categoryRevenueChartOptions}
            className="analytics__bar-card"
            chartClassName="analytics__bar-chart"
          />
        </div>

        <div className="analytics__lower-grid">
          <section className="analytics-panel top-pages-panel">
            <div className="analytics-panel__header">
              <h2>Top Pages</h2>
              <p>Most visited pages this period</p>
            </div>

            <div className="top-pages-table">
              <div className="top-pages-table__head">
                <span>Page</span>
                <span>Views</span>
                <span>Unique</span>
                <span>Bounce</span>
              </div>
              {topPages.map((item) => (
                <div className="top-pages-table__row" key={item.page}>
                  <strong>{item.page}</strong>
                  <strong>{item.views}</strong>
                  <span>{item.unique}</span>
                  <span>{item.bounce}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="analytics-panel countries-panel">
            <div className="analytics-panel__header">
              <h2>Top Countries</h2>
              <p>Where your visitors come from</p>
            </div>

            <div className="countries-list">
              {topCountries.map((item) => (
                <div className="country-row" key={item.country}>
                  <strong>{item.country}</strong>
                  <div className="country-row__bar">
                    <span style={{ width: `${item.percent * 3.2}%` }} />
                  </div>
                  <span>{item.visitors}</span>
                  <span>{item.percent}%</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </Layout>
  )
}

export default AnalyticsPage
