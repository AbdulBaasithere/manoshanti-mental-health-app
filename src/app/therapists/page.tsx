
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Star, MessageSquare, Video, Filter, ArrowLeft } from 'lucide-react';

const therapists = [
  {
    id: '1',
    name: 'Dr. Anjali Sharma',
    specializations: ['CBT', 'Anxiety', 'Relationship'],
    languages: ['Hindi', 'English'],
    rate: 1200,
    rating: 4.9,
    reviews: 124,
    image: 'https://picsum.photos/seed/doc1/200/200',
    bio: 'Dedicated clinical psychologist with 8+ years of experience helping individuals navigate emotional challenges.'
  },
  {
    id: '2',
    name: 'Rahul Deshmukh',
    specializations: ['Depression', 'Work Stress', 'Sleep'],
    languages: ['Marathi', 'Hindi', 'English'],
    rate: 999,
    rating: 4.7,
    reviews: 86,
    image: 'https://picsum.photos/seed/doc2/200/200',
    bio: 'Specialist in work-life balance and anxiety management with a focus on young professionals.'
  },
  {
    id: '3',
    name: 'Priya Mani',
    specializations: ['Trauma', 'Grief', 'Family'],
    languages: ['Tamil', 'English'],
    rate: 1500,
    rating: 4.8,
    reviews: 210,
    image: 'https://picsum.photos/seed/doc3/200/200',
    bio: 'Experienced therapist specializing in family dynamics and trauma recovery using holistic approaches.'
  }
];

export default function TherapistListing() {
  const [search, setSearch] = useState('');
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="bg-primary p-6 space-y-6 rounded-b-[2rem] shadow-lg sticky top-0 z-50">
        <div className="flex items-center gap-4 text-primary-foreground">
          <button onClick={() => router.back()} className="p-1 hover:bg-white/10 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold font-headline">Find a Therapist</h1>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name or concern..." 
              className="pl-10 h-12 rounded-xl border-none shadow-inner"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="secondary" className="h-12 w-12 p-0 rounded-xl">
            <Filter className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {therapists.map((doc) => (
          <Card key={doc.id} className="border-none shadow-md overflow-hidden rounded-2xl group transition-all hover:shadow-xl">
            <CardContent className="p-0">
              <div className="flex p-4 gap-4">
                <div className="relative w-24 h-24 shrink-0">
                  <Image 
                    src={doc.image} 
                    alt={doc.name} 
                    fill 
                    className="object-cover rounded-2xl"
                    data-ai-hint="doctor portrait"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-white px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 border">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-[10px] font-bold">{doc.rating}</span>
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start">
                    <h2 className="font-bold text-lg">{doc.name}</h2>
                    <span className="text-primary font-bold text-sm">₹{doc.rate}/hr</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {doc.specializations.map(s => (
                      <Badge key={s} variant="secondary" className="text-[9px] px-1.5 py-0">
                        {s}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground line-clamp-2 leading-relaxed">
                    {doc.bio}
                  </p>
                </div>
              </div>
              <div className="bg-secondary/30 p-3 flex gap-2 border-t">
                <Button className="flex-1 h-10 rounded-xl text-xs gap-2" variant="outline" onClick={() => router.push(`/chat/${doc.id}`)}>
                  <MessageSquare className="w-4 h-4" /> Message
                </Button>
                <Button className="flex-1 h-10 rounded-xl text-xs gap-2" onClick={() => router.push(`/book/${doc.id}`)}>
                  <Video className="w-4 h-4" /> Book Session
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  );
}
