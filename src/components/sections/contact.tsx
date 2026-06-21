'use client';

import { useActionState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { submitContactForm } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Send, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const initialState = {
  message: '',
  success: false,
  errors: undefined,
};

const ContactSection = () => {
  const { toast } = useToast();
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      form.reset();
    } else if (state?.message && !state.success && state.errors) {
       toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, form]);

  return (
    <section id="contact" className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-3">Get In Touch</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-violet-400 rounded-full mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Contact Information</h3>
            <p className="text-muted-foreground leading-relaxed">
              Have a project in mind or want to discuss data engineering opportunities? Feel free to reach out through the form or contact me directly.
            </p>
            <div className="space-y-3">
              {[
                { icon: Mail, label: 'cescor.0503@gmail.com', href: 'mailto:cescor.0503@gmail.com' },
                { icon: Phone, label: '+52 55 45 79 31 20', href: 'tel:+525545793120' },
                { icon: MapPin, label: 'Edo. Méx | CDMX | Mérida', href: null },
                { icon: Github, label: 'github.com/Cesar0ngas', href: 'https://github.com/Cesar0ngas' },
                { icon: Linkedin, label: 'LinkedIn Profile', href: 'https://linkedin.com/in/cesarcorreacastro' },
              ].map(({ icon: Icon, label, href }) => (
                <div key={label} className="flex items-center gap-4 group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-card/60 group-hover:border-primary/40 group-hover:bg-primary/10 transition-all duration-200">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-foreground/70 hover:text-primary transition-colors text-sm"
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="text-foreground/70 text-sm">{label}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <Card className="transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.12)]">
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
              <CardDescription>I&apos;ll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form action={formAction} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your.email@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Your message..." rows={5} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isPending} className="w-full bg-accent hover:bg-accent/90">
                    {isPending ? 'Sending...' : 'Send Message'}
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;