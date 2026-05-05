
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { translations, Language } from '@/lib/translations';
import { Sparkles, Globe } from 'lucide-react';

const languages: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
];

export default function LandingPage() {
  const [selectedLang, setSelectedLang] = useState<Language>('en');
  const router = useRouter();

  const handleStart = () => {
    // In a real app, we'd persist the language choice
    localStorage.setItem('manoshanti_lang', selectedLang);
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-700">
      <div className="max-w-md w-full space-y-12">
        <div className="space-y-4">
          <div className="mx-auto w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="text-primary-foreground w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">ManoShanti</h1>
          <p className="text-muted-foreground text-lg">{translations[selectedLang].tagline}</p>
        </div>

        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
          <CardContent className="p-8 space-y-8">
            <div className="flex items-center justify-center gap-2 text-primary font-medium">
              <Globe className="w-5 h-5" />
              <span>{translations[selectedLang].selectLanguage}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setSelectedLang(lang.code)}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${
                    selectedLang === lang.code
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-transparent hover:bg-secondary text-muted-foreground'
                  }`}
                >
                  <span className="text-sm font-semibold">{lang.label}</span>
                  <span className="text-xs opacity-70">{lang.native}</span>
                </button>
              ))}
            </div>

            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-2xl shadow-lg transition-transform active:scale-95"
              onClick={handleStart}
            >
              {translations[selectedLang].getStarted}
            </Button>
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground/60 px-4">
          Secure. Private. Multilingual. Supporting your mental wellness across India.
        </p>
      </div>
    </div>
  );
}
