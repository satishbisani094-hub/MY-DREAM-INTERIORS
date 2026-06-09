import { motion, AnimatePresence } from 'motion/react';
import { X, Shield } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" id="privacy-policy-modal-overlay">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          className="relative w-full max-w-3xl bg-white rounded-lg shadow-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto flex flex-col z-10 border border-neutral-100"
          id="privacy-policy-modal"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-4 mb-6">
            <div className="flex items-center space-x-3 text-gold">
              <Shield size={28} />
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Privacy Policy
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-neutral-100 rounded-full cursor-pointer transition-colors"
              aria-label="Close"
              id="privacy-modal-close"
            >
              <X size={24} />
            </button>
          </div>

          {/* Legal Text */}
          <div className="space-y-4 text-sm text-neutral-600 leading-relaxed overflow-y-auto pr-2">
            <p className="font-semibold text-charcoal">Last Updated: June 9, 2026</p>
            <p>
              At <strong>My Dream Interiors</strong>, we operate under the tagline <em>Live Your Dream House</em>, and take the trust of our clients, visitors, and prospective homeowners with utmost respect. This document details how we handle the personal information provided via inquiries on our website.
            </p>

            <h4 className="font-bold text-charcoal text-base mt-4">1. Information We Collect</h4>
            <p>
              When you interact with our forms, we collect basic details we need to complete design consultations:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Full Name</li>
              <li>Active Phone & WhatsApp Numbers</li>
              <li>Email Address</li>
              <li>Specific interior design service requested</li>
              <li>Your custom spatial design message or site notes</li>
            </ul>

            <h4 className="font-bold text-charcoal text-base mt-4">2. How We Use Collected Details</h4>
            <p>
              We exclusively use coordinates you submit to:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Contact you, schedule consultations, and complete free quote estimates.</li>
              <li>Share design brochures, 3D renderings, and physical catalog models on WhatsApp.</li>
              <li>Provide notifications on active project milestones or material warranty claims.</li>
            </ul>

            <h4 className="font-bold text-charcoal text-base mt-4">3. Data Security & Storage</h4>
            <p>
              We are strictly committed to keeping your personal data safe. We never sell, lease, trade, or distribute your email coordinates or phone numbers to third-party advertisers or aggregators. Data collected here is secured locally and serves exclusively as internal service inquiries.
            </p>

            <h4 className="font-bold text-charcoal text-base mt-4">4. Cookies and Web Analytics</h4>
            <p>
              Our website uses basic cookies to optimize user interface elements, preserve sitemap paths, filter projects, or personalize scrolling performance. This data does not contain identifiable personal parameters.
            </p>

            <h4 className="font-bold text-charcoal text-base mt-4">5. Contact and Consent Changes</h4>
            <p>
              You reserve complete ownership to request data corrections, delete your inquiry logs, or rescind consent for consultation sequences at any time. For questions regarding our data practices:
            </p>
            <p className="p-3 bg-neutral-50 rounded italic border-l-2 border-gold text-charcoal">
              Email: info@mydreaminteriors.com<br />
              Location: Road No. 3, Shobana Colony, Balanagar, Hyderabad - 500042<br />
              Helpline: +91 9989412422
            </p>
          </div>

          {/* Footer */}
          <div className="flex justify-end pt-6 mt-6 border-t font-semibold">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-charcoal hover:bg-neutral-800 text-white rounded text-sm transition-colors cursor-pointer"
              id="privacy-policy-confirm"
            >
              I Understand & Agree
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
