import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChartColumn,
  Clock3,
  Download,
  LockKeyhole,
  Megaphone,
  MessagesSquare,
  NotebookText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "react-toastify";
import {
  IconCard,
  MetricCard,
  Reveal,
  Section,
  SectionHeading,
  Stagger,
  StaggerItem,
} from "../components/site/SitePrimitives";

const announcements = [
  {
    tag: "Important",
    title: "Quarterly review schedule published for Grades VIII-XII",
    description:
      "Assessment windows, preparation notes, and subject-wise timelines are now visible in the academic planner.",
  },
  {
    tag: "Events",
    title: "Leadership summit registrations open for student ambassadors",
    description:
      "Students can reserve slots for workshops in debate, storytelling, public speaking, and mentoring.",
  },
  {
    tag: "Operations",
    title: "Transport routing updates available for the next month",
    description:
      "Parents can review bus timing refinements and pickup visibility through the updated route cards.",
  },
];

const homeworkItems = [
  { subject: "Mathematics", task: "Functions and graphing worksheet", due: "Due tomorrow, 2:00 PM" },
  { subject: "Science", task: "Lab observation upload", due: "Due Wednesday, 11:30 AM" },
  { subject: "English", task: "Comparative reading reflection", due: "Due Friday, 9:00 AM" },
];

const calendarItems = [
  { date: "12 Nov", title: "Parent-teacher review session", description: "Hybrid slots available from 9:00 AM to 1:00 PM." },
  { date: "18 Nov", title: "Innovation studio showcase", description: "Project demonstrations from middle and senior school." },
  { date: "25 Nov", title: "Term planner release", description: "New calendar, reading lists, and exam briefings published." },
];

const portalFeatures = [
  {
    icon: NotebookText,
    title: "Assignments and notes",
    description:
      "Students can track tasks, submission windows, and class materials without switching platforms.",
  },
  {
    icon: MessagesSquare,
    title: "Parent communication",
    description:
      "Updates are structured clearly so notices feel actionable rather than overwhelming.",
  },
  {
    icon: ShieldCheck,
    title: "Secure access",
    description:
      "Role-based access keeps student data private while making key information easy to reach.",
  },
];

export default function PortalPage() {
  const [credentials, setCredentials] = useState({
    studentId: "",
    pin: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    toast.info("Portal demo mode: connect your backend auth to enable sign in.");
    setCredentials({ studentId: "", pin: "" });
  };

  return (
    <div>
      <Section className="pt-6 sm:pt-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
          <Reveal className="space-y-7">
            <SectionHeading
              eyebrow="Student portal"
              title="A school portal that feels like a premium dashboard, not a utility page."
              description="The portal brings schedules, announcements, academic resources, and family communication into a single clean workspace. It is designed to reduce friction for both students and parents."
            />

            <div className="grid gap-4 sm:grid-cols-3">
              <MetricCard value="24/7" label="Access" detail="Assignments, notices, and reports available whenever families need them." />
              <MetricCard value="1" label="Unified login" detail="A single destination for daily academic visibility." />
              <MetricCard value="Real-time" label="Updates" detail="Important notices surface quickly through structured modules." />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="surface-card-strong p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
                <LockKeyhole size={22} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.03em]">
                  Secure portal access
                </h2>
                <p className="mt-1 text-sm text-[var(--text-soft)]">
                  Sign in to preview the modern parent and student workspace.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="label-text" htmlFor="studentId">
                  Student ID
                </label>
                <input
                  id="studentId"
                  name="studentId"
                  value={credentials.studentId}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="MGS-2026-014"
                  required
                />
              </div>
              <div>
                <label className="label-text" htmlFor="pin">
                  Access pin
                </label>
                <input
                  id="pin"
                  name="pin"
                  type="password"
                  value={credentials.pin}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter secure pin"
                  required
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" className="btn-primary flex-1">
                  Sign in
                  <ArrowRight size={16} />
                </button>
                <button type="button" className="btn-secondary flex-1">
                  Reset access
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading
              eyebrow="Announcements"
              title="Important updates surfaced in a format that is easy to scan."
              description="Instead of cluttered notices, the portal highlights what matters with clean hierarchy and clear next actions."
            />

            <Stagger className="mt-8 grid gap-5">
              {announcements.map((item) => (
                <StaggerItem
                  key={item.title}
                  className="surface-card lift-card p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="pill-badge">{item.tag}</div>
                    <Megaphone size={18} className="text-[var(--primary)]" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                    {item.description}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <Reveal className="hero-panel p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="pill-badge">Homework board</div>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">
                  Today’s academic tasks
                </h2>
              </div>
              <button type="button" className="btn-secondary px-4">
                <Download size={16} />
                Export
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {homeworkItems.map((item) => (
                <div
                  key={`${item.subject}-${item.task}`}
                  className="rounded-[1.4rem] bg-white/88 p-5"
                >
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                    {item.subject}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.03em]">
                    {item.task}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-soft)]">{item.due}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.84fr]">
          <Reveal className="surface-card-strong p-8 sm:p-10">
            <SectionHeading
              eyebrow="Academic calendar"
              title="A calmer planning experience for students and parents."
              description="Key dates, review sessions, and school events stay visible in one place so planning feels deliberate rather than reactive."
            />

            <div className="mt-8 space-y-4">
              {calendarItems.map((item) => (
                <div
                  key={item.title}
                  className="panel-muted rounded-[1.5rem] p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="pill-badge">{item.date}</div>
                      <h3 className="mt-4 text-lg font-semibold tracking-[-0.03em]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--text-soft)]">
                        {item.description}
                      </p>
                    </div>
                    <CalendarDays size={20} className="text-[var(--primary)]" />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="hero-panel p-8 sm:p-10">
            <div className="pill-badge">Parent support</div>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.05em]">
              Meetings, reviews, and communication made simple.
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--text-soft)]">
              The portal provides booking context, links, and follow-up notes so
              parent conversations stay productive and easy to revisit.
            </p>
            <div className="mt-8 grid gap-4">
              <div className="rounded-[1.4rem] bg-white/88 p-5">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                  Next review block
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                  Saturday, 12 Nov from 9:00 AM to 1:00 PM with hybrid slots.
                </p>
              </div>
              <button type="button" className="btn-primary">
                Book meeting slot
              </button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          eyebrow="Portal capabilities"
          title="A polished school platform should support more than logins."
          description="These supporting modules keep the experience complete, useful, and consistent across students, families, and staff."
        />

        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {portalFeatures.map((feature) => (
            <IconCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </Stagger>

        <Reveal className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="panel-muted rounded-[1.5rem] p-5">
            <ChartColumn size={20} className="text-[var(--primary)]" />
            <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
              Performance charts help families understand progress quickly.
            </p>
          </div>
          <div className="panel-muted rounded-[1.5rem] p-5">
            <Clock3 size={20} className="text-[var(--primary)]" />
            <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
              Time-sensitive notices stay visible with enough context to act.
            </p>
          </div>
          <div className="panel-muted rounded-[1.5rem] p-5">
            <Sparkles size={20} className="text-[var(--primary)]" />
            <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
              The interface remains clear and modern across desktop and mobile.
            </p>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
