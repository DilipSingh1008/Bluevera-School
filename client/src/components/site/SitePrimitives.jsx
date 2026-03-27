import { motion } from "framer-motion";
import { createElement } from "react";
import { Link } from "react-router-dom";

const easing = [0.16, 1, 0.3, 1];
const MotionDiv = motion.div;
const fadeInUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: easing },
  },
};
const staggerParent = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function Section({ id, className = "", contentClassName = "", children }) {
  return (
    <section id={id} className={`section-shell ${className}`.trim()}>
      <div className={`section-frame ${contentClassName}`.trim()}>{children}</div>
    </section>
  );
}

export function Reveal({ className = "", delay = 0, children, ...props }) {
  return (
    <MotionDiv
      className={className}
      initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: easing }}
      {...props}
    >
      {children}
    </MotionDiv>
  );
}

export function Stagger({ className = "", children, ...props }) {
  return (
    <MotionDiv
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      {...props}
    >
      {children}
    </MotionDiv>
  );
}

export function StaggerItem({ className = "", children, ...props }) {
  return (
    <MotionDiv className={className} variants={fadeInUp} {...props}>
      {children}
    </MotionDiv>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action = null,
  className = "",
}) {
  const alignment =
    align === "center"
      ? "items-center text-center mx-auto"
      : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignment} ${className}`.trim()}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="section-title max-w-3xl">{title}</h2>
      {description ? <p className="section-copy max-w-2xl">{description}</p> : null}
      {action}
    </div>
  );
}

export function ButtonLink({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const buttonClass =
    variant === "secondary"
      ? "btn-secondary"
      : variant === "ghost"
        ? "btn-ghost"
        : "btn-primary";

  const classes = `${buttonClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}

export function IconCard({
  icon,
  title,
  description,
  tone = "blue",
  footer = null,
  className = "",
}) {
  const toneClasses = {
    blue: "bg-[var(--primary-soft)] text-[var(--primary)]",
    slate: "bg-[#edf4ff] text-[#27477f]",
    soft: "bg-[#eef7ff] text-[#3370e6]",
  };

  return (
    <StaggerItem
      className={`surface-card lift-card group h-full p-6 sm:p-7 ${className}`.trim()}
      whileHover={{ y: -8, scale: 1.012 }}
      transition={{ duration: 0.28, ease: easing }}
    >
      <div
        className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 group-hover:-rotate-3 ${toneClasses[tone] ?? toneClasses.blue}`}
      >
        {createElement(icon, { size: 22 })}
      </div>
      <h3 className="mb-3 text-xl font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-[var(--primary)]">
        {title}
      </h3>
      <p className="section-copy">{description}</p>
      {footer ? (
        <div className="mt-6 border-t border-[rgba(92,136,224,0.14)] pt-6">
          {footer}
        </div>
      ) : null}
    </StaggerItem>
  );
}

export function MetricCard({ value, label, detail, className = "" }) {
  return (
    <MotionDiv
      className={`surface-card lift-card group overflow-hidden p-5 sm:p-6 ${className}`.trim()}
      whileHover={{ y: -7, scale: 1.012 }}
      transition={{ duration: 0.28, ease: easing }}
    >
      <div className="h-1 w-14 rounded-full bg-[linear-gradient(135deg,#195bff,#74a8ff)] transition-all duration-300 group-hover:w-24" />
      <div className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-[var(--text)] sm:text-4xl">
        {value}
      </div>
      <div className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
        {label}
      </div>
      {detail ? <p className="mt-3 text-sm text-[var(--text-soft)]">{detail}</p> : null}
    </MotionDiv>
  );
}
