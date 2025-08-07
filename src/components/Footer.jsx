import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <div className=' py-10 px-6 sm:px-16'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>

        {/* Logo + Description */}
        <div className='flex flex-col gap-4'>
          <img src={assets.logo} className='mb-5 w-32' alt="Robella Logo" />
          <p className='text-gray-400'>
            At <strong>Robella.</strong> we believe fashion should feel timeless yet fearless. From everyday essentials to bold statement pieces, we help you express your story — one look at a time.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <p className='text-xl font-medium mb-5 text-gray-800'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li><a href='/'>Home</a></li>
            <li><a href='/about'>About Us</a></li>
            <li><a href='/delivery'>Delivery</a></li>
            <li><a href='/privacy'>Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <p className='text-xl font-medium mb-5 text-gray-800'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>0506632678</li>
            <li><a href='mailto:contact@robella.com'>contact@robella.com</a></li>
          </ul>
        </div>

      </div>
 
     
      <div className='text-center text-base text-gray-400 mt-10'>
            <hr />

        &copy; {new Date().getFullYear()} Robella. All rights reserved.
      </div>

    </div>
  );
};

export default Footer;
