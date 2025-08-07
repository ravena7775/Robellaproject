import React from 'react'
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({id,image,name,price}) => {
  
    const {currency} = React.useContext(ShopContext);
    
    return (
    <Link to={`/product/${id}`}
     className='text-gray-600 cursor-pointer    '>
      <div className='overflow-hidden'>
        <img src={image[0]} className='hover:scale-110 transition ease-in-out' alt="" />
      </div>
      <p className='pt-3 pb-1 text-sm '>{name}</p>
      <div className='flex'>
        <p className='font-medium text-sm '>{currency}</p>
      <p className='font-medium text-sm '>{price}</p>
      </div>
    </Link>
  )
}

export default ProductItem
