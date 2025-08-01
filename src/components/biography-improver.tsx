'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Wand2, Copy } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { handleImproveBiography } from '@/app/actions';

const formSchema = z.object({
  biography: z
    .string()
    .min(10, 'Biography must be at least 10 characters.')
    .max(1000, 'Biography must be under 1000 characters.'),
  criteria: z
    .string()
    .min(3, 'Criteria must be at least 3 characters.')
    .max(100, 'Criteria must be under 100 characters.'),
});

export default function BiographyImprover({
  initialBiography,
}: {
  initialBiography: string;
}) {
  const [improvedBio, setImprovedBio] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      biography: initialBiography || '',
      criteria: 'Make it more professional and concise.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setImprovedBio('');
    const result = await handleImproveBiography(values);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: result.error,
      });
    } else if (result.data) {
      setImprovedBio(result.data.improvedBiography);
    }
    setIsLoading(false);
  }

  function handleCopy() {
    navigator.clipboard.writeText(improvedBio);
    toast({
      title: 'Copied to clipboard!',
      description: 'You can now paste the improved biography.',
    });
  }

  return (
    <div className="space-y-4 rounded-lg border border-border p-4 bg-card">
      <h3 className="flex items-center gap-2 text-lg font-semibold">
        <Wand2 className="text-primary" />
        AI Biography Assistant
      </h3>
      <p className="text-sm text-muted-foreground">
        Use AI to refine your bio. Provide your text and tell the AI how you
        want to improve it.
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="biography"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Biography</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about yourself..."
                    {...field}
                    rows={5}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="criteria"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Improvement Criteria</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Make it funnier, shorten to one paragraph"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Improving...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Improve with AI
              </>
            )}
          </Button>
        </form>
      </Form>
      {improvedBio && (
        <div className="space-y-2 pt-4">
          <Separator />
          <h4 className="font-semibold">Suggested Improvement:</h4>
          <div className="relative">
            <Textarea
              readOnly
              value={improvedBio}
              rows={5}
              className="bg-accent/50 pr-12"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2"
              onClick={handleCopy}
              aria-label="Copy improved biography"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
