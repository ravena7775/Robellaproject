import React from 'react';
import Title from '../components/Title';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f9f9f9] to-[#eaeaea] p-6">
      <div className="text-center text-2xl pt-10 border-t border-gray-300">
        <Title text1="PRIVACY" text2="POLICY" />
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 mt-10 text-gray-700 space-y-6 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="font-semibold text-lg text-gray-900">1. Information We Collect</h2>
          <p>
            We collect information that you provide to us directly when you shop, subscribe, or interact with our site.
            This includes your name, email, shipping address, and payment details.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">2. How We Use Your Information</h2>
          <p>
            We use your data to process orders, provide customer support, personalize your experience, and send
            promotional content only if you opt-in.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">3. Sharing of Information</h2>
          <p>
            We do not sell or rent your personal data. Third-party services we use (e.g., payment processors, delivery)
            only receive the info necessary to complete their tasks.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">4. Your Rights</h2>
          <p>
            You can request to access, edit, or delete your personal data at any time. Just contact us at
            <a href="mailto:privacy@forever.com" className="text-blue-600 underline"> privacy@forever.com</a>.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">5. Cookies</h2>
          <p>
            We use cookies to improve your browsing experience. You can disable cookies in your browser settings anytime.
          </p>
        </section>

        <section>
          <h2 className="font-semibold text-lg text-gray-900">6. Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy occasionally. We’ll notify you of significant changes via email or website
            banner.
          </p>
        </section>

        <footer className="pt-6 text-xs text-gray-400">
          Last updated: August 2025
        </footer>
      </div>
    </div>
  );
};

export default Privacy;
