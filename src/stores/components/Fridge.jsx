



import { Link} from 'react-router-dom'
import {fridgeData} from '../data/fridge'
import React from 'react'

const Fridge = () => {
      const firstFiveImages = fridgeData.slice(0,5)
  return (
    <>
    <h1 className='probuct-heading'>Fridge</h1>
     <div className='flex overflow-x-scroll'>
         {
             firstFiveImages.map((item)=>{
                  return(
                     <div className='p-7 mt-8'>
                         <Link to="/fridge"> <img src={item.image} className='product-image' alt="" /></Link>
                         <h3 className="text-2xl p-5">{item.brand}</h3>
                         <div className="pl-9 text-emerald-900 text-2xl">Price: {item.price}</div>
                     </div>
                  )
             })
         }
     </div>
    </>
  )
}

export default Fridge