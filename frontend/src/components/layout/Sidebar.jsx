import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  NotebookPen,
  CalendarDays,
  FileText,
  LogOut,
  X,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../common/Logo";
import { logoutUser } from "../../services/authService";
import toast from "react-hot-toast";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Subjects", icon: BookOpen, path: "/subjects" },
  { name: "Tasks", icon: CheckSquare, path: "/tasks" },
  { name: "Study Sessions", icon: NotebookPen, path: "/study-sessions" },
  { name: "Exams", icon: CalendarDays, path: "/exams" },
  { name: "Notes", icon: FileText, path: "/notes" },
];

function NavItems({ onNavigate }) {
  return (
    <nav className="sidebar-nav">
      {menu.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={onNavigate}
            className={({ isActive }) => `sidebar-link ${isActive ? "sidebar-link-active" : ""}`}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span layoutId="sidebar-active-indicator" className="sidebar-indicator" />
                )}
                <Icon size={19} strokeWidth={isActive ? 2.4 : 2} />
                <span>{item.name}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

function useLogout() {
  const navigate = useNavigate();
  return async () => {
    try {
      await logoutUser();
      localStorage.removeItem("token");
      toast.success("Logged out successfully");
      navigate("/login");
    } catch {
      toast.error("Logout failed");
    }
  };
}

function Sidebar({ mobileOpen, onCloseMobile }) {
  const handleLogout = useLogout();

  return (
    <>
      {/* Desktop sidebar — always exactly 280px, part of the grid, never overlaps content */}
      <aside className="sidebar sidebar-desktop">
        <div className="sidebar-header">
          <Logo dark />
        </div>

        <NavItems />

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="sidebar-logout">
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile drawer — overlay only, does not participate in the grid */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="sidebar-scrim"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="sidebar sidebar-mobile"
            >
              <div className="sidebar-header sidebar-header-mobile">
                <Logo dark />
                <button onClick={onCloseMobile} className="sidebar-close">
                  <X size={18} />
                </button>
              </div>

              <NavItems onNavigate={onCloseMobile} />

              <div className="sidebar-footer">
                <button onClick={handleLogout} className="sidebar-logout">
                  <LogOut size={19} />
                  <span>Logout</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
