import { useState, useRef, useEffect } from "react";
import {
  Bell,
  LogOut,
  Settings,
  Menu,
  Plus,
  BookOpen,
  CheckSquare,
  NotebookPen,
  ChevronDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const quickActions = [
  { label: "Add Task", icon: CheckSquare, path: "/tasks" },
  { label: "Add Subject", icon: BookOpen, path: "/subjects" },
  { label: "Log Study Session", icon: NotebookPen, path: "/study-sessions" },
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function Navbar({ onOpenMobileMenu }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const quickRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
      if (quickRef.current && !quickRef.current.contains(e.target)) setShowQuickActions(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      localStorage.removeItem("token");
      toast.success("Logged out successfully");
      navigate("/login");
    } catch {
      toast.error("Logout failed");
    }
  };

  const firstName = user?.name?.split(" ")[0] || "there";
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="app-header">
      <button onClick={onOpenMobileMenu} className="header-menu-btn">
        <Menu size={19} />
      </button>

      <div className="header-greeting">
        <h2>{greeting()}, {firstName} 👋</h2>
        <p>Here's your study overview for today · {today}</p>
      </div>

      <div className="header-actions">
        <div className="header-quick" ref={quickRef}>
          <button onClick={() => setShowQuickActions((v) => !v)} className="header-quick-btn">
            <Plus size={16} />
            <span>Quick Actions</span>
            <ChevronDown size={14} className={showQuickActions ? "rotate-180" : ""} style={{ transition: "transform 0.2s" }} />
          </button>

          {showQuickActions && (
            <div className="header-menu">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    onClick={() => {
                      setShowQuickActions(false);
                      navigate(action.path);
                    }}
                    className="header-menu-item"
                  >
                    <Icon size={16} className="text-primary" />
                    {action.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="header-icon-group" ref={notifRef}>
          <button
            onClick={() => {
              setShowNotifications((v) => !v);
              setShowProfile(false);
            }}
            className="header-icon-btn"
          >
            <Bell size={18} />
            <span className="header-icon-dot" />
          </button>

          {showNotifications && (
            <div className="header-menu header-menu-wide">
              <div className="header-menu-title">Notifications</div>
              <div className="header-menu-list">
                <NotifItem emoji="📚" text="Complete your pending tasks" meta="Today" />
                <NotifItem emoji="📅" text="Upcoming exams will appear here" meta="Stay prepared" />
                <NotifItem emoji="📝" text="Recently added notes" meta="Check your notes section" />
              </div>
            </div>
          )}
        </div>

        <button className="header-icon-btn">
          <Settings size={18} />
        </button>

        <div className="header-icon-group" ref={profileRef}>
          <button
            onClick={() => {
              setShowProfile((v) => !v);
              setShowNotifications(false);
            }}
            className="header-avatar-btn"
          >
            <div className="header-avatar">{(user?.name?.[0] || "?").toUpperCase()}</div>
          </button>

          {showProfile && (
            <div className="header-menu">
              <div className="header-menu-title">
                <p className="header-menu-name">{user?.name || "My Account"}</p>
                <p className="header-menu-email">{user?.email || "StudyFlow"}</p>
              </div>

              <button className="header-menu-item">
                <Settings size={16} />
                Settings
              </button>

              <button onClick={handleLogout} className="header-menu-item header-menu-item-danger">
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function NotifItem({ emoji, text, meta }) {
  return (
    <div className="header-notif-item">
      <p><span>{emoji}</span> {text}</p>
      <span className="header-notif-meta">{meta}</span>
    </div>
  );
}

export default Navbar;
