import {useState} from 'react';
import {motion} from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    id: string;
    emailDispatched: boolean;
    createdAt: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setReceipt(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, email, subject, message}),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not submit your message. Please try again.');
      }

      setReceipt({
        id: data.id,
        emailDispatched: Boolean(data.emailDispatched),
        createdAt: data.createdAt,
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 border-t border-[#40536B] bg-[#22334B]/45"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#8BA7C9]">Contact Me</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA] text-balance">
            Let&apos;s connect for internships, projects, and engineering opportunities
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details & Social Profiles */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-base leading-relaxed text-[#AAB7C8]">
              I am open to software engineering internships, collaborative student projects, and
              technical networking. Reach out using the contact form or connect directly via
              LinkedIn, GitHub, or email.
            </p>

            <div className="space-y-3">
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface flex items-center justify-between rounded-xl border border-[#40536B] p-4 hover:border-[#8BA7C9]/65 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#40536B] bg-[#172337] text-[#8BA7C9] shrink-0">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5F7FA]">LinkedIn</p>
                    <p className="truncate text-xs text-[#AAB7C8]">
                      linkedin.com/in/s-roshan-parveen-643a5b327
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#DCE3EC] shrink-0" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface flex items-center justify-between rounded-xl border border-[#40536B] p-4 hover:border-[#8BA7C9]/65 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#40536B] bg-[#172337] text-[#8BA7C9] shrink-0">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5F7FA]">GitHub</p>
                    <p className="truncate text-xs text-[#AAB7C8]">
                      github.com/roshanparvenn0309-dev
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#DCE3EC] shrink-0" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.socials.email}`}
                className="glass-surface flex items-center justify-between rounded-xl border border-[#40536B] p-4 hover:border-[#8BA7C9]/65 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#40536B] bg-[#172337] text-[#8BA7C9] shrink-0">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5F7FA]">Email</p>
                    <p className="truncate text-xs text-[#AAB7C8]">{PROFILE.socials.email}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#DCE3EC] shrink-0" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2.5 pt-2 text-xs text-[#DCE3EC]">
                <MapPin className="h-4 w-4 text-[#8BA7C9] shrink-0" aria-hidden="true" />
                <span>
                  {PROFILE.college} · {PROFILE.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Functional Backend-Connected Contact Form */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-surface rounded-2xl border border-[#40536B] p-6 sm:p-8 space-y-5 shadow-lg shadow-[#0E1624]/40"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#AAB7C8]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#40536B] bg-[#172337]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#AAB7C8]/60 focus:border-[#8BA7C9] focus:outline-none focus:ring-1 focus:ring-[#8BA7C9]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#AAB7C8]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1.5 w-full rounded-xl border border-[#40536B] bg-[#172337]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#AAB7C8]/60 focus:border-[#8BA7C9] focus:outline-none focus:ring-1 focus:ring-[#8BA7C9]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#AAB7C8]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity / Project collaboration"
                  className="mt-1.5 w-full rounded-xl border border-[#40536B] bg-[#172337]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#AAB7C8]/60 focus:border-[#8BA7C9] focus:outline-none focus:ring-1 focus:ring-[#8BA7C9]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#AAB7C8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full rounded-xl border border-[#40536B] bg-[#172337]/85 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#AAB7C8]/60 focus:border-[#8BA7C9] focus:outline-none focus:ring-1 focus:ring-[#8BA7C9]"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-950/35 p-3.5 text-xs text-rose-200"
                >
                  <AlertCircle className="h-4 w-4 text-rose-300 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {receipt && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#8BA7C9]/50 bg-[#172337]/90 p-3.5 text-xs text-[#F5F7FA]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#8BA7C9] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Message received and recorded.</p>
                    <p className="mt-0.5 text-[#AAB7C8]">
                      {receipt.emailDispatched
                        ? 'Your message was also forwarded via email.'
                        : 'Saved securely to the portfolio server inbox.'}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-6 py-3.5 text-sm font-semibold text-[#172337] shadow-lg shadow-[#0E1624]/45 hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
