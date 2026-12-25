'use client';

import { Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';

type Experience = {
  role: string;
  company: string;
  period: string;
  description: string[];
};

const experiences: Experience[] = [
  {
    role: 'Analyst – AI/LLM Practice',
    company: 'Innodata India Pvt. Ltd.',
    period: 'Dec 2025 - Present',
    description: [
      'Contributed to the AI/LLM Practice department, focusing on high-level AI and Large Language Model tasks.',
      'Maintained high standards of performance and diligence in executing assigned technical responsibilities.',
    ],
  },
  {
    role: 'Coding Expertise in Programming',
    company: 'Outlier',
    period: 'Sept 2024 - Present',
    description: [
      'Working as a freelance coding expert specializing in multiple languages including C, C++, C#, Java, Python, and JavaScript.',
      'My role involves creating, reviewing, and optimizing code snippets and problem-solving prompts to improve AI learning models.',
    ],
  },
  {
    role: 'Game Developer cum Tester',
    company: 'GameCloud Technologies Pvt Ltd',
    period: 'June 2024 - Sept 2024',
    description: [
      'Developed and tested games using Unity and C#, focusing on game mechanics, debugging, and performance optimization.',
      'Conducted comprehensive testing to identify bugs and enhance user experience, ensuring smooth gameplay and stability across platforms.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'Hackveda Limited',
    period: 'Feb 2024 - May 2024',
    description: [
        'Designed and developed web-based applications using HTML, CSS, JavaScript, and MySQL.',
        'Collaborated on front-end and back-end development, ensuring responsive designs and optimal database performance.'
    ],
  },
  {
    role: 'Java Development Intern',
    company: 'Techno Hacks EdTech',
    period: 'Nov 2023 - Dec 2023',
    description: [
        'Developed Java-based applications using OOP concepts and best practices, focusing on modularity, code reusability, and performance optimization.'
    ],
  },
];

export function Experience() {
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));
  return (
    <section id="experience" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-4 text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Work Experience</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            My professional journey and key contributions.
          </p>
        </div>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-sm md:max-w-3xl lg:max-w-4xl mx-auto"
        >
          <CarouselContent>
            {experiences.map((exp, index) => (
               <CarouselItem key={index} className="md:basis-1/2">
                  <div className="p-1 h-full">
                    <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col h-full">
                      <CardHeader>
                        <div className="flex items-start gap-4">
                           <div className="bg-primary/10 p-3 rounded-full mt-1">
                              <Briefcase className="h-6 w-6 text-primary" />
                           </div>
                           <div className="flex-1">
                              <CardTitle className="text-xl">{exp.role}</CardTitle>
                              <CardDescription className="text-base text-primary font-semibold">{exp.company}</CardDescription>
                              <p className="text-sm text-muted-foreground mt-1">{exp.period}</p>
                           </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pl-16 pb-6 flex-grow">
                        <ul className="list-disc space-y-2 text-muted-foreground">
                          {exp.description.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
               </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
