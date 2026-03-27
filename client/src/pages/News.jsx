import {
  ArrowRight,
  CalendarDays,
  Camera,
  PlayCircle,
  Quote,
  Sparkles,
} from "lucide-react";
import { ButtonLink, Reveal, Section, SectionHeading, Stagger, StaggerItem } from "../components/site/SitePrimitives";

const eventCards = [
  {
    type: "Culture",
    title: "Annual creative showcase",
    description:
      "A campus-wide exhibition of music, visual storytelling, theatre, and student-led installations.",
    date: "24 Oct",
  },
  {
    type: "Sport",
    title: "Inter-house athletics meet",
    description:
      "Competition, house spirit, and performance coaching across track, field, and team events.",
    date: "12 Nov",
  },
  {
    type: "Leadership",
    title: "Student impact summit",
    description:
      "Student speakers, alumni panels, and service-led initiatives focused on confident leadership.",
    date: "05 Dec",
  },
];

const mediaMoments = [
  {
    label: "Gallery",
    title: "Moments from campus life curated with the same polish as the rest of the brand.",
  },
  {
    label: "Highlights",
    title: "A living record of student progress, events, launches, and community energy.",
  },
];

const voices = [
  {
    quote:
      "The school feels organised, elevated, and deeply thoughtful. As parents, we always know what is happening and why it matters.",
    name: "Dr. Anjali Sharma",
    role: "Parent, Grade 9",
  },
  {
    quote:
      "What stood out most was how the school balanced ambition with care. The environment pushed us forward without making learning feel mechanical.",
    name: "Vikram Malhotra",
    role: "Alumnus, Batch of 2018",
  },
];

export default function News() {
  return (
    <div>
      <Section className="pt-6 sm:pt-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.98fr]">
          <Reveal className="space-y-7">
            <SectionHeading
              eyebrow="News and events"
              title="Campus stories, launches, and moments of momentum in one modern stream."
              description="The news experience is designed to feel as intentional as the rest of the site, with clear structure, refined cards, and premium content presentation."
            />

            <div className="flex flex-wrap gap-3">
              <span className="stat-chip">Event-driven storytelling</span>
              <span className="stat-chip">Clean editorial hierarchy</span>
              <span className="stat-chip">Designed for scanning quickly</span>
            </div>

            <ButtonLink to="/contact" variant="secondary">
              Ask about upcoming events
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.08} className="hero-panel overflow-hidden">
            <div className="relative">
              <img
                src="/school.jpg"
                alt="Featured campus story"
                className="h-[460px] w-full object-cover sm:h-[520px]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,22,48,0.06),rgba(8,22,48,0.78))]" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="pill-badge bg-white/88">Featured story</div>
                <h2 className="mt-5 max-w-xl text-3xl font-semibold tracking-[-0.05em] text-white">
                  Innovation week transforms classrooms into live studios for
                  collaborative problem-solving.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-white/82">
                  Students presented practical solutions in sustainability,
                  communication design, and civic technology through guided team
                  projects.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Upcoming events"
          title="The calendar ahead, presented with clarity and intent."
          description="Families can scan the most important campus moments quickly, while still getting enough context to understand why each event matters."
        />

        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {eventCards.map((event) => (
            <StaggerItem
              key={event.title}
              className="surface-card lift-card h-full p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="pill-badge">{event.type}</div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-sm font-bold text-[var(--primary)]">
                  {event.date}
                </div>
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em]">
                {event.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                {event.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal className="surface-card-strong overflow-hidden">
            <div className="grid gap-0 md:grid-cols-[1.05fr_0.95fr]">
              <div className="p-8 sm:p-10">
                <div className="pill-badge">
                  <Camera size={14} />
                  Media library
                </div>
                <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)] font-semibold tracking-[-0.05em]">
                  Campus moments curated like a premium editorial feed.
                </h2>
                <p className="mt-5 text-base leading-8 text-[var(--text-soft)]">
                  Photo stories, highlight reels, and event recaps can become
                  rich brand assets when they are presented with clean structure
                  and visual consistency.
                </p>
                <button type="button" className="btn-primary mt-8">
                  View gallery
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="bg-[linear-gradient(160deg,#195bff,#0d42b3)] p-8 text-white">
                <div className="rounded-[1.6rem] border border-white/16 bg-white/10 p-6 backdrop-blur">
                  <PlayCircle size={32} />
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em]">
                    Video highlights
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/80">
                    Showcase annual events, student presentations, and community
                    moments through a refined highlight format.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Stagger className="grid gap-5">
            {mediaMoments.map((item) => (
              <StaggerItem
                key={item.title}
                className="hero-panel p-6 sm:p-7"
              >
                <div className="pill-badge">{item.label}</div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em]">
                  {item.title}
                </h3>
              </StaggerItem>
            ))}
            <StaggerItem className="panel-muted rounded-[1.75rem] p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <Sparkles size={20} className="text-[var(--primary)]" />
                <p className="text-sm leading-7 text-[var(--text-soft)]">
                  Strong storytelling helps families feel the energy of the
                  school, not just read about it.
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          eyebrow="Community voices"
          title="The school experience is best understood through the people living it."
          description="Parents and alumni often describe the same qualities: clarity, confidence, and a strong sense of belonging."
          align="center"
        />

        <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
          {voices.map((voice) => (
            <StaggerItem
              key={voice.name}
              className="surface-card lift-card h-full p-8 sm:p-9"
            >
              <Quote size={28} className="text-[var(--primary)]" />
              <p className="mt-6 text-lg leading-8 tracking-[-0.02em] text-[var(--text)]">
                {voice.quote}
              </p>
              <div className="mt-8 flex items-center justify-between gap-4">
                <div>
                  <div className="text-base font-semibold tracking-[-0.02em]">
                    {voice.name}
                  </div>
                  <div className="mt-1 text-sm uppercase tracking-[0.18em] text-[var(--primary)]">
                    {voice.role}
                  </div>
                </div>
                <CalendarDays size={18} className="text-[var(--primary)]" />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </div>
  );
}
