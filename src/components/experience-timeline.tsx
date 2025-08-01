import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

const experiences = [
  {
    role: 'Lead Creative Technologist',
    company: 'Innovate Inc.',
    period: '2020 - Present',
    description:
      'Leading a team to bridge the gap between creative design and cutting-edge technology. Spearheaded projects involving interactive web experiences and AI-driven content generation.',
  },
  {
    role: 'Senior Web Developer',
    company: 'Digital Dreams',
    period: '2017 - 2020',
    description:
      'Developed and maintained high-traffic e-commerce websites, focusing on performance, accessibility, and user experience. Mentored junior developers.',
  },
  {
    role: 'Freelance Designer & Developer',
    company: 'Self-employed',
    period: '2015 - 2017',
    description:
      'Worked with various clients on branding, web design, and development projects, building a strong foundation in client communication and project management.',
  },
];

export default function ExperienceTimeline({
  className,
}: {
  className?: string;
}) {
  return (
    <Card className={cn('shadow-lg', className)}>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Experience</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-8 border-l-2 border-primary/30 pl-6">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-primary" />
              <p className="text-sm text-muted-foreground">{exp.period}</p>
              <h4 className="font-headline text-xl font-semibold">
                {exp.role}
              </h4>
              <p className="text-md font-medium text-primary">{exp.company}</p>
              <p className="mt-2 text-base">{exp.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
