import React from 'react';
import Seo from '../components/Seo';
import { motion } from 'motion/react';

export default function PrivacyPolicy() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="bg-surface min-h-screen pt-32 pb-24">
      <Seo title="Privacy Policy | txtpls" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeIn} className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-text-main mb-6">Privacy Policy</h1>
          <p className="text-xl text-text-muted">Last updated: March 24, 2026</p>
        </motion.div>

        <motion.div 
          {...fadeIn} 
          transition={{ delay: 0.1 }}
          className="prose prose-lg prose-headings:font-display prose-headings:font-bold prose-headings:text-text-main prose-p:text-text-muted prose-p:leading-relaxed prose-strong:text-text-main max-w-none bg-white p-8 md:p-12 rounded-[3rem] border border-text-main/5 shadow-sm"
        >
          <section className="mb-12">
            <h2 className="text-2xl mb-6">1. Introduction</h2>
            <p>
              At txtpls, we take privacy seriously. Our platform is designed to be frictionless, which means we minimize data collection for both guests and venue staff. This policy explains how we handle the information we do collect.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">2. Information for Guests</h2>
            <p>
              One of our core value propositions is that <strong>guests do not need to register or provide personal details</strong> to use txtpls.
            </p>
            <ul className="list-disc pl-6 space-y-3 mt-4">
              <li><strong>Zero Registration:</strong> We do not ask for names, phone numbers, or email addresses from guests.</li>
              <li><strong>Chat Content:</strong> We temporarily store chat messages so they can be delivered and displayed to venue staff.</li>
              <li><strong>Location Data:</strong> We only know the location provided by the specific QR code scanned (e.g., "Room 302" or "Table 4"). We do not use GPS tracking.</li>
              <li><strong>Language Preference:</strong> We detect the browser language to provide real-time translation services.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">3. Information for Venues</h2>
            <p>
              For our B2B customers, we collect necessary business information:
            </p>
            <ul className="list-disc pl-6 space-y-3 mt-4">
              <li><strong>Account Information:</strong> Business name, email, and billing details.</li>
              <li><strong>Staff Usage:</strong> Basic logs of staff responses to ensure service quality and accountability.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">4. How We Use Data</h2>
            <p>
              We use the collected information solely to:
            </p>
            <ul className="list-disc pl-6 space-y-3 mt-4">
              <li>Facilitate communication between guests and venues.</li>
              <li>Provide real-time AI translation services.</li>
              <li>Improve the performance and reliability of our platform.</li>
              <li>Bill venues for their subscription.</li>
            </ul>
            <p className="mt-6 italic">
              We never sell data to third parties. We do not use guest conversations for advertising purposes.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">5. Data Retention</h2>
            <p>
              Guest chat history is typically purged after a period of 48 hours following the resolution of a request, unless a venue has specifically requested longer retention for service quality audits.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">6. Security</h2>
            <p>
              We employ industry-standard encryption and security measures to protect all data in transit and at rest. Access to the txtpls dashboard is secured via encrypted authentication.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-6">7. Contact Us</h2>
            <p>
              If you have any questions or concerns about our privacy practices, please contact us at <a href="mailto:privacy@txtpls.com" className="text-primary font-bold">privacy@txtpls.com</a>.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
