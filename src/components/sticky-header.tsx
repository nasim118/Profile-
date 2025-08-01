import Image from 'next/image';
import SocialLinks from '@/components/social-links';
import { cn } from '@/lib/utils';

export default function StickyHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-2 bg-background/80 backdrop-blur-sm shadow-md transition-transform duration-300',
        className
      )}
    >
      <div className="flex items-center gap-3">
        <Image
          src="https://i.postimg.cc/nV5V0tMS/IMG20250801091632-01.jpg"
          alt="Nasim Parvez"
          width={40}
          height={40}
          className="rounded-full border-2 border-card"
          data-ai-hint="man portrait"
        />
        <span className="font-bold text-lg hidden sm:inline">Nasim Parvez</span>
      </div>
      <SocialLinks />
    </header>
  );
}
