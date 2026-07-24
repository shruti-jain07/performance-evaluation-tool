import { useState } from "react";
import { Outlet } from "react-router-dom";

import AppNavbar from "@/components/layout/AppNavbar";
import AppSidebar from "@/components/layout/AppSidebar";

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="
        min-h-screen
        bg-muted/40
      "
    >
      <AppNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div
        className="
          flex
        "
      >
        <AppSidebar open={sidebarOpen} />

        <main
          className={`
    flex-1
    p-6
    transition-all
    duration-300
    ${sidebarOpen ? "ml-72" : "ml-0"}
  `}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
