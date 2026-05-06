
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Smile, Frown, Meh, MessageCircle, Calendar, Users, 
  ArrowRight, Heart, Brain, Zap, Sparkles 
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

export default function Dashboard() {
  const [user, setUser] = useState({ username: 'Friend', tier: 'Basic', id: '' });
  const [streak, setStreak] = useState(0);
  const [moodSubmitted, setMoodSubmitted] = useState(false);
  const [upcomingSession, setUpcomingSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    async function loadData() {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (authUser) {
        // Fetch profile
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single();
        
        if (profile) {
          setUser({ 
            username: profile.username || 'Friend', 
            tier: profile.tier || 'Basic',
            id: profile.id
          });
          setStreak(profile.streak || 0);
        }

        // Fetch upcoming session
        const { data: bookings } = await supabase
          .from('bookings')
          .select('*, therapists(*)')
          .eq('user_id', authUser.id)
          .eq('status', 'scheduled')
          .gte('scheduled_at', new Date().toISOString())
          .order('scheduled_at', { ascending: true })
          .limit(1);
        
        if (bookings && bookings.length > 0) {
          setUpcomingSession(bookings[0]);
        }

        // Check if mood already submitted today
        const { data: moodToday } = await supabase
          .from('mood_logs')
          .select('id')
          .eq('user_id', authUser.id)
          .gte('logged_at', new Date().toISOString().split('T')[0])
          .limit(1);
        
        if (moodToday && moodToday.length > 0) {
          setMoodSubmitted(true);
        }
      }
      setLoading(false);
    }
    loadData();
  }, []);

  const handleMoodSubmit = async (score: number, label: string) => {
    const { data: { user: authUser } } = await supabase.auth.getUser();
    if (authUser) {
      const { error } = await supabase
        .from('mood_logs')
        .insert({
          user_id: authUser.id,
          mood_score: score,
          mood_label: label
        });
      
      if (!error) {
        setMoodSubmitted(true);
        // Update streak logic could go here or via database trigger
      }
    }
  };

  const MoodIcon = ({ score, icon: Icon, label }: any) => (
    <button 
      onClick={() => handleMoodSubmit(score, label)}
      disabled={moodSubmitted}
      className="flex flex-col items-center gap-2 group transition-all"
    >
      <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${moodSubmitted ? 'bg-muted' : 'bg-primary/5 group-hover:bg-primary group-hover:text-primary-foreground'}`}>
        <Icon className="w-7 h-7" />
      </div>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </button>
  );

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="bg-primary text-primary-foreground p-8 rounded-b-[3rem] space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkles className="w-32 h-32" />
        </div>
        
        <div className="flex justify-between items-start relative z-10">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold font-headline">Namaste, {user.username}</h1>
            <p className="text-primary-foreground/80">How are you feeling right now?</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
            <Zap className="w-4 h-4 text-accent" />
            <span className="font-bold">{streak} Day Streak</span>
          </div>
        </div>

        <Card className="border-none shadow-xl relative z-10">
          <CardContent className="p-6">
            {!moodSubmitted ? (
              <div className="flex justify-between items-center py-2">
                <MoodIcon score={1} icon={Frown} label="Stressed" />
                <MoodIcon score={2} icon={Meh} label="Anxious" />
                <MoodIcon score={3} icon={Meh} label="Okay" />
                <MoodIcon score={4} icon={Smile} label="Good" />
                <MoodIcon score={5} icon={Smile} label="Happy" />
              </div>
            ) : (
              <div className="text-center py-4 space-y-2 animate-in zoom-in duration-300">
                <div className="bg-green-100 text-green-700 w-10 h-10 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-6 h-6 fill-current" />
                </div>
                <p className="font-medium">Thanks for checking in!</p>
                <p className="text-xs text-muted-foreground">Consistent check-ins help us personalize your care.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </header>

      <main className="p-6 space-y-8 -mt-4 relative z-20">
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold font-headline">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/ai-chat" className="block">
              <Card className="hover:shadow-md transition-all border-none bg-accent/10">
                <CardContent className="p-5 space-y-3">
                  <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                    <Brain className="text-white w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-sm">AI Companion</p>
                    <p className="text-[10px] text-muted-foreground">Instant CBT Support</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/therapists" className="block">
              <Card className="hover:shadow-md transition-all border-none bg-primary/5">
                <CardContent className="p-5 space-y-3">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                    <Users className="text-white w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-sm">Talk to Human</p>
                    <p className="text-[10px] text-muted-foreground">Certified Experts</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold font-headline">Upcoming Session</h2>
            <Link href="/bookings" className="text-primary text-xs font-bold flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {upcomingSession ? (
            <Card className="border-none shadow-sm">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-14 h-14 bg-secondary rounded-2xl flex flex-col items-center justify-center text-primary">
                  <span className="text-xs font-bold uppercase">
                    {new Date(upcomingSession.scheduled_at).toLocaleString('default', { month: 'short' })}
                  </span>
                  <span className="text-xl font-bold">
                    {new Date(upcomingSession.scheduled_at).getDate()}
                  </span>
                </div>
                <div className="flex-1 space-y-1">
                  <p className="font-bold">{upcomingSession.therapists.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {upcomingSession.therapists.specializations[0]} • {new Date(upcomingSession.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <Button size="icon" variant="secondary" className="rounded-xl">
                  <Calendar className="w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-none shadow-sm p-6 text-center text-muted-foreground text-sm">
              No upcoming sessions.
            </Card>
          )}
        </section>

        <section className="bg-primary/5 p-6 rounded-3xl space-y-4 border border-primary/10">
          <div className="space-y-1">
            <h3 className="font-bold">Ready for a deeper dive?</h3>
            <p className="text-xs text-muted-foreground">Get unlimited human therapy sessions with ManoShanti Premium.</p>
          </div>
          <Link href="/subscriptions">
            <Button className="w-full rounded-xl">Explore Plans</Button>
          </Link>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-around items-center z-50 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <Link href="/dashboard" className="flex flex-col items-center gap-1 text-primary">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Zap className="w-6 h-6" />
          </div>
        </Link>
        <Link href="/ai-chat" className="flex flex-col items-center gap-1 text-muted-foreground">
          <MessageCircle className="w-6 h-6" />
        </Link>
        <Link href="/therapists" className="flex flex-col items-center gap-1 text-muted-foreground">
          <Users className="w-6 h-6" />
        </Link>
        <Link href="/settings" className="flex flex-col items-center gap-1 text-muted-foreground">
          <div className="w-6 h-6 rounded-full bg-muted" />
        </Link>
      </nav>
    </div>
  );
}
