import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function ProfileHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        'flex flex-col items-center gap-6 text-center md:flex-row md:text-left',
        className
      )}
    >
      <Image
        src="https://placehold.co/128x128.png"
        alt="Nasim Parvez"
        width={128}
        height={128}
        className="rounded-full border-4 border-card shadow-lg"
        data-ai-hint="profile picture"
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
