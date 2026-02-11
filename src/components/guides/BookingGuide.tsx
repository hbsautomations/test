import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Calendar } from 'lucide-react';

export default function BookingGuide() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Phase 4: Calendar & Booking Strategy</h2>
        <p className="text-slate-400">
          Converting prospects into booked calls is critical. Make booking as easy as possible with the right setup and messaging.
        </p>
      </div>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Calendly Setup Guide</CardTitle>
          <CardDescription>Step-by-step configuration for maximum conversions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Step 1: Create Calendar Link</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Go to calendly.com and sign up (free tier available)</li>
                <li>• Choose event type: "Consultation" or "Discovery Call"</li>
                <li>• Set duration: 20-30 minutes is ideal for initial calls</li>
                <li>• Create custom URL (e.g., calendly.com/yourname)</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Step 2: Set Availability</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Open slots: Monday-Friday, 9am-5pm in your timezone</li>
                <li>• Block time between calls (15-30 min buffer)</li>
                <li>• Exclude lunch time (12-1pm)</li>
                <li>• Add your timezone so prospects know when they're booking</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Step 3: Write Compelling Event Description</h4>
              <div className="bg-slate-900 p-3 rounded text-xs text-slate-300 mt-2">
                <p className="mb-2"><strong>Title:</strong> Strategy Call (vs. just "Meeting")</p>
                <p className="mb-2"><strong>Description:</strong></p>
                <p>"During our call, we'll discuss your [specific problem area] and I'll show you how I help [similar companies] [achieve specific result]."</p>
                <p className="mt-3"><strong>Cancellation policy:</strong> "Please cancel 24h in advance if you can't make it"</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Step 4: Add Confirmation Email</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Confirm what you'll discuss</li>
                <li>• Provide your video call link (Zoom/Google Meet)</li>
                <li>• Send any prep materials they should review</li>
                <li>• Restate the value they'll get from the call</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Booking Page Copy Examples</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-slate-800/50 p-4 rounded-lg">
            <h4 className="text-white font-semibold mb-3">For AI Automated Outreach</h4>
            <div className="bg-slate-900 p-3 rounded text-sm text-slate-300">
              <p>"Book your free strategy call to see how I can help automate your outreach and get 5-10x more qualified leads without hiring new team members."</p>
            </div>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-lg">
            <h4 className="text-white font-semibold mb-3">For AI 24/7 Receptionist</h4>
            <div className="bg-slate-900 p-3 rounded text-sm text-slate-300">
              <p>"Let's discuss how an AI receptionist can handle your after-hours calls, freeing up your team to focus on growth."</p>
            </div>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-lg">
            <h4 className="text-white font-semibold mb-3">For App/Website Development</h4>
            <div className="bg-slate-900 p-3 rounded text-sm text-slate-300">
              <p>"In this call, we'll map out your vision for [type of app] and show you exactly how to build it efficiently and profitably."</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Getting People to Book</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">In Email: Direct CTA</h4>
              <div className="bg-slate-900 p-3 rounded text-sm text-slate-300">
                <p>Instead of: "Let me know if you'd like to chat"</p>
                <p className="mt-2">Use: "Here's my calendar → [link] - just grab a time that works best"</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">In LinkedIn Message: Two Options</h4>
              <div className="bg-slate-900 p-3 rounded text-sm text-slate-300">
                <p>"Would you be open to a quick 20-min call next Tuesday or Thursday at 2pm?"</p>
                <p className="mt-2">Or: "Grab a time on my calendar if you're interested → [link]"</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">In Phone Call: Assumptive Close</h4>
              <div className="bg-slate-900 p-3 rounded text-sm text-slate-300">
                <p>"Great, let me grab a time on my calendar - does Tuesday at 2pm work, or would Friday be better?"</p>
              </div>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">In Follow-Up: Urgency</h4>
              <div className="bg-slate-900 p-3 rounded text-sm text-slate-300">
                <p>"I've got 2 slots next week - Tuesday morning or Thursday afternoon. Which works?"</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert className="bg-blue-500/10 border-blue-500/50">
        <Calendar className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-slate-300">
          <strong className="text-white">Conversion Tip:</strong> People are 3x more likely to book when you give specific times instead of asking "do you want to schedule?". Always offer 2-3 specific options.
        </AlertDescription>
      </Alert>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Pre-Call Preparation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">24 Hours Before</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Send reminder email with Zoom/Meet link</li>
                <li>• Include agenda of what you'll discuss</li>
                <li>• Share any prep materials (1-2 page PDF max)</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">1 Hour Before</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Review prospect's company and background</li>
                <li>• Prepare case studies relevant to their industry</li>
                <li>• Have pricing/proposal templates ready</li>
                <li>• Test your video/audio quality</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">During Call: Call Structure</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Minutes 1-3: Rapport building & their background</li>
                <li>• Minutes 3-10: Ask about their current challenges</li>
                <li>• Minutes 10-15: Show your solution/results</li>
                <li>• Minutes 15-20: Next steps & booking</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg">
              <h4 className="text-white font-semibold mb-2">After Call: Follow-Up</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Send summary email within 1 hour</li>
                <li>• Recap what you discussed</li>
                <li>• Include next steps (proposal, another call, etc.)</li>
                <li>• Include your calendar link if scheduling follow-up</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800/30 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">No-Shows & Cancellations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Send 24-hour reminder - this reduces no-shows by 50%</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>If they cancel, ask why and reschedule within 48 hours</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>If they no-show, follow up with "Everything okay?" - many still convert</span>
            </li>
            <li className="flex items-start text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <span>Track booking-to-show rate - aim for 70%+</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
