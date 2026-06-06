import Layout from '../../components/Layout/Layout'
import StatCard from '../../components/StatCard/StatCard'
import type { ChartData, ChartOptions } from 'chart.js'
import ChartCard from '../../components/ChartCard/ChartCard'
import {
  FiArrowUpRight,
  FiCreditCard,
  FiDollarSign,
  FiEye,
  FiMessageSquare,
  FiShoppingCart,
  FiStar,
  FiUserPlus,
  FiUsers,
} from 'react-icons/fi'
import './DashboardPage.css'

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

const monthlyGoals = [
  {
    label: 'Monthly Revenue',
    current: '48,295',
    target: '55,000',
    progress: 88,
    color: '#00c47a',
  },
  {
    label: 'New Customers',
    current: '847',
    target: '1,000',
    progress: 85,
    color: '#00a9b8',
  },
  {
    label: 'Conversion Rate',
    current: '3.8',
    target: '5',
    progress: 76,
    color: '#2996ee',
  },
]

const recentOrders = [
  {
    customer: 'Emma Wilson',
    email: 'emma@example.com',
    initials: 'EW',
    orderId: 'ORD-7891',
    product: 'Pro Dashboard License',
    status: 'Completed',
    amount: '$299.00',
    tone: 'green',
  },
  {
    customer: 'James Chen',
    email: 'james@company.io',
    initials: 'JC',
    orderId: 'ORD-7890',
    product: 'Team Plan Upgrade',
    status: 'Processing',
    amount: '$599.00',
    tone: 'cyan',
  },
  {
    customer: 'Sofia Garcia',
    email: 'sofia@startup.co',
    initials: 'SG',
    orderId: 'ORD-7889',
    product: 'Enterprise License',
    status: 'Completed',
    amount: '$1,499.00',
    tone: 'blue',
  },
  {
    customer: 'Alex Thompson',
    email: 'alex@dev.com',
    initials: 'AT',
    orderId: 'ORD-7888',
    product: 'Single License',
    status: 'Pending',
    amount: '$79.00',
    tone: 'amber',
  },
  {
    customer: 'Maria Santos',
    email: 'maria@agency.co',
    initials: 'MS',
    orderId: 'ORD-7887',
    product: 'Pro Dashboard License',
    status: 'Completed',
    amount: '$299.00',
    tone: 'purple',
  },
  {
    customer: 'David Kim',
    email: 'david@tech.io',
    initials: 'DK',
    orderId: 'ORD-7886',
    product: 'Team Plan Upgrade',
    status: 'Cancelled',
    amount: '$599.00',
    tone: 'green',
  },
]

const recentActivity = [
  {
    title: 'New order placed',
    description: 'Emma Wilson purchased Pro Dashboard License',
    time: '2 min ago',
    icon: FiShoppingCart,
    tone: 'green',
  },
  {
    title: 'New customer registered',
    description: 'James Chen created an account',
    time: '15 min ago',
    icon: FiUserPlus,
    tone: 'cyan',
  },
  {
    title: '5-star review received',
    description: '"Amazing template, exactly what I needed!"',
    time: '1 hour ago',
    icon: FiStar,
    tone: 'purple',
  },
  {
    title: 'Payment received',
    description: '$1,499 from Sofia Garcia',
    time: '2 hours ago',
    icon: FiCreditCard,
    tone: 'blue',
  },
  {
    title: 'Support ticket resolved',
    description: 'Ticket #4521 marked as resolved',
    time: '3 hours ago',
    icon: FiMessageSquare,
    tone: 'amber',
  },
  {
    title: 'New order placed',
    description: 'Alex Thompson purchased Single License',
    time: '5 hours ago',
    icon: FiShoppingCart,
    tone: 'green',
  },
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
          <ChartCard
            type="line"
            title="Overview"
            subtitle="Monthly performance for the current year"
            data={revenueChartData}
            options={revenueChartOptions}
            className="dashboard-panel--wide"
            chartClassName="dashboard-chart"
            actions={
              <div className="dashboard-tabs" aria-label="Metric tabs">
                <button className="active" type="button">Revenue</button>
                <button type="button">Orders</button>
                <button type="button">Profit</button>
              </div>
            }
          />

          <ChartCard
            type="doughnut"
            title="Traffic Sources"
            subtitle="Where your visitors come from"
            data={trafficChartData}
            options={trafficChartOptions}
            className="traffic-panel"
            chartClassName="traffic-panel__body"
            canvasClassName="traffic-panel__chart"
            canvasChildren={
              <div className="traffic-panel__total">
                <strong>284K</strong>
                <span>Visits</span>
              </div>
            }
          >
            <>
              <div className="traffic-panel__legend">
                {trafficData.map((item) => (
                  <div key={item.name}>
                    <span style={{ background: item.color }} />
                    <p>{item.name}</p>
                    <strong>{item.value}%</strong>
                  </div>
                ))}
              </div>
            </>
          </ChartCard>

          <section className="dashboard-panel conversion-panel">
            <div className="dashboard-panel__header">
              <div>
                <h2>Conversions</h2>
                <p>Weekly funnel activity</p>
              </div>
              <strong>18.4%</strong>
            </div>
            <div className="conversion-panel__chart">
              <ChartCard
                type="bar"
                data={conversionChartData}
                options={conversionChartOptions}
                className="chart-card--bare"
                chartClassName="conversion-panel__chart-inner"
              />
            </div>
          </section>

          <section className="dashboard-panel goals-panel">
            <div className="dashboard-panel__header">
              <div>
                <h2>Monthly Goals</h2>
                <p>Track progress toward targets</p>
              </div>
            </div>

            <div className="goals-panel__list">
              {monthlyGoals.map((goal) => (
                <div className="goal-item" key={goal.label}>
                  <div className="goal-item__top">
                    <strong>{goal.label}</strong>
                    <span>{goal.progress}%</span>
                  </div>
                  <div className="goal-item__bar">
                    <span style={{ width: `${goal.progress}%`, background: goal.color }} />
                  </div>
                  <div className="goal-item__bottom">
                    <span>{goal.current}</span>
                    <span>Target: {goal.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="dashboard__grid dashboard__grid--lower">
          <section className="dashboard-panel orders-panel dashboard-panel--wide">
            <div className="dashboard-panel__header">
              <div>
                <h2>Recent Orders</h2>
                <p>Latest transactions from your store</p>
              </div>
              <a className="dashboard-link" href="/orders">
                View all
                <FiArrowUpRight />
              </a>
            </div>

            <div className="orders-table">
              <div className="orders-table__head">
                <span>Customer</span>
                <span>Order ID</span>
                <span>Product</span>
                <span>Status</span>
                <span>Amount</span>
              </div>

              {recentOrders.map((order) => (
                <div className="orders-table__row" key={order.orderId}>
                  <div className="orders-table__customer">
                    <span className={`orders-table__avatar orders-table__avatar--${order.tone}`}>
                      {order.initials}
                    </span>
                    <div>
                      <strong>{order.customer}</strong>
                      <p>{order.email}</p>
                    </div>
                  </div>
                  <span>{order.orderId}</span>
                  <strong>{order.product}</strong>
                  <span className={`status-pill status-pill--${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                  <strong className="orders-table__amount">{order.amount}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-panel activity-panel">
            <div className="dashboard-panel__header">
              <div>
                <h2>Recent Activity</h2>
                <p>Latest events from your store</p>
              </div>
              <a className="dashboard-link" href="/activity">
                View all
                <FiArrowUpRight />
              </a>
            </div>

            <div className="activity-panel__list">
              {recentActivity.map(({ title, description, time, icon: Icon, tone }) => (
                <div className="activity-item" key={`${title}-${time}`}>
                  <span className={`activity-item__icon activity-item__icon--${tone}`}>
                    <Icon />
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <p>{description}</p>
                    <span>{time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </Layout>
  )
}

export default DashboardPage
