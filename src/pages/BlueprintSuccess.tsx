import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { verifySession } from '@/lib/stripe';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import Footer from '@/components/Footer';

export default function BlueprintSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const verify = async () => {
      if (!sessionId) {
        setError('No session ID found. Redirecting...');
        setTimeout(() => navigate('/blueprint'), 2000);
        return;
      }

      try {
        const result = await verifySession(sessionId);
        if (result.verified) {
          setVerified(true);
        } else {
          setError('Payment verification failed. Please contact support.');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to verify payment');
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, [sessionId, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
        <div className="flex-grow flex items-center justify-center p-4">
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" />
            <p className="text-slate-400">Verifying your payment...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !verified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
        <div className="flex-grow flex items-center justify-center p-4">
          <Card className="bg-slate-900/50 border-slate-800 max-w-2xl w-full">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-red-500" />
                Verification Error
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
              <Button
                onClick={() => navigate('/blueprint')}
                className="w-full"
              >
                Back to Blueprint
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="max-w-3xl w-full space-y-6">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-4xl font-bold text-white">
            Payment Successful!
          </h1>
          <p className="text-lg text-slate-400">
            Check your email for access instructions
          </p>
        </div>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Next Steps</CardTitle>
            <CardDescription className="text-slate-400">
              Here's what happens next to get you started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-500 font-semibold">1</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Check Your Email</h3>
                  <p className="text-slate-400">
                    You will receive your blueprint delivery details shortly
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-500 font-semibold">2</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Complete Onboarding</h3>
                  <p className="text-slate-400">
                    Fill out the onboarding form so we can personalize your support experience
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-500 font-semibold">3</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Start Your 7-Day Support</h3>
                  <p className="text-slate-400">
                    Your 7-day 1:1 support begins after onboarding is complete
                  </p>
                </div>
              </div>
            </div>

            <Alert className="bg-blue-500/10 border-blue-500/50">
              <AlertCircle className="h-4 w-4 text-blue-500" />
              <AlertDescription className="text-slate-300">
                You'll be contacted within 24 hours to start your personalized support session
              </AlertDescription>
            </Alert>

            <Button
              onClick={() => navigate('/support-onboarding')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg h-14"
              size="lg"
            >
              Start Support Onboarding →
            </Button>
          </CardContent>
        </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
