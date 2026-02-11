import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Zap } from 'lucide-react';

export default function OutreachGuide() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Phase 3: Business Owner Outreach</h2>
        <p className="text-slate-400">
          Getting in touch is about finding the right channel, crafting compelling messages, and following up persistently without being pushy.
        </p>
      </div>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Multi-Channel Outreach Strategy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Channel 1: Cold Email (Most Scalable)</h4>
              <ul className="text-sm text-slate-300 space-y-1 mb-3">
                <li>• Best for: B2B outreach at scale</li>
                <li>• Response rate: 2-5% is normal</li>
                <li>• Tools: GMass, Mailchimp, or dedicated email platforms</li>
                <li>• Timing: Send Tuesday-Thursday, 9-10am or 1-2pm</li>
              </ul>
              <p className="text-xs text-slate-400">Send to 10-20 people per day to avoid spam filtering</p>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Channel 2: LinkedIn Connection + Message</h4>
              <ul className="text-sm text-slate-300 space-y-1 mb-3">
                <li>• Best for: B2B and mid-market</li>
                <li>• Response rate: 5-10% is normal</li>
                <li>• Personalization critical</li>
                <li>• Wait 1-2 days after connection before first message</li>
              </ul>
              <p className="text-xs text-slate-400">Can send 20-30 connections per day</p>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Channel 3: Direct Phone Call</h4>
              <ul className="text-sm text-slate-300 space-y-1 mb-3">
                <li>• Best for: High-value prospects</li>
                <li>• Response rate: 10-20% get speaking time</li>
                <li>• Highest conversion rate to booking</li>
                <li>• Perfect for follow-up after email</li>
              </ul>
              <p className="text-xs text-slate-400">Call during business hours, keep initial call under 90 seconds</p>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Channel 4: Video Message</h4>
              <ul className="text-sm text-slate-300 space-y-1 mb-3">
                <li>• Best for: Personalized outreach</li>
                <li>• Response rate: 20-30% is achievable</li>
                <li>• Tools: Loom (free), Wistia, or BombBomb</li>
                <li>• Length: 30-60 seconds maximum</li>
              </ul>
              <p className="text-xs text-slate-400">Great follow-up tool after initial email</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Cold Email Template Examples</CardTitle>
          <CardDescription>Copy and customize these for your niche</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-slate-800/50 p-4 rounded-lg">
            <h4 className="text-white font-semibold mb-3">Template 1: Short & Direct</h4>
            <div className="bg-slate-900 p-3 rounded text-xs text-slate-300 font-mono space-y-2">
              <p><strong>Subject:</strong> Quick question about [Company Name]</p>
              <p><strong>Body:</strong></p>
              <p>Hey [First Name],</p>
              <p>I work with [similar companies/industry] to [specific outcome - save time/increase revenue/reduce costs].</p>
              <p>Saw you're running [Company Name] - thought you might find this valuable.</p>
              <p>Would you be open to a 15-minute call next week?</p>
              <p>[Your name]</p>
            </div>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-lg">
            <h4 className="text-white font-semibold mb-3">Template 2: Value-First</h4>
            <div className="bg-slate-900 p-3 rounded text-xs text-slate-300 font-mono space-y-2">
              <p><strong>Subject:</strong> Helping [Industry] companies save 10+ hours/week</p>
              <p><strong>Body:</strong></p>
              <p>Hi [First Name],</p>
              <p>I've been working with [specific industry] on [specific problem]. Most are seeing [quantified result].</p>
              <p>Given your background with [specific reference from their profile], I thought you might benefit from [specific solution].</p>
              <p>Happy to share a quick case study if you're interested.</p>
              <p>[Your name]</p>
            </div>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-lg">
            <h4 className="text-white font-semibold mb-3">Template 3: Problem-Aware</h4>
            <div className="bg-slate-900 p-3 rounded text-xs text-slate-300 font-mono space-y-2">
              <p><strong>Subject:</strong> Re: [Pain point you observed]</p>
              <p><strong>Body:</strong></p>
              <p>Hi [First Name],</p>
              <p>Most [industry] teams struggle with [specific pain point] - it's costing them [specific impact].</p>
              <p>I've built a system that helps [specific companies/industry] solve this in [timeframe].</p>
              <p>Worth a 15-minute chat?</p>
              <p>[Your name]</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Follow-Up Sequence</CardTitle>
          <CardDescription>When to reach back out if no response</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold">Email 1 (Day 1):</h4>
              <p className="text-sm text-slate-300">Send your initial cold email</p>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold">Email 2 (Day 3-4):</h4>
              <p className="text-sm text-slate-300">Light follow-up: "Just wanted to make sure this landed in your inbox" - Keep it short</p>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold">Email 3 (Day 7):</h4>
              <p className="text-sm text-slate-300">New angle or value: Share a relevant case study or insight specific to their industry</p>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold">Phone Call (Day 8-10):</h4>
              <p className="text-sm text-slate-300">Call instead of email. Quick intro: "Hi [Name], I sent you a couple emails about [topic]. Got 30 seconds?"</p>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold">Video Message (Day 14):</h4>
              <p className="text-sm text-slate-300">Send personalized video: "Just realized I should have sent this first, here's what I meant..."</p>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold">Final Email (Day 20):</h4>
              <p className="text-sm text-slate-300">Last attempt: "I'll let you go, but if this ever becomes relevant, my details are below"</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert className="bg-blue-500/10 border-blue-500/50">
        <Zap className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-slate-300">
          <strong className="text-white">Pro Tip:</strong> Most sales happen after 3-5 touches. Don't give up too early! But always respect "no" when someone explicitly asks you to stop contacting them.
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Personalization Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Reference something specific from their LinkedIn profile or company website</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Mention a recent company achievement or news you found</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Reference mutual connections when possible</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Mention specific details about their industry challenges</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Use their first name naturally in your message</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Include specific numbers and results in your value proposition</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
