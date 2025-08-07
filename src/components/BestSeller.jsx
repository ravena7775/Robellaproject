import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSellers, setBestSellers] = useState([]);
    useEffect(() => {
        const bestProduct = products
            .filter((item) => (item.bestseller))
        setBestSellers(bestProduct.slice(0, 5));
    }, [])
    return (
        <div className='my-10'>
            <div className='text-center text-3xl pyy-8'>
                <Title text1={'BEST'} text2={'SELLERS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    You loved them. You rated them. You bought them on repeat. These are the MVPs of the shop — our community's absolute faves. If you're new here, start with these. Trust us, they’re best-sellers for a reason.
                </p>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 gap-y-4'>
                {bestSellers.map((item, index) => (
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
                ))}
            </div>
        </div>
    )
}

export default BestSeller
