import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'

const AdminHome = () => {
  return (
    <>
    <AdminHeader/>
     <div className='grid grid-cols-[2fr_5fr]' >
        <AdminSideBar/>
        <div>Home Page</div>
     </div>
    </>
  )
}

export default AdminHome