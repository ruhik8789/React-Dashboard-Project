import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js'
import type { ChartData, ChartOptions } from 'chart.js'
import type { ReactNode } from 'react'
import { Bar, Doughnut, Line } from 'react-chartjs-2'
import './ChartCard.css'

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

type ChartCardProps =
  | {
      type: 'line';
      title?: string;
      subtitle?: string;
      data: ChartData<'line'>;
      options: ChartOptions<'line'>;
      className?: string;
      chartClassName?: string;
      canvasClassName?: string;
      canvasChildren?: ReactNode;
      actions?: ReactNode;
      children?: ReactNode;
    }
  | {
      type: 'bar';
      title?: string;
      subtitle?: string;
      data: ChartData<'bar'>;
      options: ChartOptions<'bar'>;
      className?: string;
      chartClassName?: string;
      canvasClassName?: string;
      canvasChildren?: ReactNode;
      actions?: ReactNode;
      children?: ReactNode;
    }
  | {
      type: 'doughnut';
      title?: string;
      subtitle?: string;
      data: ChartData<'doughnut'>;
      options: ChartOptions<'doughnut'>;
      className?: string;
      chartClassName?: string;
      canvasClassName?: string;
      canvasChildren?: ReactNode;
      actions?: ReactNode;
      children?: ReactNode;
    }

const ChartCard = (props: ChartCardProps) => {
  const {
    title,
    subtitle,
    className = '',
    chartClassName = '',
    canvasClassName = '',
    canvasChildren,
    actions,
    children,
  } = props

  return (
    <section className={`chart-card ${className}`}>
      {(title || subtitle || actions) && (
        <div className="chart-card__header">
          <div>
            {title && <h2>{title}</h2>}
            {subtitle && <p>{subtitle}</p>}
          </div>
          {actions}
        </div>
      )}

      <div className={`chart-card__body ${chartClassName}`}>
        <div className={`chart-card__canvas ${canvasClassName}`}>
          {props.type === 'line' && <Line data={props.data} options={props.options} />}
          {props.type === 'bar' && <Bar data={props.data} options={props.options} />}
          {props.type === 'doughnut' && <Doughnut data={props.data} options={props.options} />}
          {canvasChildren}
        </div>
        {children}
      </div>
    </section>
  )
}

export default ChartCard
