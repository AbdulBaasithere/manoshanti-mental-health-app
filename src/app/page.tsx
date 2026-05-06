'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Language } from '@/lib/translations';
import '@/i18n'; // Initialize i18next config
import {
  Sparkles, Globe, ShieldCheck, MessageCircle, Users, Heart, ChevronRight,
  Menu, X, ArrowRight, CheckCircle2, Lock, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const languages: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
];

export default function LandingPage() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLangSelector, setShowLangSelector] = useState(false);
  const router = useRouter();

  // Scroll listener for navbar styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStart = () => {
    // i18next already persists language; no need for manual localStorage
    router.push('/login');
  };

  // Features & steps now use t() directly - they auto-update when language changes
  const features = [
    { icon: <MessageCircle className="w-6 h-6 text-primary" />, title: t('feat_ai_title'), desc: t('feat_ai_desc') },
    { icon: <ShieldCheck className="w-6 h-6 text-primary" />, title: t('feat_privacy_title'), desc: t('feat_privacy_desc') },
    { icon: <Users className="w-6 h-6 text-primary" />, title: t('feat_experts_title'), desc: t('feat_experts_desc') },
    { icon: <Globe className="w-6 h-6 text-primary" />, title: t('feat_multi_title'), desc: t('feat_multi_desc') }
  ];

  const steps = [
    { step: "01", title: t('how_1_title'), desc: t('how_1_desc') },
    { step: "02", title: t('how_2_title'), desc: t('how_2_desc') },
    { step: "03", title: t('how_3_title'), desc: t('how_3_desc') }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFF] text-foreground font-sans selection:bg-primary/10 selection:text-primary">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b py-3 shadow-sm' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-primary font-headline">ManoShanti</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">{t('nav_features')}</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">{t('nav_howItWorks')}</a>
            <a href="#about" className="hover:text-primary transition-colors">{t('nav_about')}</a>
            <Button variant="ghost" onClick={() => setShowLangSelector(true)} className="gap-2">
              <Globe className="w-4 h-4" />
              {languages.find(l => l.code === i18n.language)?.label}
            </Button>
            <Button onClick={handleStart} className="rounded-full px-6 shadow-md shadow-primary/10">{t('nav_getStarted')}</Button>
          </div>

          <button className="md:hidden p-2 text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-lg font-medium">
              <a href="#features" onClick={() => setIsMenuOpen(false)}>{t('nav_features')}</a>
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>{t('nav_howItWorks')}</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>{t('nav_about')}</a>
              <Button variant="outline" onClick={() => setShowLangSelector(true)} className="justify-between">
                <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> {t('nav_language')}</span>
                <span>{languages.find(l => l.code === i18n.language)?.label}</span>
              </Button>
              <Button onClick={handleStart} className="w-full py-6 text-lg rounded-xl">{t('nav_getStarted')}</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
            <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
          </div>

          <div className="container mx-auto px-6 text-center max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 text-primary text-sm font-medium mb-6 border border-primary/10">
                <Zap className="w-4 h-4 fill-current" />
                <span>{t('hero_badge')}</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-primary to-primary/80 leading-[1.1]">
                {t('hero_title_1')} <br />
                <span className="text-accent italic">{t('hero_title_2')}</span> {t('hero_title_3')}
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                {t('hero_desc')}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button onClick={handleStart} size="lg" className="h-14 px-8 text-lg rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all group">
                  {t('hero_start')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-2xl bg-white">
                  {t('hero_ai')}
                </Button>
              </div>

              <div className="mt-16 flex items-center justify-center gap-8 grayscale opacity-50 overflow-hidden whitespace-nowrap">
                <span className="font-bold text-xl">{t('hero_trusted')}</span>
                <span className="font-bold text-xl">•</span>
                <span className="font-bold text-xl">{t('hero_privacy')}</span>
                <span className="font-bold text-xl">•</span>
                <span className="font-bold text-xl">{t('hero_247')}</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-secondary/30">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('features_title')}</h2>
              <p className="text-muted-foreground text-lg">{t('features_desc')}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, idx) => (
                <motion.div key={idx} whileHover={{ y: -5 }} className="p-8 bg-white rounded-3xl shadow-sm border hover:shadow-xl hover:shadow-primary/5 transition-all">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-24">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider mb-6">
                  {t('how_badge')}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">{t('how_title')}</h2>
                <div className="space-y-8">
                  {steps.map((s, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="text-3xl font-black text-primary/20">{s.step}</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{s.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="relative aspect-square max-w-md mx-auto">
                  <div className="absolute inset-0 bg-primary/10 rounded-full blur-[60px]" />
                  <Card className="relative z-10 border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
                    <CardContent className="p-0">
                      <div className="bg-primary p-6 text-white flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"><Sparkles className="w-5 h-5" /></div>
                          <div>
                            <div className="font-bold">{t('chat_name')}</div>
                            <div className="text-xs opacity-70">{t('chat_status')}</div>
                          </div>
                        </div>
                        <Button size="icon" variant="ghost" className="rounded-full text-white hover:bg-white/10"><X className="w-4 h-4" /></Button>
                      </div>
                      <div className="p-6 space-y-4 h-[300px] flex flex-col justify-end bg-slate-50">
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] border">
                          <p className="text-sm">{t('chat_ai')}</p>
                        </div>
                        <div className="bg-primary text-white p-4 rounded-2xl rounded-tr-none shadow-sm max-w-[80%] ml-auto">
                          <p className="text-sm">{t('chat_user')}</p>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <div className="h-8 px-3 rounded-full bg-white border text-xs flex items-center justify-center text-muted-foreground">Work Stress</div>
                          <div className="h-8 px-3 rounded-full bg-white border text-xs flex items-center justify-center text-muted-foreground">Anxiety</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-white/5 blur-[100px] rounded-full" />
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-16">{t('testimonial_title')}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Rahul S.", text: "Being able to talk in Hindi made a huge difference. I felt understood for the first time." },
                { name: "Priya M.", text: "The anonymity gave me the courage to finally seek help. ManoShanti is a blessing." },
                { name: "Ananya K.", text: "The AI companion is surprisingly empathetic. It's there whenever I need a quick check-in." }
              ].map((testimonial, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl text-left border border-white/10 hover:bg-white/20 transition-all">
                  <div className="flex gap-1 text-accent mb-4">
                    {[...Array(5)].map((_, i) => <Sparkles key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-lg mb-6 italic">"{testimonial.text}"</p>
                  <div className="font-bold">— {testimonial.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="bg-accent/10 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <Globe className="absolute top-[-50px] left-[-50px] w-[300px] h-[300px]" />
                <Globe className="absolute bottom-[-50px] right-[-50px] w-[300px] h-[300px]" />
              </div>
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary">{t('cta_title')}</h2>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">{t('cta_desc')}</p>
                <Button onClick={handleStart} size="lg" className="h-16 px-10 text-xl rounded-2xl shadow-xl shadow-primary/20">
                  {t('cta_btn')}
                </Button>
                <p className="mt-6 text-sm text-muted-foreground flex items-center justify-center gap-4">
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> {t('cta_free')}</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> {t('cta_nocard')}</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"><Sparkles className="text-white w-5 h-5" /></div>
                <span className="text-xl font-bold tracking-tight text-primary font-headline">ManoShanti</span>
              </div>
              <p className="text-muted-foreground max-w-sm leading-relaxed">{t('footer_desc')}</p>
            </div>
            <div>
              <h4 className="font-bold mb-6">{t('footer_links')}</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">{t('footer_home')}</a></li>
                <li><a href="#features" className="hover:text-primary">{t('nav_features')}</a></li>
                <li><a href="#how-it-works" className="hover:text-primary">{t('nav_howItWorks')}</a></li>
                <li><a href="/login" className="hover:text-primary">{t('nav_getStarted')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">{t('footer_legal')}</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">{t('footer_privacy')}</a></li>
                <li><a href="#" className="hover:text-primary">{t('footer_terms')}</a></li>
                <li><a href="#" className="hover:text-primary">{t('footer_cookies')}</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t text-center text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-4">
            <p>{t('footer_copy')}</p>
            <div className="flex items-center gap-6">
              <Heart className="w-4 h-4 text-red-500" />
              <span>{t('footer_made')}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Language Selector Modal */}
      <AnimatePresence>
        {showLangSelector && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLangSelector(false)}
              className="absolute inset-0 bg-primary/20 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 text-center border-b">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Globe className="text-primary w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold mb-2">{t('lang_modal_title')}</h2>
                <p className="text-muted-foreground">{t('lang_modal_desc')}</p>
              </div>
              <div className="p-8 grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      i18n.changeLanguage(lang.code); // ✅ Instant update + auto-persists
                      setShowLangSelector(false);
                    }}
                    className={`p-5 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 group ${i18n.language === lang.code
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-secondary hover:border-primary/30 hover:bg-secondary/50'
                      }`}
                  >
                    <span className="text-lg font-bold">{lang.label}</span>
                    <span className="text-sm opacity-60 font-medium">{lang.native}</span>
                  </button>
                ))}
              </div>
              <div className="p-8 pt-0">
                <Button onClick={() => setShowLangSelector(false)} className="w-full h-14 rounded-xl text-lg shadow-lg">
                  {t('lang_confirm')}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}