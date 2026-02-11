import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

export default function TermsOfService() {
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
                Terms of Service
              </h1>
              <p className="text-slate-400 text-lg">
                Last updated: February 2026
              </p>
            </div>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
              <p className="text-slate-300 leading-relaxed">
                By accessing and using this website and our services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">2. Use License</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Permission is granted to temporarily download one copy of the materials (information or software) on Luxe Reels' website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="space-y-2 text-slate-300 ml-4">
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Modify or copy the materials</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Use the materials for any commercial purpose or for any public display</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Attempt to decompile or reverse engineer any software contained on the website</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Remove any copyright or other proprietary notations from the materials</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Transfer the materials to another person or "mirror" the materials on any other server</span>
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">3. Disclaimer</h2>
              <p className="text-slate-300 leading-relaxed">
                The materials on Luxe Reels' website are provided on an 'as is' basis. Luxe Reels makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">4. Limitations</h2>
              <p className="text-slate-300 leading-relaxed">
                In no event shall Luxe Reels or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Luxe Reels' website, even if Luxe Reels or a Luxe Reels authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">5. Accuracy of Materials</h2>
              <p className="text-slate-300 leading-relaxed">
                The materials appearing on Luxe Reels' website could include technical, typographical, or photographic errors. Luxe Reels does not warrant that any of the materials on its website are accurate, complete, or current. Luxe Reels may make changes to the materials contained on its website at any time without notice.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">6. Materials and Content</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                The content provided through our website, including but not limited to educational materials, guides, templates, and business strategies, is for informational purposes only. You acknowledge that:
              </p>
              <ul className="space-y-2 text-slate-300 ml-4">
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Results may vary based on individual implementation and market conditions</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>We do not guarantee specific financial outcomes</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>You are responsible for your own business decisions and outcomes</span>
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">7. Limitations on Liability</h2>
              <p className="text-slate-300 leading-relaxed">
                In no case shall Luxe Reels, its officers, directors, or agents be liable for any indirect, incidental, special, consequential, or punitive damages, or any damages whatsoever, even if Luxe Reels has been advised of the possibility of such damages.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">8. Account and User Conduct</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                If you create an account, you are responsible for maintaining the confidentiality of your account information and password. You agree to accept responsibility for all activities that occur under your account. You agree not to:
              </p>
              <ul className="space-y-2 text-slate-300 ml-4">
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Violate any laws or regulations</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Infringe on any intellectual property rights</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-blue-400">•</span>
                  <span>Engage in any activity that disrupts our services</span>
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">9. Payment Terms</h2>
              <p className="text-slate-300 leading-relaxed">
                All payments are processed securely through Stripe. By making a purchase, you agree to pay the stated price. Refund policies are determined at the time of purchase and will be clearly displayed before checkout.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">10. Intellectual Property Rights</h2>
              <p className="text-slate-300 leading-relaxed">
                All content on this website, including text, graphics, logos, images, and software, is the property of Luxe Reels or its content suppliers and is protected by international copyright laws. You may not reproduce, distribute, or transmit any content without our prior written permission.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">11. Third-Party Links</h2>
              <p className="text-slate-300 leading-relaxed">
                Luxe Reels has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Luxe Reels of the site. Use of any such linked website is at the user's own risk.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">12. Modifications to Terms</h2>
              <p className="text-slate-300 leading-relaxed">
                Luxe Reels may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">13. Governing Law</h2>
              <p className="text-slate-300 leading-relaxed">
                These terms and conditions are governed by and construed in accordance with the laws of the United Kingdom, and you irrevocably submit to the exclusive jurisdiction of the courts located in the United Kingdom.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">14. Contact Information</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                If you have questions about these Terms of Service, please contact us:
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
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
