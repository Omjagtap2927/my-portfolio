'use client';

import type { Project } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';

const projectsData: Project[] = [
  {
    title: 'Hospital Management System',
    description: 'A PHP and MySQL web application with patient, doctor, and admin modules for managing hospital appointments and records.',
    image: 'project-1',
    imageUrl: '/projects/hospital-management.jpg',
    github_url: 'https://github.com/Omjagtap2927/Hospital-Management-System',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
  },
  {
    title: 'Budget Buddy',
    description: 'A responsive personal finance app for tracking income and expenses, managing budgets and savings goals, and reviewing analytics.',
    image: 'project-3',
    imageUrl: '/projects/budget-buddy.jpg',
    live_url: 'https://budget-buddy-ruddy-eight.vercel.app/login',
    github_url: 'https://github.com/Omjagtap2927/Budget-Buddy',
    tags: ['React', 'Supabase', 'Tailwind CSS', 'Recharts'],
  },
  {
    title: 'Tiles Studio',
    description: 'A web-based project for online shopping of tiles and home décor products, developed using PHP, HTML, CSS, JavaScript, and a MySQL backend.',
    image: 'project-3',
    imageUrl: '/projects/tiles-studio.jpg',
    github_url: 'https://github.com/Omjagtap2927/THE-TILES-STUDIO',
    tags: ['PHP', 'HTML/CSS', 'JavaScript', 'MySQL'],
  },
  {
    title: 'Research AI Agent',
    description: 'A Streamlit research assistant that searches multiple sources, cross-checks claims, and creates cited research briefs or video scripts.',
    image: 'project-2',
    imageUrl: '/projects/research-ai-agent.jpg',
    live_url: 'https://research-ai-by-omj.streamlit.app/',
    github_url: 'https://github.com/Omjagtap2927/Research-AI-Agent',
    tags: ['Python', 'Streamlit', 'AI', 'LangChain'],
  },
  {
    title: 'Online Examination System',
    description: 'A web-based platform developed using Python and the Django framework, with SQLite as the backend, allowing colleges to conduct online exams.',
    image: 'project-2',
    imageUrl: '/projects/online-examination.jpg',
    tags: ['Python', 'Django', 'SQLite'],
  },
  {
    title: 'Game Development',
    description: 'Developed 15+ games using Unity Engine, focusing on gameplay mechanics, user interface design, and performance optimization for GameCloud Technology Pvt. Ltd.',
    image: 'project-2',
    imageUrl: '/projects/game-development.jpg',
    tags: ['Unity', 'Game Development'],
  },
];

export function Projects() {
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));
  return (
    <section id="projects" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-4 text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">My Projects</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Here are some of the projects I'm proud to have worked on. Each one represents a unique challenge and a learning opportunity.
          </p>
        </div>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-sm md:max-w-3xl lg:max-w-6xl mx-auto"
        >
          <CarouselContent>
            {projectsData.map((project, index) => {
              const projectImage = PlaceHolderImages.find((p) => p.id === project.image);
              const imageUrl = project.imageUrl ?? projectImage?.imageUrl;
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col h-full">
                      <div className="relative h-60 w-full">
                        {imageUrl && (
                          <Image
                            src={imageUrl}
                            alt={project.title}
                            fill
                            className="object-cover"
                            data-ai-hint={projectImage?.imageHint}
                          />
                        )}
                      </div>
                      <CardContent className="p-6 flex-grow flex flex-col">
                        <h3 className="font-headline text-xl font-bold mb-2">{project.title}</h3>
                        <p className="text-muted-foreground mb-4 text-sm flex-grow">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>

                          ))}
                        </div>
                        <div className="flex flex-wrap gap-3 mt-auto">
                          {project.github_url && (
                            <Button asChild variant="outline">
                              <Link href={project.github_url} target="_blank" rel="noopener noreferrer">
                                <Github className="mr-2 h-4 w-4" /> GitHub
                              </Link>
                            </Button>
                          )}
                          {project.live_url && (
                            <Button asChild variant="outline">
                              <Link href={project.live_url} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                              </Link>
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
