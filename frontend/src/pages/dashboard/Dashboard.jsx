import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  CalendarDays,
  Target,
  NotebookPen,
  ClipboardList,
  FileText,
  TrendingUp,
} from "lucide-react";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

import DashboardLayout from "../../components/layout/DashboardLayout";
import { CardGridSkeleton } from "../../components/common/Skeleton";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";
import { getDashboard } from "../../services/dashboardService";

const cardTheme = [
  { icon: BookOpen, from: "from-emerald-500", to: "to-teal-500" },
  { icon: CheckCircle2, from: "from-emerald-500", to: "to-green-500" },
  { icon: Target, from: "from-teal-500", to: "to-emerald-600" },
  { icon: Clock3, from: "from-amber-500", to: "to-orange-500" },
  { icon: CalendarDays, from: "from-emerald-600", to: "to-teal-600" },
  { icon: NotebookPen, from: "from-green-500", to: "to-emerald-500" },
];

function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await getDashboard();
      setData(res.data);
    } catch {
      setError(true);
      toast.error("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <CardGridSkeleton count={6} />
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout>
        <ErrorState onRetry={fetchDashboard} />
      </DashboardLayout>
    );
  }

  const { stats, upcomingExams, recentTasks, recentNotes, recentSessions } = data;

  const completionRate =
    stats.totalTasks > 0
      ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
      : 0;

  const cards = [
    { title: "Subjects", value: stats.totalSubjects, trend: "active this term" },
    { title: "Tasks", value: stats.totalTasks, trend: "total tracked" },
    { title: "Completed", value: stats.completedTasks, trend: `${completionRate}% of total` },
    { title: "Pending", value: stats.pendingTasks, trend: "need attention" },
    { title: "Sessions", value: stats.totalSessions, trend: "logged so far" },
    { title: "Study Hours", value: stats.totalStudyHours, trend: "hours invested" },
  ].map((card, i) => ({ ...card, ...cardTheme[i] }));

  return (
    <DashboardLayout>
      {/* Section 2 — stat cards */}
      <div className="dashboard-stats">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="stat-card"
            >
              <div className={`stat-card-icon bg-gradient-to-br ${card.from} ${card.to}`}>
                <Icon size={20} />
              </div>

              <p className="stat-card-label">{card.title}</p>
              <h2 className="stat-card-value">{card.value}</h2>

              <p className="stat-card-trend">
                <TrendingUp size={12} className="text-primary" />
                {card.trend}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Section 3 — recent activity widgets */}
      <div className="dashboard-widgets">
        <ListPanel
          title="Recent Tasks"
          icon={ClipboardList}
          items={recentTasks}
          emptyText="No recent tasks"
          renderItem={(task) => (
            <>
              <p className="widget-list-item-title">{task.title}</p>
              <p className="widget-list-item-meta">{task.subject?.name}</p>
            </>
          )}
        />

        <ListPanel
          title="Upcoming Exams"
          icon={CalendarDays}
          items={upcomingExams}
          emptyText="No upcoming exams"
          renderItem={(exam) => (
            <>
              <p className="widget-list-item-title">{exam.examName}</p>
              <p className="widget-list-item-meta">{exam.subject?.name}</p>
            </>
          )}
        />

        <ListPanel
          title="Study Sessions"
          icon={NotebookPen}
          items={recentSessions}
          emptyText="No study sessions yet"
          renderItem={(session) => (
            <>
              <p className="widget-list-item-title">{session.topic}</p>
              <p className="widget-list-item-meta">
                {session.subject?.name} · {session.duration} min
              </p>
            </>
          )}
        />

        <ListPanel
          title="Notes"
          icon={FileText}
          items={recentNotes}
          emptyText="No recent notes"
          renderItem={(note) => (
            <>
              <p className="widget-list-item-title">{note.title}</p>
              <p className="widget-list-item-meta">{note.subject?.name}</p>
            </>
          )}
        />
      </div>

      
    </DashboardLayout>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="mini-stat">
      <p className="mini-stat-value">{value}</p>
      <p className="mini-stat-label">{label}</p>
    </div>
  );
}

function ListPanel({ title, icon: Icon, items, emptyText, renderItem }) {
  return (
    <div className="widget-panel">
      <div className="widget-panel-header">
        <Icon size={16} className="text-ink-400" />
        <h3>{title}</h3>
      </div>

      {items?.length ? (
        <div className="widget-list">
          {items.map((item) => (
            <div key={item._id} className="widget-list-item">
              {renderItem(item)}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon={Icon} title={emptyText} />
      )}
    </div>
  );
}

export default Dashboard;
