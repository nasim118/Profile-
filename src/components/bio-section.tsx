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
    "I'm Nasim Parvez, a software engineer with a passion for creating beautiful and functional web experiences. This portfolio is a space for me to experiment with new technologies and showcase my work, including a touch of AI magic to refine and bloom my professional story.";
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
