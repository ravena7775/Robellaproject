import React from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';

const Orders = () => {
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const { products, currency, orders } = React.useContext(ShopContext);
  return (
    <div className='pt-16 border-t'>
      <div className='text-2xl '>
        <Title text1={'My'} text2={'ORDERS'} />

      </div>
      <div className=''>
        {orders.map((item, index) => {
          const product = products.find(p => p._id === item._id);
          const formattedDate = new Date(item.date).toLocaleDateString();

          return (
            <div key={index} className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
              <div className='flex items-center gap-4 TEXT-SM'>
                <img className='sm:w-20 w-16' src={product.image[0]} alt="" />
                <div>
                  <p className='sm:text-base font-medium'>{product.name}</p>
                  <div className='flex items-center gap-2 mt-2 text-base text-gray-700'>
                    <p className='text-lg'>{currency}{product.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>
                  <p className='mt-2'>Date: <span>{formattedDate}</span></p>
                </div>
              </div>
              <div className='md:w-1/2 justify-between'>
                <div className='flex items-center gap-2'>
                  <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                  <p className='text-sm'>Ready to ship</p>
                </div>
                <button className='border px-4 py-2 text-sm font-medium rounded-sm'>
                  Track Order
                </button>
              </div>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default Orders
