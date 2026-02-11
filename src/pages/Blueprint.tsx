import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createCheckoutSession } from '@/lib/stripe';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Footer from '@/components/Footer';

export default function Blueprint() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const cancelled = searchParams.get('cancelled') === 'true';

  useEffect(() => {
    if (cancelled) {
      setError('Payment was cancelled. You can try again when ready.');
    }
  }, [cancelled]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { url } = await createCheckoutSession(email);
      window.location.href = url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start checkout');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-4xl w-full space-y-8">
        {cancelled && (
          <Alert className="bg-amber-500/10 border-amber-500/50 text-amber-500">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Payment was cancelled. You can try again when ready.
            </AlertDescription>
          </Alert>
        )}

        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-3xl text-white">
                  AI Reels Marketing Blueprint
                </CardTitle>
                <p className="text-slate-400 mt-2 text-sm">
                  Complete reels automation system from content creation to viral growth
                </p>
              </div>
              <div className="text-3xl font-bold text-blue-500">
                £24.99
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            <Tabs defaultValue="included" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
                <TabsTrigger value="included">Included</TabsTrigger>
                <TabsTrigger value="skills">5 Core Modules</TabsTrigger>
                <TabsTrigger value="phases">7 Implementation Steps</TabsTrigger>
                <TabsTrigger value="support">Support</TabsTrigger>
              </TabsList>

              <TabsContent value="included" className="space-y-4">
                <h3 className="text-lg font-semibold text-white">What You Get:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">AI Reels Creation System</strong> - Complete guide to generating viral content using AI tools
                    </span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Content Templates Library</strong> - 50+ proven reels templates for various industries
                    </span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Platform Setup Guides</strong> - Step-by-step setup for Instagram, TikTok, and YouTube Shorts
                    </span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Posting Automation Framework</strong> - Schedule and automate your content distribution
                    </span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Engagement Strategies</strong> - Proven tactics to boost views, likes, and followers
                    </span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Analytics Dashboard Setup</strong> - Track performance and optimize your strategy
                    </span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">28 day 1:1 support</strong> - Direct access to implement your reels automation system
                    </span>
                  </li>
                  <li className="flex items-start text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="text-white">Lifetime Access</strong> - All materials, templates, and updates included
                    </span>
                  </li>
                </ul>
              </TabsContent>

              <TabsContent value="skills" className="space-y-4">
                <h3 className="text-lg font-semibold text-white mb-4">5 Core Modules Covered:</h3>
                <div className="grid gap-3">
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">1. AI Content Creation Mastery</h4>
                    <p className="text-sm text-slate-400">Learn to generate viral reels using AI video tools, script generators, and voice-over systems. Master the art of creating scroll-stopping content that converts.</p>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">2. Multi-Platform Strategy</h4>
                    <p className="text-sm text-slate-400">Understand the unique algorithms and best practices for Instagram Reels, TikTok, and YouTube Shorts. Optimize content for each platform's audience and features.</p>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">3. Automation & Scheduling Systems</h4>
                    <p className="text-sm text-slate-400">Set up automated posting workflows that publish content 24/7. Learn batch creation techniques and scheduling strategies for consistent growth.</p>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">4. Engagement & Growth Tactics</h4>
                    <p className="text-sm text-slate-400">Master the techniques that drive virality: hook formulas, retention editing, trending audio usage, and strategic hashtag deployment for maximum reach.</p>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">5. Analytics & Optimization</h4>
                    <p className="text-sm text-slate-400">Track performance metrics, identify winning content patterns, and continuously optimize your strategy based on data-driven insights for exponential growth.</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="phases" className="space-y-4">
                <h3 className="text-lg font-semibold text-white mb-4">Your 7-Step Implementation Journey:</h3>
                <div className="space-y-3">
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-start">
                      <span className="text-blue-500 font-bold mr-3">1.</span>
                      <div>
                        <h4 className="text-white font-semibold">Platform Selection & Setup</h4>
                        <p className="text-sm text-slate-400 mt-1">Choose your primary platforms based on your target audience. Complete setup guides for Instagram, TikTok, and YouTube Shorts with optimization tips.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-start">
                      <span className="text-blue-500 font-bold mr-3">2.</span>
                      <div>
                        <h4 className="text-white font-semibold">Content Strategy Planning</h4>
                        <p className="text-sm text-slate-400 mt-1">Develop your content pillars, posting schedule, and brand voice. Learn how to identify trending topics and create content calendars that drive engagement.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-start">
                      <span className="text-blue-500 font-bold mr-3">3.</span>
                      <div>
                        <h4 className="text-white font-semibold">AI Tools Setup & Integration</h4>
                        <p className="text-sm text-slate-400 mt-1">Set up your AI content creation toolkit including video generators, script writers, voice-over tools, and editing platforms. Get access to our recommended tool stack.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-start">
                      <span className="text-blue-500 font-bold mr-3">4.</span>
                      <div>
                        <h4 className="text-white font-semibold">Automation Configuration</h4>
                        <p className="text-sm text-slate-400 mt-1">Build your automated posting system with scheduling tools and workflows. Learn batch creation techniques to produce weeks of content in hours.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-start">
                      <span className="text-blue-500 font-bold mr-3">5.</span>
                      <div>
                        <h4 className="text-white font-semibold">Launch & Publishing Strategy</h4>
                        <p className="text-sm text-slate-400 mt-1">Execute your content launch with optimal posting times, captions, and hashtags. Learn the first 30 days growth tactics to build momentum.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-start">
                      <span className="text-blue-500 font-bold mr-3">6.</span>
                      <div>
                        <h4 className="text-white font-semibold">Performance Tracking & Analysis</h4>
                        <p className="text-sm text-slate-400 mt-1">Set up analytics dashboards to monitor views, engagement, and follower growth. Learn which metrics matter and how to interpret your data.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4">
                    <div className="flex items-start">
                      <span className="text-blue-500 font-bold mr-3">7.</span>
                      <div>
                        <h4 className="text-white font-semibold">Scale & Optimize</h4>
                        <p className="text-sm text-slate-400 mt-1">Double down on winning content formats, expand to additional platforms, and scale your production. Strategies for reaching 10K+ followers and beyond.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="support" className="space-y-4">
                <h3 className="text-lg font-semibold text-white mb-4">1:1 Support Includes:</h3>
                <Accordion type="single" collapsible className="space-y-2">
                  <AccordionItem value="phase1" className="border-slate-700">
                    <AccordionTrigger className="text-white hover:text-blue-400">Platform Selection & Account Setup</AccordionTrigger>
                    <AccordionContent className="text-slate-300">
                      Your support partner will help you choose the right platforms for your brand and niche. Get hands-on guidance setting up your accounts for maximum growth potential.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="phase2" className="border-slate-700">
                    <AccordionTrigger className="text-white hover:text-blue-400">Content Strategy Development</AccordionTrigger>
                    <AccordionContent className="text-slate-300">
                      Work with your support partner to develop your unique content strategy. Define your brand voice, content pillars, and posting schedule tailored to your goals.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="phase3" className="border-slate-700">
                    <AccordionTrigger className="text-white hover:text-blue-400">AI Tools Configuration</AccordionTrigger>
                    <AccordionContent className="text-slate-300">
                      Get personalized help setting up your AI content creation toolkit. Your support partner will ensure all tools are properly configured and integrated for seamless workflow.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="phase4" className="border-slate-700">
                    <AccordionTrigger className="text-white hover:text-blue-400">Automation System Setup</AccordionTrigger>
                    <AccordionContent className="text-slate-300">
                      Build your automated posting system with expert guidance. Learn scheduling strategies and batch creation techniques to maintain consistent output.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="phase5" className="border-slate-700">
                    <AccordionTrigger className="text-white hover:text-blue-400">Content Review & Optimization</AccordionTrigger>
                    <AccordionContent className="text-slate-300">
                      Submit your content for review and feedback. Your support partner will help optimize hooks, pacing, calls-to-action, and overall engagement potential.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="phase6" className="border-slate-700">
                    <AccordionTrigger className="text-white hover:text-blue-400">Growth & Troubleshooting</AccordionTrigger>
                    <AccordionContent className="text-slate-300">
                      Get ongoing support to troubleshoot issues and optimize your growth. Your support partner is available to answer questions and help you scale your presence.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>
            </Tabs>

            <Alert className="bg-slate-800/50 border-slate-700">
              <AlertCircle className="h-4 w-4 text-slate-400" />
              <AlertDescription className="text-slate-400">
                <strong className="text-white">Disclaimer:</strong> Results depend on implementation.
                If you don't put the work in, you won't see results.
              </AlertDescription>
            </Alert>

            <form onSubmit={handleCheckout} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg h-14"
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Redirecting to checkout...
                  </>
                ) : (
                  <>Get Instant Access - £24.99</>
                )}
              </Button>

              <p className="text-sm text-slate-400 text-center">
                Secure payment powered by Stripe
              </p>
            </form>

            <div className="pt-4 border-t border-slate-800">
              <Button
                variant="ghost"
                className="text-slate-400 hover:text-white"
                onClick={() => navigate('/learn-more')}
              >
                ← Back to options
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
