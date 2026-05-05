
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Language, translations } from '@/lib/translations';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [lang, setLang] = useState<Language>('en');
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('manoshanti_lang') as Language;
    if (saved) setLang(saved);
  }, []);

  const handleSendOtp = () => {
    if (phone.length === 10) setStep('otp');
  };

  const handleVerify = () => {
    if (otp.length === 6) {
      router.push('/onboarding');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <Card className="w-full max-w-md border-none shadow-2xl overflow-hidden rounded-[2rem]">
        <div className="bg-primary h-2 w-full" />
        <CardHeader className="text-center pt-10">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <ShieldCheck className="text-primary w-6 h-6" />
          </div>
          <CardTitle className="text-2xl font-bold font-headline">
            {step === 'phone' ? translations[lang].otpPrompt : 'Verify OTP'}
          </CardTitle>
          <CardDescription>
            {step === 'phone' 
              ? 'Enter your 10-digit mobile number' 
              : `Enter the 6-digit code sent to +91 ${phone}`}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          {step === 'phone' ? (
            <div className="space-y-4">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  +91
                </span>
                <Input
                  type="tel"
                  placeholder="00000 00000"
                  className="pl-14 h-14 text-lg rounded-xl border-2 focus-visible:ring-primary"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                />
              </div>
              <Button 
                className="w-full h-14 text-lg rounded-xl"
                disabled={phone.length !== 10}
                onClick={handleSendOtp}
              >
                Get OTP <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex gap-2 justify-between">
                {[...Array(6)].map((_, i) => (
                  <Input
                    key={i}
                    className="w-12 h-14 text-center text-xl font-bold rounded-xl border-2"
                    maxLength={1}
                    value={otp[i] || ''}
                    onChange={(e) => {
                      const newOtp = otp.split('');
                      newOtp[i] = e.target.value;
                      setOtp(newOtp.join(''));
                      if (e.target.value && i < 5) {
                        (e.target.nextElementSibling as HTMLInputElement)?.focus();
                      }
                    }}
                  />
                ))}
              </div>
              <Button className="w-full h-14 text-lg rounded-xl" onClick={handleVerify}>
                Verify & Continue
              </Button>
              <button 
                onClick={() => setStep('phone')}
                className="w-full text-center text-sm text-primary font-medium hover:underline"
              >
                Change mobile number
              </button>
            </div>
          )}
          
          <div className="flex items-center gap-2 justify-center text-[10px] text-muted-foreground uppercase tracking-widest mt-4">
            <span className="h-[1px] w-8 bg-border" />
            Secure WhatsApp Login
            <span className="h-[1px] w-8 bg-border" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
