import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../pages/shared/navbar/Navbar'
import Footer from '../pages/shared/footer/Footer'

const RootLay = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default RootLay