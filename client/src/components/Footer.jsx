import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { createElement, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { navLinks } from "../data/siteContent";

const socialLinks = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "YouTube", href: "#", icon: Youtube },
];

const resourceLinks = [
  { label: "Academic Calendar", path: "/academics" },
  { label: "Admissions Guide", path: "/admissions" },
  { label: "Parent Portal", path: "/portal" },
  { label: "Campus News", path: "/news" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      toast.info("Enter an email address to subscribe.");
      return;
    }

    toast.success("Thanks for subscribing. We will keep you updated.");
    setEmail("");
  };

  return (
    <footer className="section-shell pb-8 pt-8">
      <div className="section-frame">
        <div className="surface-card-strong overflow-hidden p-8 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1fr]">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#195bff,#0d42b3)] text-sm font-extrabold tracking-[0.18em] text-white shadow-[0_18px_28px_rgba(25,91,255,0.26)]">
                  MGS
                </div>
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--primary)]">
                    Bluevera school
                  </div>
                  <div className="text-sm text-[var(--text-soft)]">
                    A premium K-12 experience designed for confident futures.
                  </div>
                </div>
              </div>

              <p className="max-w-md text-sm leading-7 text-[var(--text-soft)]">
                We pair values-first education with modern infrastructure, clear
                communication, and a student experience that feels thoughtful at
                every touchpoint.
              </p>

              <div className="grid gap-3 text-sm text-[var(--text-soft)]">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 text-[var(--primary)]" />
                  <span>Knowledge Park III, New Delhi 110001</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-1 text-[var(--primary)]" />
                  <span>hello@Blueveraschool.edu.in</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-1 text-[var(--primary)]" />
                  <span>+91 98765 43210</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-white/80 text-[var(--text-soft)] transition hover:-translate-y-1 hover:border-[rgba(25,91,255,0.22)] hover:text-[var(--primary)]"
                  >
                    {createElement(icon, { size: 18 })}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold tracking-[-0.02em]">
                Navigate
              </h3>
              <div className="mt-5 grid gap-3 text-sm">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} className="footer-link">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold tracking-[-0.02em]">
                Resources
              </h3>
              <div className="mt-5 grid gap-3 text-sm">
                {resourceLinks.map((link) => (
                  <Link key={link.path} to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold tracking-[-0.02em]">
                Weekly Updates
              </h3>
              <p className="mt-5 text-sm leading-7 text-[var(--text-soft)]">
                Receive admission deadlines, event highlights, and academic
                updates in one concise newsletter.
              </p>

              <form onSubmit={handleSubscribe} className="mt-6 space-y-3">
                <label className="sr-only" htmlFor="footer-email">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="input-field"
                />
                <button type="submit" className="btn-primary w-full">
                  Subscribe
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>

          <div className="glass-divider my-8" />

          <div className="flex flex-col gap-3 text-sm text-[var(--text-soft)] sm:flex-row sm:items-center sm:justify-between">
            <p>
              Copyright {new Date().getFullYear()} Bluevera school. All rights
              reserved.
            </p>
            <div className="flex flex-wrap gap-4">
              <span>CBSE affiliated</span>
              <span>Values-led learning</span>
              <span>Digital-first parent experience</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
