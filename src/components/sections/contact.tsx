'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setErrorMsg(data.error || data.message || 'Unknown error');
        setStatus('error');
      }
    } catch (err) {
      setErrorMsg(String(err));
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-4 text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Get In Touch</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            Have a project in mind or just want to say hello? I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="space-y-6">
            {[
                          { icon: Mail, label: 'Email', value: 'omjagtap2991@gmail.com', href: '#contact' },
              { icon: Phone, label: 'Phone', value: '+91 8669212719', href: 'tel:+918669212719' },
              { icon: MapPin, label: 'Location', value: 'India', href: undefined },
            ].map(({ icon: Icon, label, value, href }) => (
              <Card key={label} className="shadow-md">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="font-semibold hover:text-primary transition-colors">{value}</a>
                    ) : (
                      <p className="font-semibold">{value}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" suppressHydrationWarning>
            {(['name', 'email'] as const).map((field) => (
              <input
                key={field}
                name={field}
                type={field === 'email' ? 'email' : 'text'}
                autoComplete={field === 'email' ? 'email' : 'name'}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            ))}
            <textarea
              name="message"
              placeholder="Message"
              rows={5}
              autoComplete="off"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <Button type="submit" disabled={status === 'sending'} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <Send className="mr-2 h-4 w-4" />
              {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message Sent!' : 'Send Message'}
            </Button>
            {status === 'sent' && (
              <p className="text-sm text-green-600 text-center font-medium">
                Thank you for reaching out! Your message has been received and I&apos;ll get back to you as soon as possible.
              </p>
            )}
            {status === 'error' && <p className="text-sm text-destructive text-center">{errorMsg || 'Something went wrong. Please try again.'}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
