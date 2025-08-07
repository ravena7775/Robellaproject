import React from 'react'
import Hero from './Hero'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';
const LatestCollection = () => {

    const { products } = React.useContext(ShopContext);
    const latestProducts = products.slice(0, 10); // Assuming you want the first 4 products as latest    

    return (
        <div className='my-10 '>
            <div className='text-center py-8 text-3xl '>
                <Title text1={'LATEST'} text2={'COLLECTIONS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Discover the freshest drops, handpicked for style lovers who don’t follow trends—they start them. From sleek minimalism to bold statements, our latest collection is crafted to turn heads and elevate your vibe. Shop now. Stand out forever.
                </p>

            </div>
            {/*  */}
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 md:grid-cols-4
            gap-4 gap-y-6'>
                {latestProducts.map((product,index) => (
                    <ProductItem key={index} id={product._id}
                    image={product.image}
                    name={product.name} price={product.price}> </ProductItem>
                ))}
            </div>
        </div>
    )
}

export default LatestCollection
