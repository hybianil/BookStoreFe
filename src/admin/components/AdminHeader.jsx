import { faSignOut } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const AdminHeader = () => {
  return (
    <>
    <div className='flex justify-between mx-15' >

      <div className='flex items-center' >
        <img className='w-20' src="https://cdn-icons-png.flaticon.com/128/8017/8017848.png"  alt="" />

        <h1 className='text-2xl' >BookStore</h1>
      </div>
         <button  className='cursor-pointer hover:text-xl' > <FontAwesomeIcon icon={faSignOut}/> LogOut </button>
         
       

    </div>
      <div className='bg-black text-white p-5' >
            <marquee behavior="" direction="">Welcome,Admin! You are all set to manage and monitor to the system.lets go to work</marquee>
         </div>
    </>
  )
}

export default AdminHeader