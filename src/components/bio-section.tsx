import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import BiographyImprover from '@/components/biography-improver';
import { cn } from '@/lib/utils';

export default function BioSection({ className }: { className?: string }) {
  const initialBio =
    "Alegreya is a beautiful and versatile serif font, perfect for body text and headlines. It brings a classic, yet fresh feel to any design. Here, I'm experimenting with its capabilities on a personal portfolio page, enhanced with a touch of AI magic to refine and bloom my professional story.";
  return (
    <Card className={cn('shadow-lg', className)}>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">About Me</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-lg leading-relaxed">{initialBio}</p>
        <BiographyImprover initialBiography={initialBio} />
      </CardContent>
    </Card>
  );
}
