import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, Bot, PencilRuler, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

const skills = [
  { name: 'Web Development', icon: Code },
  { name: 'AI Integration', icon: Bot },
  { name: 'UX/UI Design', icon: PencilRuler },
  { name: 'Creative Strategy', icon: Lightbulb },
];

export default function SkillsShowcase({ className }: { className?: string }) {
  return (
    <Card className={cn('shadow-lg', className)}>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Skills</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <Badge
              key={skill.name}
              className="flex items-center gap-2 rounded-md bg-accent/50 px-3 py-1.5 text-base font-medium text-accent-foreground hover:bg-accent/80"
            >
              <skill.icon className="h-5 w-5" />
              <span>{skill.name}</span>
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
