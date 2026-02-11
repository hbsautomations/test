import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Target } from 'lucide-react';

export default function ProspectResearchGuide() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Phase 2: Prospect Research & Discovery</h2>
        <p className="text-slate-400">
          The best leads come from direct research. Here are the best platforms and methodologies for finding decision-makers in your target niche.
        </p>
      </div>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Best Places to Find Contacts</CardTitle>
          <CardDescription>Platforms ranked by effectiveness and ease of use</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-white font-semibold">LinkedIn Sales Navigator</h4>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">★★★★★</span>
              </div>
              <p className="text-sm text-slate-300 mb-3">Most effective platform for B2B research and outreach</p>
              <div className="text-xs text-slate-400 space-y-1">
                <p>• Search by job title, company, industry, location</p>
                <p>• Filter by decision-makers (CEO, Manager, Director)</p>
                <p>• Cost: ~$50-100/month</p>
                <p>• Time to fill CRM: 1-2 hours for 50 prospects</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-white font-semibold">Google Maps / Google Search</h4>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">★★★★★</span>
              </div>
              <p className="text-sm text-slate-300 mb-3">Free and extremely effective for local and service businesses</p>
              <div className="text-xs text-slate-400 space-y-1">
                <p>• Search "[Niche] near me" or "[Niche] in [city]"</p>
                <p>• Find phone numbers, emails, websites directly</p>
                <p>• Cost: Free</p>
                <p>• Time to fill CRM: 2-3 hours for 50 prospects</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-white font-semibold">Apollo.io / Hunter.io</h4>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">★★★★☆</span>
              </div>
              <p className="text-sm text-slate-300 mb-3">Email finding and database tools</p>
              <div className="text-xs text-slate-400 space-y-1">
                <p>• Search by company name and job title</p>
                <p>• Automatically validate email addresses</p>
                <p>• Cost: $50-150/month</p>
                <p>• Time to fill CRM: 1-2 hours for 50 prospects</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-white font-semibold">Industry Directories & Associations</h4>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">★★★★☆</span>
              </div>
              <p className="text-sm text-slate-300 mb-3">Official business databases by industry</p>
              <div className="text-xs text-slate-400 space-y-1">
                <p>• Chamber of Commerce websites (often free)</p>
                <p>• Industry-specific directories</p>
                <p>• Cost: Free to $100+</p>
                <p>• Time to fill CRM: 2-4 hours for 50 prospects</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-white font-semibold">ZoomInfo / Apollo Database</h4>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">★★★★☆</span>
              </div>
              <p className="text-sm text-slate-300 mb-3">Large B2B prospect databases</p>
              <div className="text-xs text-slate-400 space-y-1">
                <p>• Massive verified contact database</p>
                <p>• API access and CSV exports</p>
                <p>• Cost: $200-500/month</p>
                <p>• Time to fill CRM: 30 minutes for 100+ prospects</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-white font-semibold">Facebook / Instagram</h4>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">★★★☆☆</span>
              </div>
              <p className="text-sm text-slate-300 mb-3">For consumer-focused or local service businesses</p>
              <div className="text-xs text-slate-400 space-y-1">
                <p>• Search local business groups and pages</p>
                <p>• Often includes contact information</p>
                <p>• Cost: Free</p>
                <p>• Time to fill CRM: 3-4 hours for 50 prospects</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Step-by-Step Research Process</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">1. Define Your Search Criteria</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Specific job titles to target (e.g., "Business Owner", "Operations Manager")</li>
                <li>• Company size range</li>
                <li>• Geographic location</li>
                <li>• Industry or vertical</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">2. Choose Primary Research Platform</h4>
              <p className="text-sm text-slate-300 mb-2">Pick the platform that works best for your niche:</p>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• B2B/Enterprise → LinkedIn Sales Navigator</li>
                <li>• Local Services → Google Maps</li>
                <li>• Quick Research → Hunter.io + Apollo.io</li>
                <li>• Large Volume → ZoomInfo</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">3. Extract Contact Information</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Full name</li>
                <li>• Email address</li>
                <li>• Phone number</li>
                <li>• Company name</li>
                <li>• Job title</li>
                <li>• LinkedIn profile link (if available)</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">4. Add to Your CRM/Spreadsheet</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Use Google Sheets, Notion, or professional CRM</li>
                <li>• Organize by date added, status, and priority</li>
                <li>• Create follow-up schedule</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">5. Validate & Segment</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Remove duplicates</li>
                <li>• Segment by qualification level</li>
                <li>• Prioritize warm leads (referrals, connections)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert className="bg-blue-500/10 border-blue-500/50">
        <Target className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-slate-300">
          <strong className="text-white">Daily Target:</strong> Aim to research 20-30 quality prospects per day. At this rate, you'll build a list of 100+ prospects in 3-5 days, giving you a full month of daily outreach.
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Contact Information Verification</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Use tools like Hunter.io to verify email validity before reaching out</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Check company website for updated contact information</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Look for recent LinkedIn activity to confirm current role/company</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Verify company is still active (check Crunchbase for startups)</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Check for common typos in email addresses</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
