import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Lightbulb } from 'lucide-react';

export default function NicheSelectionGuide() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Phase 1: Niche Selection & Strategy</h2>
        <p className="text-slate-400">
          Choosing the right niche is crucial for your success. A well-chosen niche means easier sales, better pricing power, and faster business growth.
        </p>
      </div>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">How to Pick Your Niche</CardTitle>
          <CardDescription>Strategic framework for niche selection</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Step 1: Assess Your Strengths</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• What AI skill are you most interested in building?</li>
                <li>• Do you have background knowledge in any specific industry?</li>
                <li>• Who do you have existing connections with?</li>
                <li>• What problems could you solve better than most?</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Step 2: Identify Market Opportunities</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Which industries are hiring most AI consultants?</li>
                <li>• Where is there visible demand for your AI skill?</li>
                <li>• Which sectors have the highest budgets for tech solutions?</li>
                <li>• Where can you charge premium prices?</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Step 3: Evaluate Business Size</h4>
              <div className="text-sm text-slate-300 space-y-2 mt-2">
                <p><strong>Small Businesses (1-50 employees):</strong> Lower budgets, faster decision-making, personal relationships critical</p>
                <p><strong>Mid-Market (51-500 employees):</strong> Larger budgets, committee decisions, longer sales cycles</p>
                <p><strong>Enterprise (500+ employees):</strong> Biggest budgets, complex procurement, multi-stakeholder approval</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Step 4: Research Competition & Profitability</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• How many competitors are targeting this niche?</li>
                <li>• What are the typical deal sizes in this market?</li>
                <li>• How quickly can you close deals?</li>
                <li>• What's the potential for recurring revenue?</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Top Niche Categories for Each AI Skill</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-sm text-slate-300"><strong className="text-white">No-Code Web Development:</strong> SaaS startups, digital agencies, coaches, small businesses, local service providers</p>
            </div>
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-sm text-slate-300"><strong className="text-white">Personal AI Cold Caller:</strong> B2B services, real estate, insurance, financial services, recruitment, consulting</p>
            </div>
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-sm text-slate-300"><strong className="text-white">Prompting Infrastructure Guide:</strong> Tech agencies, AI companies, enterprise clients, software developers, consultants</p>
            </div>
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-sm text-slate-300"><strong className="text-white">Outreach Mastery:</strong> Marketing agencies, freelancers, entrepreneurs, SaaS companies, sales teams, coaches</p>
            </div>
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-sm text-slate-300"><strong className="text-white">Monthly AI Awareness Cycles:</strong> Business leaders, executives, training companies, consultants, corporate development teams</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert className="bg-blue-500/10 border-blue-500/50">
        <Lightbulb className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-slate-300">
          <strong className="text-white">Pro Tip:</strong> The best niche is one where you can find at least 100+ qualified leads within 2-3 hours of research. If you can't find prospects easily, the niche is too small or too obscure.
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Questions to Ask Yourself</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Can I find at least 100+ qualified prospects in this niche within 2-3 hours?</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Does this business type have budget to spend on the solution I'm offering?</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Can I close deals in this niche within 2-4 weeks on average?</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Is there potential for recurring revenue or upsells?</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Do I genuinely understand the pain points of this industry?</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Can I charge premium prices in this market (€3,000+ per month or project)?</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
