import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Calendar } from 'lucide-react';
import Footer from '@/components/Footer';

export default function LearnMore() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-5xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Choose Your Reels Growth Path
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Select the option that best fits your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <Card
            className="bg-slate-900/50 border-slate-800 hover:border-blue-500/50 transition-all duration-300 cursor-pointer group"
            onClick={() => navigate('/blueprint')}
          >
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                <Sparkles className="w-8 h-8 text-blue-500" />
              </div>
              <CardTitle className="text-2xl text-white">
                DIY Reels Blueprint
              </CardTitle>
              <CardDescription className="text-slate-400 text-base">
                Complete reels marketing blueprint from setup to viral growth
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-slate-300 mb-6">
                <li className="flex items-start">
                  <span className="mr-2 text-blue-500">✓</span>
                  <span>AI reels creation tools and templates</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-blue-500">✓</span>
                  <span>Content planning calendars and posting schedules</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-blue-500">✓</span>
                  <span>Platform setup guides for Instagram, TikTok & YouTube</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-blue-500">✓</span>
                  <span>Engagement strategies and growth tactics</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-blue-500">✓</span>
                  <span>28 day 1:1 support for implementation</span>
                </li>
              </ul>
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                size="lg"
              >
                Get Started - £24.99
              </Button>
            </CardContent>
          </Card>

          <Card
            className="bg-slate-900/50 border-slate-800 hover:border-emerald-500/50 transition-all duration-300 cursor-pointer group"
            onClick={() => window.location.href = 'https://calendly.com/luxereelspersonal/30min'}
          >
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                <Calendar className="w-8 h-8 text-emerald-500" />
              </div>
              <CardTitle className="text-2xl text-white">
                Done-For-You Reels
              </CardTitle>
              <CardDescription className="text-slate-400 text-base">
                Book a call to see if you qualify for full-service reels automation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-slate-300 mb-6">
                <li className="flex items-start">
                  <span className="mr-2 text-emerald-500">✓</span>
                  <span>Custom AI reels automation system</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-emerald-500">✓</span>
                  <span>Complete setup and content strategy</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-emerald-500">✓</span>
                  <span>Ongoing content management and optimization</span>
                </li>
              </ul>
              <Button
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                size="lg"
              >
                Schedule Qualification Call
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <Button
            variant="ghost"
            className="text-slate-400 hover:text-white"
            onClick={() => navigate('/')}
          >
            ← Back to Home
          </Button>
        </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
