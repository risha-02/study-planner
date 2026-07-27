import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

// App shell: CSS Grid, sidebar column fixed at 280px, content takes the rest.
// On small screens the sidebar collapses out of the grid entirely and
// becomes an off-canvas drawer, so it can never overlap content.
function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="app-content">
        <Navbar onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="app-main">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
