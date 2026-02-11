import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, TrendingUp } from 'lucide-react';

export default function RevenueGuide() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Phase 5: Pricing & Revenue Models</h2>
        <p className="text-slate-400">
          How you structure payment determines your profitability. Let's explore proven models and how to implement them.
        </p>
      </div>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Revenue Models Explained</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Model 1: One-Time Project Fee</h4>
              <p className="text-sm text-slate-300 mb-3">Best for: App development, initial AI setup, one-off consulting</p>
              <div className="text-xs text-slate-400 space-y-2">
                <p><strong>Pricing Range:</strong> €2,000 - €25,000 per project</p>
                <p><strong>Pros:</strong> Fast cash flow, clear deliverables, easy to explain</p>
                <p><strong>Cons:</strong> No recurring revenue, high client acquisition costs relative to lifetime value</p>
                <p><strong>Timeline:</strong> 2-8 weeks to close</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Model 2: Monthly Retainer</h4>
              <p className="text-sm text-slate-300 mb-3">Best for: Ongoing maintenance, optimization, support, AI receptionist</p>
              <div className="text-xs text-slate-400 space-y-2">
                <p><strong>Pricing Range:</strong> €1,000 - €10,000+ per month</p>
                <p><strong>Pros:</strong> Predictable recurring revenue, higher lifetime value, deeper client relationships</p>
                <p><strong>Cons:</strong> Lower initial payment, needs good delivery to retain</p>
                <p><strong>Timeline:</strong> 30-40% easier to close than project work</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Model 3: Hybrid (Project + Retainer)</h4>
              <p className="text-sm text-slate-300 mb-3">Best for: Most AI services that have setup + ongoing needs</p>
              <div className="text-xs text-slate-400 space-y-2">
                <p><strong>Example:</strong> €5,000 setup + €2,000/month retainer</p>
                <p><strong>Pros:</strong> Gets immediate payment, establishes recurring revenue, clients feel invested</p>
                <p><strong>Cons:</strong> More complex to explain</p>
                <p><strong>Timeline:</strong> Balanced approach</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Model 4: Commission-Based</h4>
              <p className="text-sm text-slate-300 mb-3">Best for: Sales/leads generation services (AI cold callers, outreach automation)</p>
              <div className="text-xs text-slate-400 space-y-2">
                <p><strong>Pricing Range:</strong> 10-30% of deals generated</p>
                <p><strong>Pros:</strong> Aligned incentives, low risk for client, unlimited upside</p>
                <p><strong>Cons:</strong> Takes longer to get paid, depends on client execution</p>
                <p><strong>Example:</strong> AI generates 20 leads → client closes 5 at €10k each = €50k revenue, you get €5-15k</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Model 5: Tiered/Success-Based</h4>
              <p className="text-sm text-slate-300 mb-3">Best for: Results-driven services with measurable outcomes</p>
              <div className="text-xs text-slate-400 space-y-2">
                <p><strong>Example:</strong> €3,000 base + €500 per qualified lead beyond 10/month</p>
                <p><strong>Pros:</strong> Customer feels secure, shows confidence in your service</p>
                <p><strong>Cons:</strong> Revenue less predictable</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Recommended Pricing by Skill & Niche</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">No-Code Web Development</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• One-time project: €3,000 - €10,000</li>
                <li>• Monthly maintenance: €300 - €800</li>
                <li>• Recommended: €6,000 project + €500/month maintenance</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Personal AI Cold Caller</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Monthly retainer: €2,000 - €5,000</li>
                <li>• Setup + retainer: €3,000 setup + €2,500/month</li>
                <li>• Commission model: 15-25% of qualified appointments</li>
                <li>• Recommended: €3,000 setup + €3,000/month</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Prompting Infrastructure Guide</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Training/consulting: €2,000 - €5,000 per project</li>
                <li>• Monthly advisory: €1,500 - €4,000</li>
                <li>• Group workshops: €500-€1,000 per person</li>
                <li>• Recommended: €4,000 implementation + €2,000/month ongoing</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Outreach Mastery</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Setup + retainer: €2,000 setup + €1,500-€3,000/month</li>
                <li>• Performance-based: 10-20% of new customers attributed</li>
                <li>• Done-for-you service: €5,000 - €10,000/month</li>
                <li>• Recommended: €2,500 setup + €2,000/month + 5% on attributed revenue</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Monthly AI Awareness Cycles</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Monthly subscription: €500 - €2,000 per person</li>
                <li>• Group plan: €3,000 - €8,000 per team</li>
                <li>• Corporate training: €10,000 - €25,000 per quarter</li>
                <li>• Recommended: €999/month for individual + €4,999 for team tier</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert className="bg-blue-500/10 border-blue-500/50">
        <TrendingUp className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-slate-300">
          <strong className="text-white">Revenue Math:</strong> 5 clients at €3,000/month = €15,000 MRR (€180k/year). The key is getting to 5 clients in your first 3 months. Your focus should be on sales, not perfecting the service.
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Contract Essentials</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">What to Include</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Clear scope: What you're delivering and what you're NOT</li>
                <li>• Payment terms: Due date (net 7, net 30) and late payment penalties</li>
                <li>• Cancellation clause: How/when either party can end the relationship</li>
                <li>• Retainer notice: For monthly retainers, typically 30 days to cancel</li>
                <li>• Revision limits: Max revisions/changes included (especially for project work)</li>
                <li>• NDA/Confidentiality: Protect client data and your methods</li>
                <li>• Liability limits: What you're not responsible for</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Tools for Contracts</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Use templates from Rocket Lawyer, LawDepot, or Docusign</li>
                <li>• Personalize with your terms but start from a template</li>
                <li>• Get reviewed by a lawyer if this is your first time (€200-500 investment)</li>
                <li>• Use e-signature (DocuSign, HelloSign) for professional presentation</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Payment Setup & Collection</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Payment Methods</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Bank Transfer: Most professional for B2B, may take 3-5 days</li>
                <li>• Credit Card: Via Stripe or PayPal, easier but takes 2.9% + fees</li>
                <li>• ACH (US)/SEPA (EU): Direct bank-to-bank, fastest and cheapest</li>
                <li>• Retainers: Set up recurring/automatic billing to reduce late payments</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Best Practices</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Always get 50% upfront for project work</li>
                <li>• For retainers, bill on 1st of month or collect first payment immediately</li>
                <li>• Use automated invoicing (Wave, FreshBooks) to send reminders automatically</li>
                <li>• Pause work if payment is 2+ weeks late</li>
                <li>• Document everything - payments are proof of agreement</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Upsells & Expansion Revenue</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Natural Upsells by Service</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• <strong>AI App:</strong> Hosting maintenance → Annual support plan → Custom features</li>
                <li>• <strong>Automated Outreach:</strong> Setup → Lead management system → Analytics dashboard</li>
                <li>• <strong>Cold Caller:</strong> Calls only → Call + Email follow-up → Appointment setting</li>
                <li>• <strong>Receptionist:</strong> Call answering → Message to sales rep → Calendar integration</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">How to Present Upsells</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Introduce after 4-6 weeks when they see initial results</li>
                <li>• Frame as "next level" not an add-on</li>
                <li>• Show ROI clearly: "For every €500/month you invest, you see €2k revenue"</li>
                <li>• Test it: "Let's try this premium version for 30 days"</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Customer Retention & Churn</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Track your churn rate: Good is under 5-10% monthly churn for retainers</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Monthly check-ins: Schedule 30-min calls to discuss results and optimization</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Results tracking: Send monthly reports with key metrics and ROI</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Win-back campaigns: Reach out 30 days after cancellation with new features/results</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Client lifetime value: Aim for 12+ months average to justify sales costs</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
