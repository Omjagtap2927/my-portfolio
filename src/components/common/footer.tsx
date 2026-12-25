'use client';

import { Github, Twitter, Linkedin, Mail, Phone, Download, Facebook } from 'lucide-react';
import Link from 'next/link';
import { FaInstagram } from 'react-icons/fa';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];


export function Footer() {
  return (
    <footer className="bg-muted border-t-4 border-double border-border">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Left Column: Navigation Links */}
          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                 <li key={link.href}>
                   <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                      {link.label}
                   </Link>
                 </li>
              ))}
            </ul>
          </div>

          {/* Middle Column: Contact Info */}
          <div className="space-y-4">
             <h3 className="font-headline text-lg font-semibold">Get In Touch</h3>
             <div className="space-y-3">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <a href="#contact" className="text-sm text-muted-foreground hover:text-primary">
                    omjagtap2991@gmail.com
                  </a>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <a href="tel:+918669212719" className="text-sm text-muted-foreground hover:text-primary">+91 8669212719</a>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <Download className="h-5 w-5 text-primary" />
                   <Link
                    href="/Omkar_Mahesh_Jagtap_Resume_25_26.pdf"
                    download="Omkar_Mahesh_Jagtap_Resume_25_26.pdf"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    Download Resume
                  </Link>
                </div>
             </div>
          </div>

          {/* Right Column: Social Links */}
          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">Connect</h3>
            <p className="text-sm text-muted-foreground">Follow me on social media.</p>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <Link href="https://github.com/Omjagtap2927" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
              <Link href="https://www.linkedin.com/in/omkarjagtap2991/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
              <Link href="https://x.com/omkar_jagt90922" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
              <Link href="https://www.facebook.com/share/1CbxhiZ9Zv/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
              <Link href="https://www.instagram.com/ultragoku_2991?igsh=ZGRvdjFqb2QzM2lm" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
           © {new Date().getFullYear()} Omkar Jagtap. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
