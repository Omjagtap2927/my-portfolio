'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';
import { Trophy } from 'lucide-react';

type Certification = {
  title: string;
  issuer: string;
  date: string;
  credential_url?: string;
};

const certifications: Certification[] = [
  {
    title: 'Java Full Stack Development',
    issuer: 'EDUBRIDGE',
    date: 'Sept 2023 - Jan 2024',
  },
  {
    title: 'Microsoft Power BI Data Analyst',
    issuer: 'ATOS PRAYAS FOUNDATION',
    date: 'Mar 2023 - Apr 2023',
  },
  {
    title: 'TCS-iON Career Edge - Young Professional',
    issuer: 'Tata Consultancy Services',
    date: 'June 2023 - July 2023',
  },
  {
    title: 'Programming with C++',
    issuer: 'Disha Computers',
    date: 'Jan 2021 - May 2021',
  },
  {
    title: 'Excel Skills Virtual Experience Program',
    issuer: 'JP Morgan Chase & Co.',
    date: 'Aug 2023',
  },
  {
    title: 'PEP8 Guidelines: Python Clean Coding',
    issuer: 'Udemy',
    date: 'Apr 2023',
  },
  {
    title: 'CSS & JavaScript',
    issuer: 'Udemy',
    date: 'May 2023 - Apr 2023',
  },
  {
    title: 'Artificial Intelligence Job Simulation',
    issuer: 'JP Morgan Chase & Co., Cognizant',
    date: 'Oct 2023',
  },
  {
    title: 'Professional Development',
    issuer: 'Anudip Foundation',
    date: 'May 2023',
  },
  {
    title: 'Software Conceptual Design',
    issuer: 'NPTEL',
    date: 'Feb 2022 - Mar 2023',
  },
  {
    title: 'WordPress Website Development & SEO',
    issuer: 'The Digital Adda',
    date: 'N/A',
  },
  {
    title: '4-day Workshop on Python & Data Analytics',
    issuer: 'Dr. D Y Patil Institute of Management Studies',
    date: 'Apr 2023',
  },
];


export function Certifications() {
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));
  return (
    <section id="certifications" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-4 text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Certifications</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            A collection of my professional certifications and credentials.
          </p>
        </div>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-sm md:max-w-3xl lg:max-w-5xl mx-auto"
        >
          <CarouselContent>
            {certifications.map((cert, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                        <Card className="flex flex-col h-full overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                        <CardHeader className="flex flex-row items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-full mt-1">
                            <Trophy className="h-6 w-6 text-primary" />
                            </div>
                            <div className='flex-1'>
                            <CardTitle className="text-lg">{cert.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="flex flex-col flex-grow p-6 pt-0">
                            <div className="flex-grow space-y-2">
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-semibold">Issuer:</span> {cert.issuer}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-semibold">Date:</span> {cert.date}
                                </p>
                            </div>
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
