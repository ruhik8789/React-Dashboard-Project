import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div className='navbar'>
        <input type="text" placeholder='Search...'/>
        <button>New Order</button>
    </div>
  )
}

export default Navbar
