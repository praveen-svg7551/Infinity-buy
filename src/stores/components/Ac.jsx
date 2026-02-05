



import { Link } from 'react-router-dom'
import { acData } from '../data/ac'
import React from 'react'

const Ac = () => {
    const firstFiveImages = acData.slice(0, 5)
    return (
        <>
            <h1 className='probuct-heading'>Ac</h1>
            <div className='flex justify-around overflow-x-scroll'>
                {
                    firstFiveImages.map((item) => {
                        return (
                            <div className='p-7 mt-8 text-center'>
                                <Link to="/ac"> <img src={item.image} className='product-image' alt="" /></Link>
                                <h3 className="text-2xl p-5">{item.brand}</h3>

                                <div className="pl-9 ">{item.model}</div>

                                <div className="pl-9 text-emerald-900 text-2xl">Price: {item.price}</div>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default Ac