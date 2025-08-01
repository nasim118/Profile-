'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const WhatsAppIcon = () => (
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
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export default function SocialLinks({
  className,
  style,
  showCopyright = false,
}: {
  className?: string;
  style?: React.CSSProperties;
  showCopyright?: boolean;
}) {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className={cn('flex flex-col items-center', className)} style={style}>
      <div className="flex items-center justify-center gap-4">
        <a
          href="https://wa.me/01972881764"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="ghost" size="icon">
            <WhatsAppIcon />
            <span className="sr-only">WhatsApp</span>
          </Button>
        </a>
        <a
          href="mailto:nasimparvez80@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="ghost" size="icon">
            <Mail />
            <span className="sr-only">Email</span>
          </Button>
        </a>
      </div>
      {showCopyright && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          © {year || new Date().getFullYear()} Nasim Parvez. All rights reserved.
        </p>
      )}
    </footer>
  );
}