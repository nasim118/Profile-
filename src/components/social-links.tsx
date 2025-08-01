'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin } from 'lucide-react';
import { cn } from '@/lib/utils';

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export default function SocialLinks({ className }: { className?: string }) {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className={cn('w-full border-t border-border py-6', className)}>
      <div className="flex items-center justify-center gap-4">
        <a href="#" target="_blank" rel="noopener noreferrer">
          <Button variant="ghost" size="icon">
            <Github />
            <span className="sr-only">GitHub</span>
          </Button>
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <Button variant="ghost" size="icon">
            <Linkedin />
            <span className="sr-only">LinkedIn</span>
          </Button>
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <Button variant="ghost" size="icon">
            <XIcon />
            <span className="sr-only">X / Twitter</span>
          </Button>
        </a>
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        © {year || new Date().getFullYear()} Nasim Parvez. All rights reserved.
      </p>
    </footer>
  );
}
