import React from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
const Navbar = () => {


    const [visible, setVisible] = React.useState(false)
    const {setShowSearch,getCartCount} = React.useContext(ShopContext);

    return (
        <div className='flex justify-between items-center py-5   font-medium'>
           <Link to='/'><img src={assets.logo} className='w-36 ' alt="" />
           </Link> 
            <ul className='hidden sm:flex gap-5 text-sm text-gray-700' >
                <NavLink to='/' className='hover:text-blue-500 text-lg'>Home</NavLink>
                <NavLink to='/collection' className='hover:text-blue-500 text-lg'>Collection</NavLink>
                <NavLink to='/about' className='hover:text-blue-500 text-lg'>About</NavLink>
                <NavLink to='/contact' className='hover:text-blue-500 text-lg'>Contact</NavLink>

            </ul>
            <div className='flex items-center gap-6'>
                   
                <img onClick={()=>setShowSearch(true)} src={assets.search_icon} className='w-5 cursor-pointer' alt="" />
                <div className='group relative'>

                     <Link to={'/login'}><img className='w-5 cursor-pointer' 
                     src={assets.profile_icon} alt="" /></Link>
                    <div className='absolute dropdown-menu  right-0 hidden group-hover:block 
             pt-4'>
                        {/* <div className='  flex flex-col gap-2
                     bg-slate-100 text-gray-500 rounded w-36 px-8 py-4'>
                            <p className='cursor-pointer hover:text-black'>My profile</p>
                            <p className='cursor-pointer hover:text-black'>Orders</p>
                            <p className='cursor-pointer hover:text-black'>Logout</p>
                        </div> */}
                    </div>


                </div>
                <Link to='/cart' className='relative'>
                    <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
                    <p className='absolute  right-[-5px] bottom-[-5px]
                 w-4 text-center leading-4 bg-black text-white 
                 aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
                </Link>
                <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="" />

            </div>
            {/* sideBar menu for small screen */}

            <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col items-center text-gray-600'>
                    <div
                        onClick={() => setVisible(false)}
                        className='flex cursor-pointer items-center gap-4 p-3'
                    >
                        <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="Back" />
                        <p>Back</p>
                    </div>

                    <NavLink to='/' className='py-2 pl-6 border w-full' onClick={() => setVisible(false)}>Home</NavLink>
                    <NavLink to='/collection' className='py-2 w-full pl-6 border' onClick={() => setVisible(false)}>Collection</NavLink>
                    <NavLink to='/about' className='py-2 pl-6 w-full border' onClick={() => setVisible(false)}>About</NavLink>
                    <NavLink to='/contact' className='py-2 pl-6 border w-full' onClick={() => setVisible(false)}>Contact</NavLink>
                </div>
            </div>

        </div>
    )
}

export default Navbar
