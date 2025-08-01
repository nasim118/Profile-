import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function ProfileHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        'flex items-center gap-6 text-left',
        className
      )}
    >
      <div className="flex-shrink-0">
        <Image
          src="https://i.postimg.cc/nV5V0tMS/IMG20250801091632-01.jpg"
          alt="Nasim Parvez"
          width={128}
          height={128}
          className="rounded-full border-4 border-card shadow-lg"
          data-ai-hint="man portrait"
        />
      </div>
      <div>
        <h1 className="text-4xl font-bold font-headline text-foreground md:text-5xl">
          NASIM PARVEZ
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Software Engineer, Tiger IT Bangladesh Ltd.
        </p>
      </div>
    </header>
  );
}
