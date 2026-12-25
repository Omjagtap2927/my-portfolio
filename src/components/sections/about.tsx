import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Download } from 'lucide-react';

export function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about');

  return (
    <section id="about" className="w-full py-20 md:py-32 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2 relative h-[350px] md:h-[500px] w-full max-w-sm mx-auto md:max-w-none">
            {aboutImage && (
              <Image
                src="/Photos - Copy/3 (7).jpeg"
                alt="Portrait of Omkar Jagtap"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                quality={100}
                className="object-cover object-top rounded-lg shadow-lg"
              />
            )}
          </div>
          <div className="md:col-span-3 space-y-6">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">About Me</h2>
              <p className="text-primary font-semibold">From Concept to Code</p>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p>
                As a recent MCA post-graduate, I am eager to start a career in Software Development. I am seeking roles where I can leverage my skills in Freelancer, Full-Stack Development, Mobile App Development, Game Development and Web Technologies to contribute to innovative projects.
              </p>
              <p>
                I am committed to continuous learning and growth as an IT professional.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/Omkar_Mahesh_Jagtap_Resume_25_26.pdf"
                download="Omkar_Mahesh_Jagtap_Resume_25_26.pdf"
                className="inline-flex items-center font-semibold text-primary transition-colors hover:underline"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
