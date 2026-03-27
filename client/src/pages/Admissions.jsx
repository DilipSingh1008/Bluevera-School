import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Download,
  FileText,
  Info,
  Send,
  UserPlus,
} from "lucide-react";
import { toast } from "react-toastify";
import {
  ButtonLink,
  IconCard,
  Reveal,
  Section,
  SectionHeading,
  Stagger,
  StaggerItem,
} from "../components/site/SitePrimitives";

const processSteps = [
  {
    icon: UserPlus,
    title: "Inquiry and profile review",
    description:
      "Share your child’s details, target class, and interests so our team can guide the next step.",
  },
  {
    icon: ClipboardCheck,
    title: "Campus interaction",
    description:
      "Meet our team, experience the campus, and understand the academic and pastoral fit.",
  },
  {
    icon: FileText,
    title: "Document verification",
    description:
      "We review academic records and identification details through a clear, guided checklist.",
  },
  {
    icon: CreditCard,
    title: "Offer and confirmation",
    description:
      "Once a seat is confirmed, families receive an onboarding pack and fee payment instructions.",
  },
];

const requiredDocuments = [
  "Birth certificate",
  "Previous academic records",
  "Transfer certificate where applicable",
  "Parent identity proof and photographs",
];

const feeRows = [
  { level: "Primary (I-V)", annual: "INR 75,000", admission: "INR 15,000", caution: "INR 5,000" },
  { level: "Middle (VI-VIII)", annual: "INR 95,000", admission: "INR 20,000", caution: "INR 5,000" },
  { level: "Senior (IX-XII)", annual: "INR 120,000", admission: "INR 25,000", caution: "INR 10,000" },
];

const supportCards = [
  {
    icon: Info,
    title: "Eligibility snapshot",
    description:
      "Age and entry requirements are shared clearly during inquiry so families know exactly what to prepare.",
  },
  {
    icon: Download,
    title: "Admission guide",
    description:
      "A downloadable handbook covers deadlines, documents, timelines, and onboarding expectations.",
  },
];

export default function Admissions() {
  const [form, setForm] = useState({
    studentName: "",
    classLevel: "Nursery",
    parentName: "",
    phone: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    toast.success("Inquiry submitted. Our admissions team will reach out shortly.");
    setForm({
      studentName: "",
      classLevel: "Nursery",
      parentName: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div>
      <Section className="pt-6 sm:pt-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.96fr]">
          <Reveal className="space-y-7">
            <SectionHeading
              eyebrow="Admissions"
              title="Enrollment designed to feel clear, premium, and reassuring from day one."
              description="We guide families through admissions with a calm, transparent process. Every stage is structured to help you understand fit, prepare confidently, and move forward without confusion."
            />

            <div className="flex flex-wrap gap-3">
              <span className="stat-chip">2026-27 intake now open</span>
              <span className="stat-chip">Guided family walkthroughs</span>
              <span className="stat-chip">Transparent documentation</span>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/contact">
                Speak to admissions
                <ArrowRight size={16} />
              </ButtonLink>
              <button type="button" className="btn-secondary">
                Download brochure
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="hero-panel p-6 sm:p-8">
            <div className="rounded-[1.7rem] bg-[linear-gradient(135deg,#195bff,#0d42b3)] p-6 text-white shadow-[0_22px_38px_rgba(25,91,255,0.22)]">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/72">
                Intake summary
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em]">
                A polished family onboarding journey.
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/82">
                Our process is designed to feel responsive and supportive, with
                clarity around expectations, timelines, and next actions.
              </p>
            </div>

            <div className="mt-5 grid gap-4">
              {[
                "Priority response within two working days",
                "Campus interaction slots available every week",
                "Document checklist shared before verification",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.4rem] bg-white p-4 text-sm leading-7 text-[var(--text-soft)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Admission workflow"
          title="A four-step process with clear momentum at each stage."
          description="We keep the process easy to understand so families always know what has happened and what comes next."
        />

        <Stagger className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <StaggerItem
              key={step.title}
              className="surface-card lift-card h-full p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
                  <step.icon size={22} />
                </div>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em]">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                {step.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="surface-card-strong p-8 sm:p-10">
            <SectionHeading
              eyebrow="Eligibility and documents"
              title="Requirements shared up front, not hidden inside paperwork."
              description="Our admissions team explains age criteria, class readiness, and document expectations before families reach the verification stage."
            />

            <div className="mt-8 space-y-4">
              {requiredDocuments.map((document) => (
                <div
                  key={document}
                  className="flex items-start gap-3 rounded-[1.35rem] bg-[var(--surface-muted)] p-4"
                >
                  <CheckCircle2 size={18} className="mt-1 text-[var(--primary)]" />
                  <p className="text-sm leading-7 text-[var(--text-soft)]">{document}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Stagger className="grid gap-6">
            {supportCards.map((card) => (
              <IconCard
                key={card.title}
                icon={card.icon}
                title={card.title}
                description={card.description}
              />
            ))}
            <StaggerItem className="hero-panel p-6 sm:p-7">
              <div className="pill-badge">Parent note</div>
              <p className="mt-5 text-sm leading-7 text-[var(--text-soft)]">
                Bring original records for verification and keep recent
                photographs ready. Our team will share a preparation checklist
                in advance so you can arrive without guesswork.
              </p>
              <button type="button" className="btn-secondary mt-6">
                Download admission guide
              </button>
            </StaggerItem>
          </Stagger>
        </div>
      </Section>

      <Section>
        <div className="surface-card-strong overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Fee structure"
              title="Transparent investment in a premium school experience."
              description="Sample fee bands are shown here to help families plan confidently. Detailed payment guidance is shared during admission confirmation."
            />
            <button type="button" className="btn-secondary">
              Download fee policy
            </button>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-[var(--border)] text-sm uppercase tracking-[0.18em] text-[var(--text-soft)]">
                  <th className="px-4 py-4 font-semibold">Academic level</th>
                  <th className="px-4 py-4 font-semibold">Annual fee</th>
                  <th className="px-4 py-4 font-semibold">Admission fee</th>
                  <th className="px-4 py-4 font-semibold">Caution deposit</th>
                </tr>
              </thead>
              <tbody>
                {feeRows.map((row) => (
                  <tr
                    key={row.level}
                    className="border-b border-[rgba(120,151,214,0.12)] last:border-b-0"
                  >
                    <td className="px-4 py-5 text-base font-semibold">{row.level}</td>
                    <td className="px-4 py-5 text-sm text-[var(--text-soft)]">{row.annual}</td>
                    <td className="px-4 py-5 text-sm text-[var(--text-soft)]">{row.admission}</td>
                    <td className="px-4 py-5 text-sm text-[var(--text-soft)]">{row.caution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="hero-panel p-8 sm:p-10">
            <span className="eyebrow">Need support?</span>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)] font-semibold tracking-[-0.05em]">
              Start with a simple inquiry and we will guide the rest.
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--text-soft)]">
              Families can ask questions about age criteria, schedules, fee
              bands, subject pathways, or campus visits. We respond with the
              clarity you would expect from a premium institution.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="surface-card-strong p-8 sm:p-10">
            <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="label-text" htmlFor="studentName">
                  Student name
                </label>
                <input
                  id="studentName"
                  name="studentName"
                  value={form.studentName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Student full name"
                  required
                />
              </div>

              <div>
                <label className="label-text" htmlFor="classLevel">
                  Target class
                </label>
                <select
                  id="classLevel"
                  name="classLevel"
                  value={form.classLevel}
                  onChange={handleChange}
                  className="select-field"
                >
                  <option>Nursery</option>
                  <option>Grade 1</option>
                  <option>Grade 5</option>
                  <option>Grade 9</option>
                </select>
              </div>

              <div>
                <label className="label-text" htmlFor="parentName">
                  Parent or guardian
                </label>
                <input
                  id="parentName"
                  name="parentName"
                  value={form.parentName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Parent full name"
                  required
                />
              </div>

              <div>
                <label className="label-text" htmlFor="phone">
                  Contact number
                </label>
                <input
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="+91 00000 00000"
                  required
                />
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
                  className="textarea-field min-h-32"
                  placeholder="Tell us what you would like help with."
                />
              </div>

              <button type="submit" className="btn-primary md:col-span-2">
                Submit inquiry
                <Send size={16} />
              </button>
            </form>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
