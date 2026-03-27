import { createElement, useState } from "react";
import {
  Clock3,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import { toast } from "react-toastify";
import { Reveal, Section, SectionHeading, Stagger, StaggerItem } from "../components/site/SitePrimitives";

const contactCards = [
  {
    icon: MapPin,
    title: "Visit the campus",
    description: "Knowledge Park III, New Delhi 110001",
  },
  {
    icon: Phone,
    title: "Call admissions",
    description: "+91 98765 43210",
  },
  {
    icon: Mail,
    title: "Write to us",
    description: "hello@Blueveraschool.edu.in",
  },
];

const socialLinks = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "YouTube", href: "#", icon: Youtube },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    grade: "Grade of interest",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    toast.success("Message sent. Our team will be in touch soon.");
    setForm({
      name: "",
      email: "",
      phone: "",
      grade: "Grade of interest",
      message: "",
    });
  };

  return (
    <div>
      <Section className="pt-6 sm:pt-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
          <Reveal className="space-y-7">
            <SectionHeading
              eyebrow="Contact"
              title="Speak with a school team that communicates with clarity and care."
              description="Whether you are exploring admissions, requesting a campus visit, or asking about academics, we keep contact simple, polished, and responsive."
            />

            <div className="flex flex-wrap gap-3">
              <span className="stat-chip">Admissions guidance</span>
              <span className="stat-chip">Campus visits</span>
              <span className="stat-chip">Parent support</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="hero-panel p-8 sm:p-10">
            <div className="pill-badge">Response expectations</div>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.05em]">
              Contact should feel calm, fast, and professional.
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--text-soft)]">
              We respond with context, not canned replies. Families receive
              direct support on next steps, timelines, and the best route for
              their questions.
            </p>
            <div className="mt-8 grid gap-4">
              <div className="rounded-[1.4rem] bg-white/88 p-5">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                  Office hours
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                  Monday to Saturday, 8:30 AM to 4:00 PM
                </p>
              </div>
              <div className="rounded-[1.4rem] bg-white/88 p-5">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                  Typical turnaround
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                  Within two working days for admissions and campus visit requests.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Stagger className="grid gap-6 md:grid-cols-3">
          {contactCards.map((card) => (
            <StaggerItem
              key={card.title}
              className="surface-card lift-card p-6 sm:p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
                <card.icon size={22} />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em]">
                {card.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                {card.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.96fr]">
          <Reveal className="surface-card-strong overflow-hidden">
            <div className="h-[420px] lg:h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.223391312041!2d77.03288547614!3d28.50290948924349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5e345e0abc8c0!2sGurgaon!5e0!3m2!1sen!2sin!4v1711467000000!5m2!1sen!2sin"
                title="School location map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="surface-card-strong p-8 sm:p-10">
            <SectionHeading
              eyebrow="Send a message"
              title="Tell us what you need and we will route it quickly."
              description="Use the form for admissions questions, visit scheduling, or general inquiries."
            />

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
              <div>
                <label className="label-text" htmlFor="name">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label className="label-text" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Your email address"
                  required
                />
              </div>
              <div>
                <label className="label-text" htmlFor="phone">
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="+91 00000 00000"
                />
              </div>
              <div>
                <label className="label-text" htmlFor="grade">
                  Grade of interest
                </label>
                <select
                  id="grade"
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  className="select-field"
                >
                  <option>Grade of interest</option>
                  <option>Pre-primary</option>
                  <option>Primary</option>
                  <option>Middle school</option>
                  <option>Senior school</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="label-text" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="textarea-field min-h-36"
                  placeholder="How can we help?"
                  required
                />
              </div>
              <button type="submit" className="btn-primary md:col-span-2">
                Send message
                <Send size={16} />
              </button>
            </form>
          </Reveal>
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <Reveal className="hero-panel p-8 sm:p-10">
            <div className="pill-badge">Support channels</div>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <Clock3 size={20} className="mt-1 text-[var(--primary)]" />
                <p className="text-sm leading-7 text-[var(--text-soft)]">
                  Office hours and admissions windows are kept visible so families
                  know when to expect live support.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={20} className="mt-1 text-[var(--primary)]" />
                <p className="text-sm leading-7 text-[var(--text-soft)]">
                  Email works best for detailed questions, documentation, and
                  follow-up summaries.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={20} className="mt-1 text-[var(--primary)]" />
                <p className="text-sm leading-7 text-[var(--text-soft)]">
                  Call support is ideal when you want immediate help around next
                  steps or visit scheduling.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="surface-card-strong p-8 sm:p-10">
            <SectionHeading
              eyebrow="Follow the school"
              title="Stay close to campus updates and community moments."
              description="Social channels work best when they extend the same thoughtful brand experience as the website."
            />

            <div className="mt-8 flex flex-wrap gap-4">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-white text-[var(--text-soft)] transition hover:-translate-y-1 hover:border-[rgba(25,91,255,0.24)] hover:text-[var(--primary)]"
                >
                  {createElement(icon, { size: 18 })}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
