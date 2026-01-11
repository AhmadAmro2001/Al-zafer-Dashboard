import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../NavBar/NavBar'
export default function Layout() {
    const [data, setData] = useState()
    useEffect(() => {
        
    }, [])
  return <>
      <NavBar/>
      <div className='container mx-auto'>
        <Outlet/>
      </div>
    </>
}
