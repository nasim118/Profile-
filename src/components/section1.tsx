import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function Section1({ className }: { className?: string }) {
  return (
    <Card className={cn('shadow-lg h-full', className)}>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Section 1</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is the first new section.</p>
      </CardContent>
    </Card>
  );
}
