








import { Link} from 'react-router-dom'
import {watchData} from '../data/watch'
import React from 'react'

const Watch = () => {
    const firstFiveImages = watchData.slice(0,5)
  return (
    <>
    <h1 className='probuct-heading'>Watches</h1>
     <div className='flex overflow-x-scroll'>
         {
             firstFiveImages.map((item)=>{
                  return(
                     <div className='p-7 mt-8'>
                         <Link to="/watch"> <img src={item.image} className='product-image' alt="" /></Link>
                         <h3 className="text-2xl p-5">{item.name}</h3>
                         <div className="pl-9 text-emerald-900 text-2xl">Price: {item.price}</div>
                     </div>
                  )
             })
         }
     </div>
    </>
  )
}

export default Watch