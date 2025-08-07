import React from 'react';
import Title from '../components/Title';

const Delivery = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fcfcfc] to-[#f0f0f0] px-6 py-10">
      <div className="text-center text-2xl border-t border-gray-300 pt-10">
        <Title text1="DELIVERY" text2="INFO" />
      </div>

      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8 mt-10 text-gray-700 space-y-6 text-sm sm:text-base leading-relaxed">

        <section>
          <h2 className="font-semibold text-lg text-gray-900">🚛 Delivery Methods</h2>
          <p>
            We currently ship via standard ground delivery and express options in select regions. Your delivery method
            will be calculated at checkout based on your location and order size.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">⏱ Estimated Delivery Times</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Standard Delivery: 3–7 business days</li>
            <li>Express Delivery: 1–3 business days</li>
            <li>Same-Day Delivery: Available in select cities for orders before 12PM</li>
          </ul>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">🌍 Shipping Areas</h2>
          <p>
            We ship across Azerbaijan and internationally. Note that rural or remote areas may experience longer delivery
            times. For international orders, customs clearance might impact delivery time.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">📦 Tracking Your Order</h2>
          <p>
            Once your order ships, you’ll receive a tracking link via email or SMS. You can also log into your account to
            view the status in real-time.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">🚫 Delivery Issues</h2>
          <p>
            Delays suck — we get it. If your order is late or missing, contact our support within 7 days and we’ll get it
            sorted faster than a cat on catnip.
          </p>
        </section>

        <footer className="pt-6 text-xs text-gray-400">
          Last updated: August 2025
        </footer>
      </div>
    </div>
  );
};

export default Delivery;
