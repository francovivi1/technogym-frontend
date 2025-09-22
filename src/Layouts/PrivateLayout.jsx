import React from 'react'
import { Outlet } from 'react-router-dom'
import customCss from './PrivateLayout.module.css'

const PrivateLayout = () => {
  return (
    <div className={customCss.loggedBackground}>
      <Outlet />
    </div>
  )
}

export default PrivateLayout
