'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, ArrowLeft, QrCode, ShieldCheck, Zap } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

const plans = [
  {
    name: 'Basic',
    price: 999,
    description: 'Perfect for getting started',
    features: ['Unlimited Shanti AI chat', 'Daily mood check-ins', '2 Async text sessions'],
    color: 'bg-secondary',
    textColor: 'text-primary'
  },
  {
    name: 'Standard',
    price: 1999,
    description: 'Our most popular plan',
    features: ['Everything in Basic', '8 Async text sessions', '1 Live Video call (30 min)', 'Personal growth roadmap'],
    color: 'bg-primary',
    textColor: 'text-white',
    popular: true
  },
  {
    name: 'Premium',
    price: 2999,
    description: 'Full mental wellness support',
    features: ['Unlimited Shanti AI chat', 'Unlimited Async text therapy', '2 Live Video sessions (60 min)', 'Priority therapist matching'],
    color: 'bg-zinc-900',
    textColor: 'text-white'
  }
];

export default function Subscriptions() {
  const [selectedPlan, setSelectedPlan] = useState('Standard');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubscribe = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { error } = await supabase
        .from('profiles')
        .update({ tier: selectedPlan })
        .eq('id', user.id);
      
      if (!error) {
        alert(`Successfully subscribed to ${selectedPlan}!`);
        router.push('/dashboard');
      } else {
        console.error('Error subscribing:', error);
      }
    } else {
      router.push('/login');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="p-6 flex items-center gap-4">
        <button onClick={() => router.back()} className="p-2 bg-white rounded-full shadow-sm hover:bg-secondary">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold font-headline">ManoShanti Plans</h1>
      </header>

      <main className="p-6 space-y-8">
        <div className="space-y-6">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              onClick={() => setSelectedPlan(plan.name)}
              className={`border-2 transition-all cursor-pointer relative overflow-hidden rounded-[2rem] ${
                selectedPlan === plan.name ? 'border-primary shadow-xl scale-[1.02]' : 'border-transparent shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-4 right-[-35px] bg-accent text-accent-foreground px-10 py-1 rotate-45 text-[10px] font-bold uppercase tracking-widest">
                  Popular
                </div>
              )}
              <CardHeader className={`${plan.color} ${plan.textColor} p-8`}>
                <div className="flex justify-between items-end">
                  <div>
                    <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                    <p className="opacity-80 text-sm">{plan.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold">₹{plan.price}</span>
                    <span className="text-xs opacity-70 block">/month</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </CardContent>
              {selectedPlan === plan.name && (
                <CardFooter className="p-8 pt-0">
                  <Button 
                    className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20"
                    onClick={handleSubscribe}
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : `Get ${plan.name} Plan`} <Zap className="ml-2 w-5 h-5" />
                  </Button>
                </CardFooter>
              )}
            </Card>
          ))}
        </div>

        <section className="bg-white p-8 rounded-[2rem] shadow-sm space-y-6 border border-border">
          <div className="flex items-center gap-4 border-b pb-6">
            <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center">
              <QrCode className="text-green-600 w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg">UPI & QR Support</p>
              <p className="text-xs text-muted-foreground">Pay securely via GPay, PhonePe, Paytm</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 border-b pb-6">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="text-blue-600 w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg">AES-256 Encryption</p>
              <p className="text-xs text-muted-foreground">Your financial and health data is encrypted</p>
            </div>
          </div>
          
          <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-medium">
            Powered by Razorpay Secure
          </p>
        </section>
      </main>
    </div>
  );
}
