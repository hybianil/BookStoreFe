import React from 'react'
import loaderImage from '../assets/loadimg.gif'

const Loader = () => {
  return (
    <div >
        <img  className='w-300' src= {loaderImage} alt="" />
    </div>
  )
}

export default Loader