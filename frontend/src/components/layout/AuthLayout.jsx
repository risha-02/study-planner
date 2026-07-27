import { BookOpen, CalendarDays, ChartColumn, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Logo from "../common/Logo";
import SectionHeading from "../common/SectionHeading";
import AuthIllustration from "../common/AuthIllustration";

function AuthLayout({ children }) {
  return (
    <div className="auth-shell">
      {/* LEFT — illustration, gradient shapes, floating cards, headline, feature list */}
      <div className="auth-illustration">
        <div className="deco-shape" style={{ left: "-12%", top: "-14%", width: 420, height: 420, background: "rgba(16,185,129,0.22)" }} />
        <div className="deco-shape" style={{ right: "-16%", bottom: "-10%", width: 360, height: 360, background: "rgba(52,211,153,0.20)" }} />
        <div className="deco-shape" style={{ left: "38%", top: "42%", width: 260, height: 260, background: "rgba(5,150,105,0.14)" }} />

        <div className="auth-illustration-inner">
          <Logo />

          <div className="auth-headline">
            <SectionHeading
              title="Your Academic Workspace"
              subtitle="Manage your subjects, plan study sessions, organize notes, and stay ahead of exams — all in one focused, beautifully simple workspace."
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="auth-illustration-art-wrap"
          >
            <AuthIllustration />
          </motion.div>

          <div className="auth-feature-list">
            <Feature icon={CheckCircle2} title="Daily Task Planner" text="Stay focused with priorities and deadlines." />
            <Feature icon={BookOpen} title="Smart Subject Manager" text="Keep everything organized semester-wise." />
            <Feature icon={CalendarDays} title="Exam Timeline" text="Track every upcoming exam effortlessly." />
            <Feature icon={ChartColumn} title="Visual Analytics" text="Measure your learning progress every week." />
          </div>
        </div>
      </div>

      {/* RIGHT — centered glass login card, fixed 460px */}
      <div className="auth-panel">
        <div className="auth-panel-logo">
          <Logo />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="auth-card-wrap"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <motion.div whileHover={{ x: 6 }} className="auth-feature">
      <div className="auth-feature-icon">
        <Icon className="text-primary" size={19} />
      </div>

      <div>
        <h3 className="auth-feature-title">{title}</h3>
        <p className="auth-feature-text">{text}</p>
      </div>
    </motion.div>
  );
}

export default AuthLayout;
