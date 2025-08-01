import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function Section2({ className }: { className?: string }) {
  return (
    <Card className={cn('shadow-lg h-full', className)}>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Section 2</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is the second new section.</p>
      </CardContent>
    </Card>
  );
}
