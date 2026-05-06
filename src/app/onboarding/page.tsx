
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { User, Shield, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

const questions = [
  { id: 1, text: "How often have you felt stressed in the last week?", options: ["Rarely", "Sometimes", "Often", "Always"] },
  { id: 2, text: "How is your sleep quality lately?", options: ["Good", "Average", "Poor", "Very Poor"] },
  { id: 3, text: "Do you feel connected with people around you?", options: ["Connected", "Somewhat", "Isolated", "Lonely"] },
  { id: 4, text: "Are you struggling with work or academic pressure?", options: ["Not at all", "Manageable", "Hard", "Overwhelming"] },
  { id: 5, text: "How would you rate your overall mood today?", options: ["Happy", "Neutral", "Anxious", "Sad"] }
];

export default function OnboardingQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [username, setUsername] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const router = useRouter();

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowProfile(true);
    }
  };

  const handleComplete = async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const tier = answers.filter(a => ['Always', 'Very Poor', 'Lonely', 'Overwhelming', 'Sad'].includes(a)).length > 2 ? 'Therapy Tier' : 'Self-Help Tier';
      
      const { error } = await supabase
        .from('profiles')
        .update({
          username: username || 'Anonymous User',
          tier: tier,
          language: localStorage.getItem('i18nextLng') || 'en'
        })
        .eq('id', user.id);

      if (error) {
        console.error('Error updating profile:', error);
      }
    }
    
    router.push('/dashboard');
  };

  if (showProfile) {
    return (
      <div className="min-h-screen bg-background p-6 flex items-center justify-center">
        <Card className="w-full max-w-md border-none shadow-xl rounded-[2rem]">
          <CardContent className="p-10 space-y-8">
            <div className="text-center space-y-2">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <User className="text-primary w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold font-headline">Create Your Profile</h2>
              <p className="text-muted-foreground">Stay anonymous or use your name - your privacy is our priority.</p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter a username..."
                  className="w-full h-14 bg-secondary/50 border-none rounded-2xl px-6 focus:ring-2 focus:ring-primary outline-none"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-2xl border border-primary/10">
                <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-primary/80 leading-relaxed">
                  DPDP Act 2023 Compliant: We never share your data with third parties. All therapy sessions are end-to-end encrypted.
                </p>
              </div>
              <Button className="w-full h-14 rounded-2xl text-lg font-semibold" onClick={handleComplete}>
                Start My Journey
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-lg space-y-10">
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm font-medium text-muted-foreground">
            <span>Assessment</span>
            <span>{currentStep + 1} / {questions.length}</span>
          </div>
          <Progress value={((currentStep + 1) / questions.length) * 100} className="h-2" />
        </div>

        <div className="space-y-8">
          <h2 className="text-3xl font-bold font-headline text-center leading-tight">
            {questions[currentStep].text}
          </h2>

          <div className="grid gap-3">
            {questions[currentStep].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="w-full p-6 text-left bg-card rounded-2xl border-2 border-transparent hover:border-primary hover:bg-primary/5 transition-all group flex justify-between items-center"
              >
                <span className="text-lg font-medium">{option}</span>
                <CheckCircle2 className="w-6 h-6 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
