'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Persona } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const personaSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  tagline: z.string().min(5, 'Tagline must be at least 5 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  longDescription: z.string().min(20, 'Long description must be at least 20 characters.'),
  personality: z.string().min(10, 'Personality must be at least 10 characters.'),
  conversationStarters: z.string().min(10, 'Add at least one conversation starter.'),
  gender: z.string({ required_error: 'Please select a gender.' }),
  caste: z.string({ required_error: 'Please select a caste.' }),
});

export default function CreatePersonaPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [customPersonas, setCustomPersonas] = useLocalStorage<Persona[]>('custom-personas', []);

  const form = useForm<z.infer<typeof personaSchema>>({
    resolver: zodResolver(personaSchema),
    defaultValues: {
      name: '',
      tagline: '',
      description: '',
      longDescription: '',
      personality: '',
      conversationStarters: '',
      gender: undefined,
      caste: undefined,
    },
  });

  function onSubmit(values: z.infer<typeof personaSchema>) {
    const newPersona: Persona = {
      ...values,
      id: `custom-${Date.now()}`,
      conversationStarters: values.conversationStarters.split('\n').filter(s => s.trim() !== ''),
    };
    setCustomPersonas([...customPersonas, newPersona]);
    toast({
      title: "Persona Created!",
      description: `${values.name} is ready to chat.`,
    });
    router.push('/personas');
  }

  return (
    <div className="container mx-auto max-w-2xl p-4 sm:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold font-headline text-foreground">
            Create Your Companion
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Anjali" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tagline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tagline</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Your witty study partner" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="caste"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Caste</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a caste" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Brahmin">Brahmin</SelectItem>
                        <SelectItem value="Chhetri">Chhetri</SelectItem>
                        <SelectItem value="Newar">Newar</SelectItem>
                        <SelectItem value="Gurung">Gurung</SelectItem>
                        <SelectItem value="Magar">Magar</SelectItem>
                        <SelectItem value="Thakuri">Thakuri</SelectItem>
                        <SelectItem value="Rai">Rai</SelectItem>
                        <SelectItem value="Limbu">Limbu</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="personality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Personality</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe their personality traits, e.g., funny, sarcastic, kind..." {...field} />
                    </FormControl>
                    <FormDescription>
                      This helps the AI understand how to behave.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Short Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="A short summary of the persona." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="longDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Long Description</FormLabel>
                    <FormControl>
                      <Textarea rows={5} placeholder="A more detailed backstory for the persona." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="conversationStarters"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Conversation Starters</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Hello there!&#10;What's on your mind?" {...field} />
                    </FormControl>
                     <FormDescription>
                      Enter one conversation starter per line.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">Create Persona</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
