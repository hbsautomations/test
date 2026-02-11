import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Server, Sparkles, Play, TrendingUp } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Automation Server Setup',
      description: 'Learn the foundations',
      details: 'How to setup your own automation server from scratch and configure it for seamless content distribution',
      icon: Server,
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: 2,
      title: 'AI Content Tools',
      description: 'Master the technology',
      details: 'Tools we use to generate AI content seamlessly and create professional reels in minutes instead of hours',
      icon: Sparkles,
      color: 'from-purple-500 to-purple-600'
    },
    {
      number: 3,
      title: 'Viral Reels Factory',
      description: 'Build your system',
      details: 'How to setup the viral reels factory that produces engaging content consistently and scales with demand',
      icon: Play,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      number: 4,
      title: 'Growth & Monetization',
      description: 'Get paid for growth',
      details: 'Growing your account and getting paid through multiple revenue streams while building your personal brand',
      icon: TrendingUp,
      color: 'from-amber-500 to-amber-600'
    }
  ];

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            How It Works
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            When you purchase the blueprint, we teach you everything you need to build your AI-powered reels empire
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <Card
                key={step.number}
                className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300 group overflow-hidden"
              >
                <div className={`h-1 bg-gradient-to-r ${step.color}`} />
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-3xl font-bold text-slate-700 group-hover:text-slate-600">
                      {String(step.number).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <CardTitle className="text-xl text-white">{step.title}</CardTitle>
                    <CardDescription className="text-slate-400 mt-1">{step.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {step.details}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-slate-900/50 to-slate-800/50 border border-slate-800 rounded-lg p-8 text-center space-y-4">
          <p className="text-slate-300">
            Ready to build your AI reels business? Start with our complete blueprint and get <span className="text-blue-400 font-semibold">28 days of 1:1 support</span> to guide you through each step.
          </p>
          <p className="text-sm text-slate-500">
            This is a hands-on course designed for serious entrepreneurs ready to automate their content creation and scale their income.
          </p>
        </div>
      </div>
    </section>
  );
}
