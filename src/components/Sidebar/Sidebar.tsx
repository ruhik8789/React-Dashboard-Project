import "./Sidebar.css"
import { Link, useLocation } from 'react-router-dom'
import {
  FiBarChart2,
  FiBookOpen,
  FiChevronDown,
  FiChevronRight,
  FiGrid,
  FiLogOut,
  FiShoppingBag,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from 'react-icons/fi'

const navItems = [
  { label: 'Dashboard', to: '/', icon: FiGrid },
  { label: 'Analytics', to: '/analytics', icon: FiBarChart2 },
  { label: 'eCommerce', to: '/ecommerce', icon: FiShoppingBag },
  { label: 'CRM', to: '/crm', icon: FiUsers },
  { label: 'SaaS', to: '/saas', icon: FiZap },
  { label: 'Charts', to: '/charts', icon: FiTrendingUp },
]

const Sidebar = () => {
  const { pathname } = useLocation()

  return (
    <div className='sidebar'>
      <div className="sidebar__brand">
        <div className="sidebar__brand-icon">
          <FiZap />
        </div>
        <div>
          <h2 className='logo'>Apex</h2>
          <p>Dashboard</p>
        </div>
      </div>

      <nav className="sidebar__nav">
        <div className="sidebar__section-title">
          <span>Overview</span>
          <FiChevronDown />
        </div>

        <div className="sidebar__links">
          {navItems.map(({ label, to, icon: Icon }) => (
            <Link className={pathname === to ? 'active' : ''} to={to} key={label}>
              <Icon />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        <div className="sidebar__groups">
          {['Commerce', 'Apps', 'Finance', 'System'].map((item) => (
            <button type="button" key={item}>
              {item}
              <FiChevronRight />
            </button>
          ))}
        </div>

        <Link className="sidebar__docs" to="/documentation">
          <FiBookOpen />
          <span>Documentation</span>
        </Link>
      </nav>

      <div className="sidebar__user">
        <div className="sidebar__avatar">AS</div>
        <div>
          <strong>Aigars S.</strong>
          <span>Admin</span>
        </div>
        <FiLogOut />
      </div>

      <button className="sidebar__collapse" aria-label="Collapse sidebar">
        <FiChevronRight />
      </button>
    </div>
  )
}

export default Sidebar
