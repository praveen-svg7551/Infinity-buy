
import { Link} from 'react-router-dom'
import {booksData} from '../data/books'
import React from 'react'

const Books = () => {
     const firstFiveImages = booksData.slice(0,5)
  return (
    <>
    <h1 className='probuct-heading'>Books</h1>
     <div className='flex'>
         {
             firstFiveImages.map((item)=>{
                  return(
                     <div className='p-7 mt-8 overflow-x-scroll'>
                         <Link to="/books"> <img src={item.image} className='product-image' alt="" /></Link>
                         <h3 className="text-2xl p-5">{item.author}</h3>
                         <div className="pl-9 text-emerald-900 text-2xl">Price: {item.price}</div>
                     </div>
                  )
             })
         }
     </div>
    </>
  )
}

export default Books