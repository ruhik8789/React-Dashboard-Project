import { FiBell, FiCommand, FiPlus, FiSearch, FiSun } from 'react-icons/fi'
import { IoColorPaletteOutline } from 'react-icons/io5'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className="navbar__search">
        <FiSearch />
        <input type="text" placeholder='Search anything...' />
        <span><FiCommand />K</span>
      </div>

      <div className="navbar__actions">
        <button className="navbar__new-order">
          <FiPlus />
          New Order
        </button>
        <span className="navbar__divider" />
        <button className="navbar__icon-button" aria-label="Toggle theme">
          <FiSun />
        </button>
        <button className="navbar__icon-button" aria-label="Customize colors">
          <IoColorPaletteOutline />
        </button>
        <button className="navbar__icon-button navbar__notification" aria-label="Notifications">
          <FiBell />
        </button>
        <button className="navbar__avatar" aria-label="User menu">AS</button>
      </div>
    </div>
  )
}

export default Navbar
