import { useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ChartColumn,
  Clock3,
  Download,
  FlaskConical,
  Languages,
  MonitorSmartphone,
  NotebookText,
  Sparkles,
} from "lucide-react";
import {
  IconCard,
  Reveal,
  Section,
  SectionHeading,
  Stagger,
  StaggerItem,
} from "../components/site/SitePrimitives";

const tabs = [
  { id: "curriculum", label: "Curriculum", icon: BookOpen },
  { id: "schedule", label: "Schedule", icon: Clock3 },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
];

const pathways = [
  {
    title: "Foundational Years",
    subtitle: "Grades I-V",
    points: ["Language fluency", "Numeracy confidence", "Curiosity-led exploration"],
  },
  {
    title: "Growth Years",
    subtitle: "Grades VI-VIII",
    points: ["Concept depth", "Interdisciplinary projects", "Research and presentation skills"],
  },
  {
    title: "Senior Pathways",
    subtitle: "Grades IX-XII",
    points: ["Board preparation", "Career-aligned electives", "Mentored performance tracking"],
  },
];

const timetable = [
  {
    period: "01",
    time: "08:30 - 09:15",
    subject: "Mathematics",
    mode: "Concept Lab",
  },
  {
    period: "02",
    time: "09:20 - 10:05",
    subject: "English",
    mode: "Writing Studio",
  },
  {
    period: "03",
    time: "10:25 - 11:10",
    subject: "Science",
    mode: "Practical Demonstration",
  },
  {
    period: "04",
    time: "11:15 - 12:00",
    subject: "Social Science",
    mode: "Case Discussion",
  },
];

const calendarItems = [
  {
    date: "08 Apr",
    title: "New academic session orientation",
    tag: "Onboarding",
  },
  {
    date: "17 May",
    title: "Interdisciplinary project review week",
    tag: "Assessment",
  },
  {
    date: "12 Jul",
    title: "Innovation showcase and parent walkthrough",
    tag: "Exhibition",
  },
];

const learningSystems = [
  {
    icon: FlaskConical,
    title: "Applied learning",
    description:
      "Labs, prototypes, presentations, and collaborative briefs help knowledge move beyond textbooks.",
  },
  {
    icon: Languages,
    title: "Communication strength",
    description:
      "Reading, speaking, and writing are treated as school-wide capabilities across every subject.",
  },
  {
    icon: MonitorSmartphone,
    title: "Digital support",
    description:
      "Assignments, resources, notices, and progress snapshots are easy to access and understand.",
  },
];

export default function Academics() {
  const [activeTab, setActiveTab] = useState("curriculum");

  return (
    <div>
      <Section className="pt-6 sm:pt-8">
        <div className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr]">
          <Reveal className="space-y-7">
            <SectionHeading
              eyebrow="Academics"
              title="Academic design that feels rigorous, modern, and deeply structured."
              description="Our program architecture is built for clarity. Students experience strong subject foundations, applied learning, consistent assessment, and the guidance needed to grow with confidence."
            />

            <div className="flex flex-wrap gap-3">
              <span className="stat-chip">Board readiness with modern pedagogy</span>
              <span className="stat-chip">Clear progression by grade band</span>
              <span className="stat-chip">Project-led and skills-based learning</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="hero-panel p-6 sm:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[1.6rem] bg-white p-6">
                <div className="pill-badge">Learning model</div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em]">
                  Structured depth
                </h3>
                <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                  Concepts are revisited with increasing complexity so students
                  gain mastery rather than surface familiarity.
                </p>
              </div>
              <div className="rounded-[1.6rem] bg-[linear-gradient(135deg,#195bff,#0d42b3)] p-6 text-white shadow-[0_20px_34px_rgba(25,91,255,0.2)]">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/76">
                  Assessment approach
                </div>
                <div className="mt-4 text-3xl font-semibold tracking-[-0.05em]">
                  Continuous
                </div>
                <p className="mt-4 text-sm leading-7 text-white/82">
                  Students receive ongoing feedback through projects, classwork,
                  quizzes, and formal review moments.
                </p>
              </div>
              <div className="panel-muted rounded-[1.6rem] p-6 md:col-span-2">
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <div className="text-3xl font-semibold tracking-[-0.05em]">
                      3
                    </div>
                    <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                      Grade bands
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl font-semibold tracking-[-0.05em]">
                      1:1
                    </div>
                    <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                      Progress mentoring
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl font-semibold tracking-[-0.05em]">
                      Weekly
                    </div>
                    <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                      Parent visibility
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="surface-card-strong overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Academic navigator"
              title="View the program from the angle you need."
              description="Curriculum structure, classroom flow, and the yearly calendar all live inside the same polished academic surface."
            />

            <div className="grid grid-cols-3 gap-2 rounded-[1.5rem] bg-[var(--surface-muted)] p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-2 rounded-[1rem] px-4 py-3 text-sm font-semibold transition ${
                      active
                        ? "bg-white text-[var(--primary)] shadow-[0_14px_24px_rgba(36,74,145,0.1)]"
                        : "text-[var(--text-soft)] hover:text-[var(--text)]"
                    }`}
                  >
                    <Icon size={16} />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            {activeTab === "curriculum" ? (
              <div className="grid gap-8 lg:grid-cols-[1fr_0.78fr]">
                <Stagger className="grid gap-5 md:grid-cols-3">
                  {pathways.map((pathway) => (
                    <StaggerItem
                      key={pathway.title}
                      className="surface-card lift-card p-6"
                    >
                      <div className="pill-badge">{pathway.subtitle}</div>
                      <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em]">
                        {pathway.title}
                      </h3>
                      <div className="mt-5 space-y-3">
                        {pathway.points.map((point) => (
                          <div key={point} className="flex items-start gap-3">
                            <div className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                            <p className="text-sm leading-7 text-[var(--text-soft)]">
                              {point}
                            </p>
                          </div>
                        ))}
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>

                <Reveal className="panel-muted p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--primary)]">
                      <Sparkles size={22} />
                    </div>
                    <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                      Signature teaching moves
                    </h3>
                  </div>
                  <div className="mt-6 space-y-5">
                    {[
                      "Concept-first teaching before memorisation",
                      "Frequent student presentations and oral articulation",
                      "Projects that connect subjects instead of isolating them",
                      "Visible success metrics for students and parents",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-[1.4rem] bg-white/84 p-4 text-sm leading-7 text-[var(--text-soft)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            ) : null}

            {activeTab === "schedule" ? (
              <div className="grid gap-8 lg:grid-cols-[1fr_0.72fr]">
                <Reveal className="surface-card overflow-hidden p-4 sm:p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[620px] text-left">
                      <thead>
                        <tr className="border-b border-[var(--border)] text-sm uppercase tracking-[0.18em] text-[var(--text-soft)]">
                          <th className="px-4 py-4 font-semibold">Period</th>
                          <th className="px-4 py-4 font-semibold">Time</th>
                          <th className="px-4 py-4 font-semibold">Subject</th>
                          <th className="px-4 py-4 font-semibold">Format</th>
                        </tr>
                      </thead>
                      <tbody>
                        {timetable.map((row) => (
                          <tr
                            key={`${row.period}-${row.subject}`}
                            className="border-b border-[rgba(120,151,214,0.12)] last:border-b-0"
                          >
                            <td className="px-4 py-5 text-base font-semibold text-[var(--primary)]">
                              {row.period}
                            </td>
                            <td className="px-4 py-5 text-sm text-[var(--text-soft)]">
                              {row.time}
                            </td>
                            <td className="px-4 py-5 text-base font-semibold">
                              {row.subject}
                            </td>
                            <td className="px-4 py-5">
                              <span className="pill-badge">{row.mode}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>

                <Reveal delay={0.06} className="hero-panel p-6 sm:p-7">
                  <div className="pill-badge">Schedule principles</div>
                  <div className="mt-6 grid gap-4">
                    {[
                      "Balanced cognitive load across the day",
                      "Room for labs, projects, and advisory blocks",
                      "Visible schedule access for parents and students",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-[1.35rem] bg-white/88 p-4 text-sm leading-7 text-[var(--text-soft)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            ) : null}

            {activeTab === "calendar" ? (
              <div className="grid gap-8 lg:grid-cols-[1fr_0.74fr]">
                <Stagger className="grid gap-5">
                  {calendarItems.map((item) => (
                    <StaggerItem
                      key={item.title}
                      className="surface-card lift-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center"
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.4rem] bg-[var(--primary-soft)] text-center text-sm font-bold leading-5 text-[var(--primary)]">
                        {item.date}
                      </div>
                      <div className="flex-1">
                        <div className="pill-badge">{item.tag}</div>
                        <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em]">
                          {item.title}
                        </h3>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>

                <Reveal delay={0.06} className="hero-panel p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--primary)]">
                      <Download size={20} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                        Downloadable academic pack
                      </h3>
                      <p className="mt-2 text-sm text-[var(--text-soft)]">
                        Calendar, handbook, holiday list, and exam briefs.
                      </p>
                    </div>
                  </div>

                  <button type="button" className="btn-primary mt-8 w-full">
                    Download academic calendar
                  </button>
                </Reveal>
              </div>
            ) : null}
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          eyebrow="Learning systems"
          title="Academic strength is sustained by the systems around it."
          description="We reinforce classroom learning with the right mix of resources, communication, and student support."
        />

        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {learningSystems.map((system) => (
            <IconCard
              key={system.title}
              icon={system.icon}
              title={system.title}
              description={system.description}
            />
          ))}
        </Stagger>

        <Reveal className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="panel-muted rounded-[1.5rem] p-5">
            <NotebookText size={20} className="text-[var(--primary)]" />
            <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
              Structured review notes and progress summaries keep families aligned.
            </p>
          </div>
          <div className="panel-muted rounded-[1.5rem] p-5">
            <ChartColumn size={20} className="text-[var(--primary)]" />
            <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
              Academic performance is tracked for growth, not only final outcomes.
            </p>
          </div>
          <div className="panel-muted rounded-[1.5rem] p-5">
            <CalendarDays size={20} className="text-[var(--primary)]" />
            <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
              Important dates stay visible so planning feels predictable and calm.
            </p>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
