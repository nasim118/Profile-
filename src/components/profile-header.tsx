import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function ProfileHeader({ className }: { className?: string }) {
  return (
    <header className={cn('w-full min-h-screen flex flex-col justify-center fade-in-section opacity-0', className)}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
        <div className="flex justify-center md:justify-start">
          <Image
            src="https://i.postimg.cc/nV5V0tMS/IMG20250801091632-01.jpg"
            alt="Nasim Parvez"
            width={128}
            height={128}
            className="rounded-full border-4 border-card shadow-lg"
            data-ai-hint="man portrait"
          />
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold font-headline text-foreground md:text-5xl">
            NASIM PARVEZ
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Software Engineer, The Pro IT Haven, Bangladesh
          </p>
          <a href="#contact">
            <Button className="mt-4">Contact Me</Button>
          </a>
        </div>
      </div>
    </header>
  );
}
