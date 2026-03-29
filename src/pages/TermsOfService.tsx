import React from 'react';
import Seo from '../components/Seo';
import { motion } from 'motion/react';

export default function TermsOfService() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="bg-surface min-h-screen pt-32 pb-24">
      <Seo title="Terms of Service | txtpls" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeIn} className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-text-main mb-6">Terms of Service</h1>
          <p className="text-xl text-text-muted">Last updated: March 24, 2026</p>
        </motion.div>

        <motion.div 
          {...fadeIn} 
          transition={{ delay: 0.1 }}
          className="prose prose-lg prose-headings:font-display prose-headings:font-bold prose-headings:text-text-main prose-p:text-text-muted prose-p:leading-relaxed prose-strong:text-text-main max-w-none bg-white p-8 md:p-12 rounded-[3rem] border border-text-main/5 shadow-sm"
        >
          <section className="mb-12">
            <h2 className="text-2xl mb-6">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the txtpls platform ("the Service"), you agree to be bound by these Terms of Service. If you are entering into these terms on behalf of a company or other legal entity, you represent that you have the authority to bind such entity to these terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">2. Description of Service</h2>
            <p>
              txtpls provides a QR-code based communication platform for hospitality venues. The Service allows guests to communicate with venue staff via a web-based interface without requiring app downloads or account registration.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">3. Venue Responsibilities</h2>
            <p>
              Venues are responsible for:
            </p>
            <ul className="list-disc pl-6 space-y-3 mt-4">
              <li>Maintaining the security of their dashboard credentials.</li>
              <li>Ensuring the physical integrity and correct placement of provided QR codes.</li>
              <li>Responding to guest inquiries in a professional and timely manner.</li>
              <li>Complying with all local laws and regulations regarding guest communication and data handling.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">4. Use of AI Translation</h2>
            <p>
              The Service utilizes artificial intelligence for real-time translation. While we strive for high accuracy, txtpls does not guarantee that translations will be perfect or culturally nuanced. Venues acknowledge that automated translation may occasionally contain errors.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">5. Subscription and Billing</h2>
            <p>
              txtpls operates on a subscription model. Fees are calculated based on the number of rooms or tables registered on the platform. Subscriptions are billed monthly in advance. Failure to pay may result in suspension of the Service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, txtpls shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the Service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl mb-6">7. Modifications to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. We will notify venues of any significant changes via email or through the Service dashboard. Continued use of the Service after such modifications constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl mb-6">8. Contact Information</h2>
            <p>
              Questions about the Terms of Service should be sent to us at <a href="mailto:legal@txtpls.com" className="text-primary font-bold">legal@txtpls.com</a>.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
