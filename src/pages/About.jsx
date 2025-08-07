import React from 'react';
import { assets } from '../assets/assets';
import Title from '../components/Title';

const About = () => {
  return (
    <div className="pt-16">
      {/* Intro */}
      <div className="text-center px-4 sm:px-16 lg:px-48">
        <Title text1="ABOUT" text2="US" />
        <p className="text-gray-600 mt-4 text-sm sm:text-base">
          We’re not just a store. We’re a movement. A vibe. A community of trendsetters who believe in quality, individuality, and never settling for basic. 
          From our humble roots to our best-selling drops, every product is designed with heart — and a whole lot of hustle.
        </p>
      </div>

      {/* Our Mission */}
      <div className="my-16 px-4 sm:px-16 lg:px-48 text-center">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
        <p className="text-gray-500 text-sm sm:text-base">
          To create products that inspire confidence and celebrate personal style. 
          We believe fashion should be expressive, inclusive, and empowering — not just trendy.
        </p>
      </div>

      {/* Icons - inspired by OurPolicy */}
      <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-4 text-center py-10 text-xs sm:text-sm md:text-base text-gray-700 border-t border-gray-200">
        <div>
          <img src={assets.quality_icon} className="w-12 m-auto mb-5" alt="Quality" />
          <p className="font-semibold">Premium Quality</p>
          <p className="text-gray-400">Handpicked materials. Rigorous standards.</p>
        </div>

        <div>
          <img src={assets.support_img} className="w-12 m-auto mb-5" alt="Support" />
          <p className="font-semibold">Always Here for You</p>
          <p className="text-gray-400">Customer-first, always. 24/7 vibes.</p>
        </div>

        <div>
          <img src={assets.exchange_icon} className="w-12 m-auto mb-5" alt="Community" />
          <p className="font-semibold">Built with Love</p>
          <p className="text-gray-400">Designed for dreamers, by dreamers.</p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center my-10 px-4">
        <h3 className="text-lg sm:text-xl font-medium text-gray-800 mb-3">Wanna get to know us better?</h3>
        <p className="text-sm sm:text-base text-gray-500 mb-6">
          Follow us on socials, slide into our DMs, or shoot us a message.
        </p>
        <button className="bg-black text-white px-8 py-3 text-sm font-medium rounded-sm hover:opacity-90 transition-all">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default About;
