




import { Link} from 'react-router-dom'
import {furnitureData} from '../data/furniture'
import React from 'react'

const Furniture = () => {
    const firstFiveImages = furnitureData.slice(0,5)
  return (
    <>
    <h1 className='probuct-heading'>Furniture</h1>
     <div className='flex overflow-x-scroll'>
         {
             firstFiveImages.map((item)=>{
                  return(
                     <div className='p-7 mt-8'>
                         <Link to="/furniture"> <img src={item.image} className='product-image' alt="" /></Link>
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

export default Furniture