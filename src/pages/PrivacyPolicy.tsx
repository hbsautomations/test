import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <div className="flex-grow">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
          <Button
            variant="ghost"
            className="text-slate-400 hover:text-white mb-8"
            onClick={() => navigate('/')}
          >
            ← Back to Home
          </Button>

          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                Privacy Policy
              </h1>
              <p className="text-slate-400 text-lg">
                Last updated: February 2026
              </p>
            </div>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Introduction</h2>
              <p className="text-slate-300 leading-relaxed">
                This Privacy Policy describes how Luxe Reels ("we," "us," "our," or "Company") collects, uses, and shares information about you when you visit and use our website and services. We are committed to protecting your privacy and ensuring you have a positive experience on our platform.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Information We Collect</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Contact Information</h3>
                  <p className="text-slate-300 leading-relaxed">
                    When you use our contact form or contact us directly, we collect your name, email address, phone number, and message content.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Account Information</h3>
                  <p className="text-slate-300 leading-relaxed">
                    If you create an account, we collect information such as your email address, password, and profile details.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Automatically Collected Information</h3>
                  <p className="text-slate-300 leading-relaxed">
                    We automatically collect certain information about your device and how you interact with our services, including IP address, browser type, operating system, referring URLs, and pages visited.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">How We Use Your Information</h2>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>To provide, maintain, and improve our services</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>To respond to your inquiries and provide customer support</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>To process transactions and send related information</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>To send promotional communications (with your consent)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>To monitor and analyze trends and usage patterns</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>To detect and prevent fraudulent or unauthorized activity</span>
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Sharing Your Information</h2>
              <p className="text-slate-300 leading-relaxed">
                We do not sell, trade, or share your personal information with third parties for marketing purposes. We may share information with:
              </p>
              <ul className="space-y-2 text-slate-300 ml-4">
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Service providers who assist us in operating our website and conducting our business</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Law enforcement when required by law or to protect our rights</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Other parties with your consent or at your direction</span>
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Data Security</h2>
              <p className="text-slate-300 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Cookies and Tracking</h2>
              <p className="text-slate-300 leading-relaxed">
                We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie preferences through your browser settings. Some features may not function properly if cookies are disabled.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Your Rights</h2>
              <p className="text-slate-300 leading-relaxed mb-3">
                You have certain rights regarding your personal information, including:
              </p>
              <ul className="space-y-2 text-slate-300 ml-4">
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>The right to access your personal information</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>The right to correct inaccurate data</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>The right to request deletion of your data</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>The right to opt-out of promotional communications</span>
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Contact Us</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                If you have questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 space-y-3">
                <p className="text-slate-300">
                  <span className="text-white font-semibold">Email:</span> luxereelspersonal@gmail.com
                </p>
                <p className="text-slate-300">
                  <span className="text-white font-semibold">Phone:</span> 07956244107
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Changes to This Policy</h2>
              <p className="text-slate-300 leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of material changes by updating the "Last updated" date at the top of this policy.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
