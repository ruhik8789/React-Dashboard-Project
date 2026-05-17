import React from 'react'
import Sidebar from '../Sidebar/Sidebar'
import Navbar from '../Navbar/Navbar'
import "./Layout.css"

interface LayoutProps {
    children: React.ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className='layout'>
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="page-content">
            {children}
        </div>
      </div>
    </div>
  )
}

export default Layout
