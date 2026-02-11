import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/lib/supabase';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import Footer from '@/components/Footer';

const onboardingSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  timezone: z.string().min(1, 'Please select your timezone'),
  skillLevel: z.string().min(1, 'Please select your skill level'),
  goals: z.string().min(10, 'Please describe your goals (minimum 10 characters)').max(500, 'Maximum 500 characters'),
  contactMethod: z.enum(['whatsapp', 'email'], {
    required_error: 'Please select a contact method',
  }),
});

type OnboardingFormData = z.infer<typeof onboardingSchema>;

export default function SupportOnboarding() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
  });

  const contactMethod = watch('contactMethod');

  const onSubmit = async (data: OnboardingFormData) => {
    setLoading(true);
    setError('');

    try {
      const { error: insertError } = await supabase
        .from('support_onboarding')
        .insert({
          full_name: data.fullName,
          email: data.email,
          timezone: data.timezone,
          skill_level: data.skillLevel,
          goals: data.goals,
          contact_method: data.contactMethod,
        });

      if (insertError) throw insertError;

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit onboarding form');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
        <div className="flex-grow flex items-center justify-center p-4">
          <Card className="bg-slate-900/50 border-slate-800 max-w-2xl w-full">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </div>
              <CardTitle className="text-3xl text-white">
                Onboarding Submitted!
              </CardTitle>
              <CardDescription className="text-lg text-slate-400">
                You'll be contacted within 24 hours to start your 7-day support
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert className="bg-blue-500/10 border-blue-500/50">
                <AlertCircle className="h-4 w-4 text-blue-500" />
                <AlertDescription className="text-slate-300">
                  Check your email for next steps and blueprint access instructions
                </AlertDescription>
              </Alert>
              <Button
                onClick={() => navigate('/')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                size="lg"
              >
                Return to Home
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
      <div className="flex-grow flex items-center justify-center p-4 py-12">
        <div className="max-w-2xl w-full">
        <div className="text-center space-y-4 mb-8">
          <h1 className="text-4xl font-bold text-white">
            Support Onboarding
          </h1>
          <p className="text-lg text-slate-400">
            Tell us about yourself so we can personalize your support experience
          </p>
        </div>

        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-2xl text-white">Your Information</CardTitle>
            <CardDescription className="text-slate-400">
              This helps us provide the best possible support for your needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-white">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fullName"
                  {...register('fullName')}
                  placeholder="John Doe"
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                />
                {errors.fullName && (
                  <p className="text-sm text-red-500">{errors.fullName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">
                  Email Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="john@example.com"
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone" className="text-white">
                  Timezone <span className="text-red-500">*</span>
                </Label>
                <Select onValueChange={(value) => setValue('timezone', value)}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                    <SelectValue placeholder="Select your timezone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GMT">GMT (London)</SelectItem>
                    <SelectItem value="EST">EST (New York)</SelectItem>
                    <SelectItem value="CST">CST (Chicago)</SelectItem>
                    <SelectItem value="MST">MST (Denver)</SelectItem>
                    <SelectItem value="PST">PST (Los Angeles)</SelectItem>
                    <SelectItem value="CET">CET (Central Europe)</SelectItem>
                    <SelectItem value="IST">IST (India)</SelectItem>
                    <SelectItem value="AEST">AEST (Sydney)</SelectItem>
                  </SelectContent>
                </Select>
                {errors.timezone && (
                  <p className="text-sm text-red-500">{errors.timezone.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="skillLevel" className="text-white">
                  Current Skill Level <span className="text-red-500">*</span>
                </Label>
                <Select onValueChange={(value) => setValue('skillLevel', value)}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                    <SelectValue placeholder="Select your skill level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner - Just getting started</SelectItem>
                    <SelectItem value="intermediate">Intermediate - Some experience</SelectItem>
                    <SelectItem value="advanced">Advanced - Experienced</SelectItem>
                  </SelectContent>
                </Select>
                {errors.skillLevel && (
                  <p className="text-sm text-red-500">{errors.skillLevel.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="goals" className="text-white">
                  What do you want to achieve? <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="goals"
                  {...register('goals')}
                  placeholder="Describe your goals and what you hope to accomplish with AI infrastructure..."
                  rows={4}
                  maxLength={500}
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                />
                {errors.goals && (
                  <p className="text-sm text-red-500">{errors.goals.message}</p>
                )}
              </div>

              <div className="space-y-3">
                <Label className="text-white">
                  Preferred Contact Method <span className="text-red-500">*</span>
                </Label>
                <RadioGroup
                  value={contactMethod}
                  onValueChange={(value) => setValue('contactMethod', value as 'whatsapp' | 'email')}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 bg-slate-800/30 p-3 rounded-lg border border-slate-700">
                    <RadioGroupItem value="whatsapp" id="whatsapp" />
                    <Label htmlFor="whatsapp" className="text-white cursor-pointer flex-1">
                      WhatsApp
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 bg-slate-800/30 p-3 rounded-lg border border-slate-700">
                    <RadioGroupItem value="email" id="email-contact" />
                    <Label htmlFor="email-contact" className="text-white cursor-pointer flex-1">
                      Email
                    </Label>
                  </div>
                </RadioGroup>
                {errors.contactMethod && (
                  <p className="text-sm text-red-500">{errors.contactMethod.message}</p>
                )}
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
                    Submitting...
                  </>
                ) : (
                  <>Submit Onboarding</>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
