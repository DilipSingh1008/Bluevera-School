import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks } from "../data/siteContent";

const MotionDiv = motion.div;

const linkBaseClass = ({ isActive }) =>
  `nav-link px-4 py-2 text-sm font-semibold ${isActive ? "nav-link-active" : "text-[var(--text)]"}`.trim();

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileMenu, setMobileMenu] = useState({ open: false, path: pathname });
  const [scrolled, setScrolled] = useState(false);
  const isOpen = mobileMenu.open && mobileMenu.path === pathname;

  const closeMenu = () => setMobileMenu({ open: false, path: pathname });

  const toggleMenu = () =>
    setMobileMenu((current) =>
      current.open && current.path === pathname
        ? { open: false, path: pathname }
        : { open: true, path: pathname },
    );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = isOpen ? "hidden" : originalOverflow;

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <div className="section-frame">
          <div
            className={`nav-shell flex items-center justify-between gap-4 px-4 py-2.5 sm:px-6 transition-all duration-300 ${
              scrolled
                ? "border-white/70 bg-white/88 shadow-[0_22px_48px_rgba(26,65,132,0.14)]"
                : "border-[rgba(121,159,229,0.22)] bg-white/78"
            }`}
          >
            <Link to="/" className="group flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#195bff,#0d42b3)] text-sm font-bold tracking-[0.16em] text-white shadow-[0_18px_28px_rgba(25,91,255,0.24)] transition duration-300 group-hover:scale-105 group-hover:shadow-[0_22px_34px_rgba(25,91,255,0.28)]">
                MGS
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold tracking-[0.16em] text-[var(--primary)] transition duration-300 group-hover:tracking-[0.18em]">
                  Bluevera school
                </div>
                <div className="truncate text-xs text-[var(--text-soft)]">
                  Modern learning
                </div>
              </div>
            </Link>

            <nav className="hidden items-center gap-2 lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={linkBaseClass}
                  end={link.path === "/"}
                >
                  {({ isActive }) => (
                    <span className="relative">
                      {link.name}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[var(--primary)]"
                        />
                      ) : null}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <Link
                to="/portal"
                className="btn-ghost px-3 text-xs whitespace-nowrap"
              >
                Student Login
              </Link>

              <Link
                to="/contact"
                className="btn-primary text-[11px] px-3 py-1.5 flex items-center gap-1 rounded-lg leading-none whitespace-nowrap"
              >
                Book a Visit
              </Link>
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-white/80 text-[var(--text)] shadow-[0_12px_24px_rgba(36,71,141,0.08)] transition hover:border-[rgba(25,91,255,0.24)] hover:text-[var(--primary)] lg:hidden"
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
            >
              <MotionDiv
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={{ duration: 0.25 }}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </MotionDiv>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <>
            <MotionDiv
              className="fixed inset-0 z-40 bg-[rgba(8,19,44,0.36)] backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            <MotionDiv
              className="fixed top-0 right-0 z-50 flex h-full w-[86%] max-w-sm flex-col overflow-hidden border-l border-[rgba(121,159,229,0.22)] bg-[linear-gradient(180deg,#ffffff,#f5f9ff)] p-6 shadow-[0_24px_60px_rgba(24,58,124,0.2)]"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.03em]">
                    Menu
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-soft)]">
                    Explore every major section of the site.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-white shadow-sm"
                  aria-label="Close navigation menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {navLinks.map((link, index) => (
                  <MotionDiv
                    key={link.path}
                    initial={{ opacity: 0, x: 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-2xl border p-4 text-base font-semibold transition ${
                          isActive
                            ? "border-[rgba(25,91,255,0.2)] bg-[var(--primary-soft)] text-[var(--primary)]"
                            : "border-[rgba(121,159,229,0.18)] bg-white/90 text-[var(--text)] hover:border-[rgba(25,91,255,0.24)] hover:bg-[var(--surface-muted)]"
                        }`
                      }
                    >
                      <span>{link.name}</span>
                      <ArrowRight size={18} />
                    </NavLink>
                  </MotionDiv>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <Link
                  to="/portal"
                  onClick={closeMenu}
                  className="btn-secondary w-full"
                >
                  Student Login
                </Link>
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="btn-primary w-full"
                >
                  Contact Admissions
                </Link>
              </div>
            </MotionDiv>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
