'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

const roles = [
  { title: 'Data Analyst', color: 'text-blue-500' },
  { title: 'Software Developer', color: 'text-primary' },
  { title: 'Software Engineer', color: 'text-green-500' },
  { title: 'UI/UX Developer', color: 'text-pink-500' },
  { title: 'Mobile App Developer', color: 'text-orange-500' },
  { title: 'Full-Stack Developer', color: 'text-purple-500' },
];

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % roles.length);
        setAnimating(false);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative w-full min-h-[calc(100vh-4rem)] flex items-center py-16 md:py-0">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
            Omkar Jagtap
            <br />
            <span className="inline-flex items-center gap-3">
              <button
                onClick={() => { setAnimating(true); setTimeout(() => { setCurrentIndex((prev) => (prev - 1 + roles.length) % roles.length); setAnimating(false); }, 400); }}
                className="text-muted-foreground hover:text-foreground transition-colors text-3xl md:text-4xl font-light"
              >&lt;</button>
              <span
                className={`${roles[currentIndex].color} inline-block`}
                style={{
                  opacity: animating ? 0 : 1,
                  transform: animating ? 'translateY(-10px)' : 'translateY(0)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                {roles[currentIndex].title}
              </span>
              <button
                onClick={() => { setAnimating(true); setTimeout(() => { setCurrentIndex((prev) => (prev + 1) % roles.length); setAnimating(false); }, 400); }}
                className="text-muted-foreground hover:text-foreground transition-colors text-3xl md:text-4xl font-light"
              >&gt;</button>
            </span>
          </h1>
          <p className="max-w-xl mx-auto md:mx-0 text-lg text-muted-foreground">
            I build elegant, high-performance applications across web, mobile, and AI — turning ideas into impactful digital experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="#projects">
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-80 md:h-[500px] w-full max-w-sm mx-auto md:max-w-none">
          {heroImage && (
            <Image
              src="/Photos - Copy/3 (4).jpeg"
              alt="Portrait of Omkar Jagtap"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain object-top rounded-lg shadow-2xl"
              data-ai-hint={heroImage.imageHint}
              priority
              quality={100}
            />
          )}
        </div>
      </div>
    </section>
  );
}
