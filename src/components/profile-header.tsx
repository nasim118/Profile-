import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function ProfileHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        'flex flex-col items-start gap-6 text-left md:flex-row md:items-center',
        className
      )}
    >
      <Image
        src="https://i.postimg.cc/nV5V0tMS/IMG20250801091632-01.jpg"
        alt="Nasim Parvez"
        width={128}
        height={128}
        className="rounded-full border-4 border-card shadow-lg"
        data-ai-hint="man portrait"
      />
      <div>
        <h1 className="text-4xl font-bold font-headline text-foreground md:text-5xl">
          Nasim Parvez
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Creative Technologist & AI Enthusiast
        </p>
      </div>
    </header>
  );
}
