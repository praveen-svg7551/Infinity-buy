








import { Link} from 'react-router-dom'
import {womenData} from '../data/women'
import React from 'react'

const Women = () => {
    const firstFiveImages = womenData.slice(0,5)
  return (
    <>
   <h1 className='probuct-heading'>womens</h1>
    <div className='flex overflow-x-scroll'>
        {
            firstFiveImages.map((item)=>{
                 return(
                    <>
                    
                    <div className='p-7 mt-8'>
                    <Link to="/women"> <img src={item.image} className='product-image' alt="" /></Link>
                        <h3 className="text-2xl p-5">{item.name}</h3>
                        <div className="pl-9 text-emerald-900 text-2xl">Price: {item.price}</div>
                    </div>
                  
                   
                    </>
                    
                 )
            })
        }
    </div>
   </>
  )
}

export default Women