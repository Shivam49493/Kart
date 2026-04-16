import React from 'react'

import { useContext, useEffect, useState } from 'react';
import { shopDataContext } from '../context/ShopContext';

import Card from './Card';

function Bestseller() {
  const { products } = useContext(shopDataContext);
  const [bestsellers, setBestsellers] = useState([]);

  useEffect(() => {
    let filtered = products.filter((item) => !item.bestSeller);
    setBestsellers(filtered.slice(0, 4)); // Get top 4 bestsellers
  
  }, [products]);

  return (
    <div className='container mx-auto px-4 py-12'>
        <div className='text-center mb-10'>
          
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
            {bestsellers.map((item,index) => (
                <Card key={index} name={item.name} image={item.image1} id={item._id} price={item.price} />
            ))}
        </div>
    </div>
  )
}

export default Bestseller