import {
  Compass,
  Flag,
  HeartHandshake,
  Landmark,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  IconCard,
  MetricCard,
  Reveal,
  Section,
  SectionHeading,
  Stagger,
  StaggerItem,
} from "../components/site/SitePrimitives";

const milestones = [
  {
    title: "Values-first foundation",
    description:
      "The school was established around character, discipline, and community impact before scale was ever the goal.",
  },
  {
    title: "Modern academic reinvestment",
    description:
      "We redesigned classrooms, learning systems, and communication flows to match the expectations of modern families.",
  },
  {
    title: "Future-ready growth",
    description:
      "Today, the institution focuses on digital clarity, leadership development, and consistent academic excellence.",
  },
];

const philosophyCards = [
  {
    icon: Compass,
    title: "Vision",
    description:
      "To develop self-aware, future-ready students who combine intellectual confidence with grounded personal values.",
  },
  {
    icon: Flag,
    title: "Mission",
    description:
      "To deliver a polished, modern school experience where academics, wellbeing, and leadership grow together.",
  },
  {
    icon: HeartHandshake,
    title: "Promise",
    description:
      "To remain a trusted partner for families through clarity, responsiveness, and genuine care at every step.",
  },
];

const leaders = [
  {
    initials: "AS",
    name: "Dr. Aruna Singh",
    role: "Executive Principal",
    summary:
      "Leads the school vision across academics, quality standards, and faculty culture.",
  },
  {
    initials: "RI",
    name: "Prof. Rajesh Iyer",
    role: "Dean of Student Life",
    summary:
      "Shapes the student experience through clubs, leadership pathways, and wellbeing programs.",
  },
  {
    initials: "SB",
    name: "Ms. Sarah Benjamin",
    role: "Director of Innovation",
    summary:
      "Oversees digital learning initiatives, interdisciplinary projects, and future-readiness strategy.",
  },
  {
    initials: "VR",
    name: "Mr. Vikram Rathore",
    role: "Director of Operations",
    summary:
      "Ensures that campus systems, parent communication, and student services remain dependable and refined.",
  },
];

const commitments = [
  {
    icon: Landmark,
    title: "Institutional trust",
    description:
      "Families know what to expect, where to find it, and who to speak with when support is needed.",
  },
  {
    icon: Lightbulb,
    title: "Learning with relevance",
    description:
      "We move beyond rote preparation by connecting subject depth to communication, creativity, and application.",
  },
  {
    icon: ShieldCheck,
    title: "Safe, stable systems",
    description:
      "Reliable routines, modern safeguarding, and thoughtful communication create confidence every day.",
  },
];

export default function AboutUs() {
  return (
    <div>
      <Section className="pt-6 sm:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr]">
          <Reveal className="space-y-7">
            <SectionHeading
              eyebrow="About the school"
              title="A values-led institution rebuilt for a modern generation."
              description="Bluevera school is designed to feel timeless in principle and modern in execution. We combine strong academics with polished systems, humane teaching, and a premium experience for families."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard
                value="1974"
                label="Established"
                detail="A long-standing educational legacy with a renewed contemporary direction."
              />
              <MetricCard
                value="10k+"
                label="Alumni network"
                detail="Students carrying forward the school’s academic and leadership culture."
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="hero-panel overflow-hidden">
              <div className="relative">
                <img
                  src="/school.jpg"
                  alt="School building"
                  className="h-[460px] w-full object-cover sm:h-[540px]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,27,61,0.1),rgba(10,27,61,0.72))]" />
                <div className="absolute left-5 right-5 top-5 rounded-[1.5rem] bg-white/88 p-5 backdrop-blur">
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                    What we believe
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                    The best school brands do not merely look premium. They make
                    families feel supported, informed, and proud to belong.
                  </p>
                </div>
                <div className="absolute bottom-5 left-5 max-w-sm rounded-[1.75rem] bg-[linear-gradient(135deg,#195bff,#0d42b3)] p-6 text-white shadow-[0_24px_40px_rgba(25,91,255,0.24)]">
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/76">
                    School philosophy
                  </div>
                  <p className="mt-4 text-lg leading-8 text-white/92">
                    We prepare students to think clearly, act ethically, and
                    move through the world with confidence.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1fr]">
          <Reveal className="panel-muted p-7 sm:p-9">
            <SectionHeading
              eyebrow="Our journey"
              title="A school story shaped by legacy, then sharpened by design."
              description="We have preserved the values that built the institution while modernizing the way students learn and families engage with the school."
            />
          </Reveal>

          <Stagger className="grid gap-5">
            {milestones.map((item, index) => (
              <StaggerItem
                key={item.title}
                className="surface-card lift-card flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-sm font-extrabold text-[var(--primary)]">
                  0{index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Purpose and philosophy"
          title="The principles that guide our decisions, not just our messaging."
          description="Every premium school claims excellence. We define it through visible standards in academics, operations, communication, and community trust."
          align="center"
        />

        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {philosophyCards.map((card) => (
            <IconCard
              key={card.title}
              icon={card.icon}
              title={card.title}
              description={card.description}
              tone="soft"
            />
          ))}
        </Stagger>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Leadership"
          title="The people responsible for making the experience feel this intentional."
          description="A modern institution needs strong execution behind the scenes. Our leadership team aligns academics, operations, and student life into one cohesive experience."
        />

        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {leaders.map((leader) => (
            <StaggerItem
              key={leader.name}
              className="surface-card lift-card h-full p-6 sm:p-7"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-[linear-gradient(135deg,#195bff,#0d42b3)] text-lg font-bold tracking-[0.18em] text-white shadow-[0_20px_32px_rgba(25,91,255,0.2)]">
                {leader.initials}
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em]">
                {leader.name}
              </h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                {leader.role}
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                {leader.summary}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal className="surface-card-strong p-8 sm:p-10">
            <span className="eyebrow">Operational commitments</span>
            <div className="mt-5 grid gap-5">
              {commitments.map((item) => (
                <div
                  key={item.title}
                  className="panel-muted rounded-[1.5rem] p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[var(--primary)]">
                      <item.icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold tracking-[-0.03em]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="hero-panel p-8 sm:p-10">
            <div className="pill-badge">What we want families to feel</div>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)] font-semibold tracking-[-0.05em]">
              Calm confidence.
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--text-soft)]">
              Confidence that the school is academically strong. Confidence that
              communication is clear. Confidence that students are known,
              supported, and challenged in the right ways.
            </p>
            <div className="glass-divider my-7" />
            <blockquote className="text-xl leading-9 tracking-[-0.03em] text-[var(--text)]">
              “Premium in education is not about ornament. It is about
              intentionality, trust, and a student journey that feels deeply
              well considered.”
            </blockquote>
            <div className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              Bluevera school
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
