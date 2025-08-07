import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdfbfb] to-[#ebedee] p-6">
      {/* Başlıq */}
      <div className="text-center text-2xl pt-10 border-t border-gray-300">
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      {/* Əsas content */}
      <div className="my-10 flex flex-col md:flex-row gap-10 mb-28 items-center justify-center">
        {/* Şəkil */}
        <img
          className="w-full md:max-w-[480px] rounded-xl shadow-lg"
          src={assets.contact_img}
          alt="Contact"
        />

        {/* Mətn sahəsi */}
        <div className="flex flex-col justify-center items-start gap-6 bg-white bg-opacity-70 backdrop-blur-md p-6 rounded-xl shadow-md w-full max-w-xl">
          <p className="font-semibold text-xl text-gray-700">Our Store</p>
          <p className="text-gray-600">
            54709 Willms Station <br />
            Suite 350, Washington, USA
          </p>
          <p className="text-gray-600">
            Tel: (415) 555-0132 <br />
            Email: <a href="mailto:admin@forever.com" className="underline text-blue-600">admin@forever.com</a>
          </p>
          <p className="text-gray-700 font-medium">Careers at Forever</p>
          <p className="text-gray-500 text-sm">We're hiring! Reach out to join our dream team.</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
