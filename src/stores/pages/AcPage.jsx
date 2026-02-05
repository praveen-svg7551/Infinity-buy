

import Navbar from '../components/Navbar'
import { acData } from '../data/ac'
import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'


const AcPage = () => {
   const [selectProduct , setSelectProduct] = useState([])
      const companyHandler=(mango)=>{
           if(selectProduct.includes(mango)){
            setSelectProduct(selectProduct.filter(item=> item !== mango))
           }else{
            setSelectProduct([...selectProduct,mango])
           }
      }
      const filterProduct = selectProduct.length===0?
      acData : acData.filter((orange)=>selectProduct.includes(orange.brand))
   return (
       <>
       <Navbar/>
        <div className="flex ">
        <div className="w-[50%]">
            {[...new Set(acData.map((key) => key.brand))].map((brand) => {
         return (
           <div className="flex" key={brand}>
             <label className='flex gap-[20px] ml-[10px]'>
              <div> <input
                 type="checkbox"
                 checked={selectProduct.includes(brand)}
                 onChange={() => companyHandler(brand)}
               /></div>
               <div className="text-xl mr-[10px]">{brand}<br/></div>
             </label>
           </div>
         );
       })}
       
            </div>
         <div className="grid grid-cols-5 sm:grid-cols-2 md:grid-cols-4 gap-4">
           {
               filterProduct.map((item)=>{
                   return(
                       <>
                      
                         <div>
                          <Link to={`/ac/${item.id}`}>
                          <div className='m-[30px]'>
                                   <img src={item.image} alt="" />
                               </div>
                          </Link>
                               
                              <div>
                                  <h3 > <i>Brand: </i>{item.brand} <br/><i>Model: </i>{item.model}</h3>
                              </div>
                         </div>
                        
                       </>
                   )
               })
           }
         </div>
        </div>
       </>
   )
}

export default AcPage