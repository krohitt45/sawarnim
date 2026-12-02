import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Building2, ArrowRight, Loader2 } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { WEBSITE_CONFIG } from '../data/website';
import { api } from '../services/apiClient';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Student / Parent Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share a brief message (at least 10 characters).');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const res = await api.createContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: inquiryType,
        message: message.trim(),
        consent: true,
      });

      if (res.success) {
        setSuccessMsg(res.message || 'Thank you! Your message has been sent successfully.');
        setSent(true);
      } else {
        const errorDetail = res.errors ? res.errors.map((e) => e.message).join(' ') : '';
        setError(errorDetail || res.message || 'Failed to submit message. Please try again.');
      }
    } catch {
      setError('A network error occurred. Please verify your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout
      title="Contact Us"
      description="Contact the Swarnim Inotecs admissions, mentorship, and school partnerships team."
    >
      <section className="border-b border-[#E5E7EB] bg-[#F3F7FF] py-12 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Contact' }]} />
          <div className="max-w-2xl space-y-4">
            <p className="type-label text-[#2563EB]">Get in Touch</p>
            <h1 className="type-h1 text-[#0B1F4B]">Contact Swarnim Inotecs</h1>
            <p className="type-body-lg">
              Have questions about student cohorts, program prerequisites, or setting up a STEM lab
              at your school? Reach out to our team.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Card padding="lg">
                {sent ? (
                  <div className="space-y-4 py-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="type-h3 text-[#0B1F4B]">Message Delivered</h2>
                    <p className="type-body">
                      Thank you, <span className="font-semibold text-[#0B1F4B]">{name}</span>. {successMsg || 'Your message has been received by our education advisory team. We will review your query and respond shortly.'}
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                        setSuccessMsg('');
                      }}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <h2 className="type-h3 text-[#0B1F4B]">Send an Inquiry</h2>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#0B1F4B]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#0B1F4B]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-sm font-semibold text-[#0B1F4B]"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#2563EB]"
                      >
                        <option>Student / Parent Inquiry</option>
                        <option>School Partnership & STEM Lab</option>
                        <option>Workshop Booking</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#0B1F4B]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your student's grade level, school, or questions..."
                        className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#2563EB]"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-sm font-medium text-red-600">
                        {error}
                      </p>
                    )}

                    <Button type="submit" size="md" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </Card>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <Card surface="subtle" padding="lg" className="space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#2563EB] border border-[#DCE8FF]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="type-h4 text-[#0B1F4B]">Student & Parent Admissions</h2>
                  <p className="type-small text-[#64748B]">
                    Guidance on cohorts, program tracks, and free demo sessions.
                  </p>
                  <p className="pt-1 font-mono text-sm font-medium text-[#2563EB]">
                    {WEBSITE_CONFIG.contactEmail}
                  </p>
                </div>
              </Card>

              <Card surface="subtle" padding="lg" className="space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#2563EB] border border-[#DCE8FF]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="type-h4 text-[#0B1F4B]">School Partnerships</h2>
                  <p className="type-small text-[#64748B]">
                    Campus STEM labs, faculty workshops, and academic collaborations.
                  </p>
                  <p className="pt-1 font-mono text-sm font-medium text-[#2563EB]">
                    {WEBSITE_CONFIG.schoolsEmail}
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </PageLayout>
  );
}
