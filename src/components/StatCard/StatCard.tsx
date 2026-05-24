import type { IconType } from 'react-icons'
import { FiTrendingDown, FiTrendingUp } from 'react-icons/fi'
import "./StatCard.css"

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend?: 'up' | 'down';
  accent?: 'green' | 'cyan' | 'blue' | 'amber';
  icon: IconType;
  data: number[];
}

const StatCard = ({
  title,
  value,
  change,
  trend = 'up',
  accent = 'green',
  icon: Icon,
  data,
}: StatCardProps) => {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const points = data
    .map((item, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 86 - ((item - min) / (max - min || 1)) * 30
      return `${x},${y}`
    })
    .join(' ')

  return (
    <div className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__top">
        <h4>{title}</h4>
        <div className="stat-card__icon">
          <Icon />
        </div>
      </div>
      <p>{value}</p>
      <div className={`stat-card__change stat-card__change--${trend}`}>
        {trend === 'up' ? <FiTrendingUp /> : <FiTrendingDown />}
        <strong>{change}</strong>
        <span>vs last month</span>
      </div>
      <svg className="stat-card__sparkline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`spark-${accent}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={`0,100 ${points} 100,100`} fill={`url(#spark-${accent})`} />
        <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

export default StatCard
