import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  GraduationCap,
  LaptopMinimal,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  ButtonLink,
  IconCard,
  MetricCard,
  Reveal,
  Section,
  SectionHeading,
  Stagger,
  StaggerItem,
} from "../components/site/SitePrimitives";

const quickAccess = [
  {
    icon: GraduationCap,
    title: "Admissions",
    description:
      "Clear, guided enrollment with transparent timelines, campus visits, and family onboarding.",
    path: "/admissions",
  },
  {
    icon: BookOpen,
    title: "Academics",
    description:
      "A rigorous curriculum that blends board excellence, projects, and real-world fluency.",
    path: "/academics",
  },
  {
    icon: LaptopMinimal,
    title: "Parent Portal",
    description:
      "One polished dashboard for schedules, communication, homework, progress, and notices.",
    path: "/portal",
  },
  {
    icon: CalendarDays,
    title: "Campus News",
    description:
      "Events, launches, student wins, and community stories, all presented in a modern format.",
    path: "/news",
  },
];

const experienceCards = [
  {
    title: "Academic clarity",
    description:
      "Learning pathways are structured for depth, stretch, and consistent progress across every grade band.",
  },
  {
    title: "Thoughtful wellbeing",
    description:
      "Counselling, mentoring, and balanced routines create the stability students need to do their best work.",
  },
  {
    title: "Digital confidence",
    description:
      "Students and parents stay aligned through a clean, modern platform for communication and planning.",
  },
  {
    title: "High-trust operations",
    description:
      "From arrivals to assessments, every touchpoint is designed to feel calm, clear, and professional.",
  },
];

const schoolPillars = [
  {
    icon: ShieldCheck,
    title: "Values-led leadership",
    description:
      "Character, empathy, and civic responsibility are built into student life instead of treated as add-ons.",
  },
  {
    icon: Sparkles,
    title: "Premium campus experience",
    description:
      "Refined spaces, modern systems, and polished communication create confidence for families every day.",
  },
  {
    icon: Users,
    title: "Strong parent partnership",
    description:
      "Frequent updates, visible progress, and responsive channels make collaboration simple and consistent.",
  },
];

const newsHighlights = [
  {
    category: "Academics",
    title: "Innovation week launches new interdisciplinary studio projects",
    detail:
      "Students are pairing science, design, and communication to solve live sustainability challenges.",
  },
  {
    category: "Campus Life",
    title:
      "Leadership summit brings alumni, founders, and student captains together",
    detail:
      "A full day of workshops focused on confidence, initiative, storytelling, and community impact.",
  },
  {
    category: "Admissions",
    title: "New family immersion sessions now open for the next intake",
    detail:
      "Prospective families can explore classrooms, meet faculty, and understand the student journey in person.",
  },
];

export default function Home() {
  return (
    <div>
      <Section className="py-4 sm:py-6 lg:py-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Left Content: More Compact Typography */}
          <Reveal className="space-y-6">
            <div className="space-y-4">
              <span className="eyebrow text-xs tracking-[0.2em]">
                Premium K-12 Experience
              </span>
              <h1 className="max-w-2xl text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold tracking-[-0.05em] leading-[1.1]">
                A school experience designed with the{" "}
                <span className="text-gradient">precision</span> of a modern
                product.
              </h1>
              <p className="max-w-xl text-base leading-7 text-[var(--text-soft)]">
                Bluevera School combines academic ambition, values-first
                leadership, and digital clarity in one polished ecosystem.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/admissions" className="px-6 py-2.5 text-sm">
                Start admissions
                <ArrowRight size={14} />
              </ButtonLink>
              <ButtonLink
                to="/academics"
                variant="secondary"
                className="px-6 py-2.5 text-sm"
              >
                Explore academics
              </ButtonLink>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {["CBSE-ready", "Portal-powered", "Leadership"].map((label) => (
                <span
                  key={label}
                  className="stat-chip px-3 py-1 text-[11px] font-medium uppercase tracking-wider"
                >
                  {label}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Right Visual: Reduced Padding & Floating Elements */}
          <Reveal delay={0.08}>
            <div className="hero-panel p-2 sm:p-3">
              <div className="image-lift relative overflow-hidden rounded-[1.2rem]">
                <img
                  src="/school.jpg"
                  alt="Campus"
                  className="h-[350px] w-full object-cover sm:h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                {/* Compact Floating Badge */}
                <div className="ambient-float absolute right-3 top-3 hidden max-w-[180px] rounded-2xl border border-white/20 bg-white/80 p-3 shadow-xl backdrop-blur-md md:block">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--primary)]">
                    Parent Experience
                  </div>
                  <p className="mt-1 text-xs leading-5 text-slate-600 font-medium">
                    Smooth updates and thoughtful digital touchpoints.
                  </p>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="pill-badge bg-white/90 px-2 py-0.5 text-[10px] text-[var(--primary)]">
                    Campus Spotlight
                  </span>
                  <h2 className="mt-2 max-w-md text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    Premium facilities and intentionally crafted spaces.
                  </h2>
                </div>
              </div>

              {/* Info Grid: Tighter Spacing */}
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="surface-card lift-card rounded-2xl bg-white p-4 border border-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--primary)]">
                    Confidence
                  </div>
                  <div className="mt-1 text-2xl font-bold tracking-tighter">
                    96%
                  </div>
                  <p className="mt-1 text-[11px] leading-4 text-slate-500">
                    Parents value our standout clarity of communication.
                  </p>
                </div>

                <div className="ambient-float-delay rounded-2xl bg-blue-600 p-4 text-white shadow-lg">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/70">
                    System
                  </div>
                  <div className="mt-1 text-2xl font-bold tracking-tighter">
                    1 Platform
                  </div>
                  <p className="mt-1 text-[11px] leading-4 text-white/80">
                    Everything delivered through one unified parent portal.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Metrics: Compact Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 xl:grid-cols-4">
          <MetricCard
            value="18:1"
            label="Ratio"
            className="p-3 py-4 text-center"
          />
          <MetricCard
            value="30+"
            label="Labs"
            className="p-3 py-4 text-center"
          />
          <MetricCard
            value="50+"
            label="Faculty"
            className="p-3 py-4 text-center"
          />
          <MetricCard
            value="12 Yrs"
            label="Journey"
            className="p-3 py-4 text-center"
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1fr] lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Quick Access"
              title="Navigate the full school experience from one consistent interface."
              description="Each key route is designed like a premium product surface: clean, structured, responsive, and built to help families find what matters quickly."
            />
          </Reveal>

          <Stagger className="grid gap-5 md:grid-cols-2">
            {quickAccess.map((item) => (
              <IconCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                footer={
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] transition duration-300 hover:gap-3"
                  >
                    Open page
                    <ChevronRight size={16} />
                  </Link>
                }
              />
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="panel-muted p-7 sm:p-9">
            <span className="eyebrow">Why families choose us</span>
            <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-[-0.05em]">
              Premium operations meet a warm, human student journey.
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--text-soft)]">
              The difference is not just in what we teach. It is in how the
              entire experience feels: transparent, elevated, and deeply
              supportive from first inquiry to graduation.
            </p>
            <div className="glass-divider my-7" />
            <div className="space-y-4">
              {[
                "Thoughtful onboarding for new families",
                "Consistent academic communication",
                "Clean digital systems for parents and students",
                "Holistic growth across academics, leadership, and wellbeing",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                  <p className="text-sm leading-7 text-[var(--text-soft)]">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Stagger className="grid gap-5 sm:grid-cols-2">
            {experienceCards.map((card) => (
              <StaggerItem
                key={card.title}
                className="surface-card lift-card group p-6 sm:p-7"
                whileHover={{ y: -8, scale: 1.012 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pill-badge">Experience pillar</div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-[var(--primary)]">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                  {card.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="School pillars"
          title="A modern school brand needs substance behind the design."
          description="These are the principles that shape the student experience and make the premium aesthetic meaningful instead of decorative."
        />

        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {schoolPillars.map((pillar) => (
            <IconCard
              key={pillar.title}
              icon={pillar.icon}
              title={pillar.title}
              description={pillar.description}
              tone="soft"
            />
          ))}
        </Stagger>
      </Section>

      <Section>
        <div className="surface-card-strong overflow-hidden p-8 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <Reveal className="space-y-5">
              <span className="eyebrow">Latest momentum</span>
              <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.05em]">
                News, launches, and events framed like a modern institution.
              </h2>
              <p className="text-base leading-8 text-[var(--text-soft)]">
                Families should be able to understand what is happening on
                campus at a glance. We present updates with the same clarity and
                polish used across the rest of the website.
              </p>
              <ButtonLink to="/news" variant="secondary">
                View all updates
              </ButtonLink>
            </Reveal>

            <Stagger className="grid gap-4">
              {newsHighlights.map((item) => (
                <StaggerItem
                  key={item.title}
                  className="surface-card lift-card group p-6 sm:p-7"
                  whileHover={{ y: -8, scale: 1.012 }}
                  transition={{ duration: 0.28 }}
                >
                  <div className="pill-badge">{item.category}</div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-[var(--primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                    {item.detail}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <Reveal className="hero-panel p-8 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-5">
              <span className="eyebrow">Take the next step</span>
              <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-semibold tracking-[-0.05em]">
                Ready to see how a premium school experience feels in practice?
              </h2>
              <p className="max-w-2xl text-base leading-8 text-[var(--text-soft)]">
                Explore admissions, schedule a visit, or connect with our team
                to understand how Bluevera School supports confident,
                future-ready students.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink to="/contact">
                Speak with admissions
                <ArrowRight size={16} />
              </ButtonLink>
              <ButtonLink to="/portal" variant="secondary">
                Preview the portal
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
