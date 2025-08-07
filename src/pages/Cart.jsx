import React, { useEffect } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
const Cart = () => {
  const { products, cartitems, currency, updateQuantity, navigate } = React.useContext(ShopContext);

  const [cartData, setCartData] = React.useState([]);
  useEffect(() => {
    const tempdata = []
    for (const items in cartitems) {
      for (const item in cartitems[items]) {
        if (cartitems[items][item] > 0) {
          tempdata.push({
            _id: items,
            size: item,
            quantity: cartitems[items][item],

          })
        }
      }
    }
    setCartData(tempdata)
  }, [cartitems])
  return (
    <div className='pt-10 border-t '>
      <div className="text-2xl mb-3">
        <Title text1={'YOUR'} text2={'CART'} />
      </div>
      <div>
        {
          cartData.map((item, index) => {

            const product = products.find(product => product._id === item._id);
            return (

              <div key={index} className='py-4 bordeer-t text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr]
              sm:grid-cols-[3fr_1fr_1fr_0.5fr] gap-4 items-center'>
                <div className
                  ='flex items-start gap-4'>
                  <img className='w-16 sm:w-20' src={product.image[0]} alt="" />
                  <div>
                    <p className
                      ='text-xs sm:text-lg font-medium'>{product.name}</p>
                    <div className='flex items-center gap-5  mt-2'>
                      <p >{currency}{product.price}</p>
                      <p className='px-2 sm:px-3 sm:py-1 border bg-slate-50
                    '>Size:
                        {item.size}
                      </p>
                    </div>

                  </div>

                </div>
                <input
                  onChange={(e) => e.target.value === '' || e.target.value === '0'
                    ? null : updateQuantity(item._id, item.size, Number
                      (e.target.value)
                    )} className='border border-gray-300
                 max-w-10 sm:max-w-20 px-1 sm:px-2 py-1'
                  type="number" min={1} defaultValue={item.quantity} />
                <img onClick={() => updateQuantity(item._id, item.size, 0)} className='w-4 cursor-pointer  sm:w-5 mr-4' src={assets.bin_icon

                } alt="" />
              </div>
            )
          })


        }
      </div>
      <div className='flex justify-end mt-5'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal />
          <div className='w-full text-end'>
            <button onClick={() => navigate('/place-order')} className='bg-black text-white text-sm my-8 px-8 py-3'>PROCEED TO CHECKOUT</button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Cart
