import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  MessageSquare,
  FileText,
  UserCircle,
  BarChart3,
} from "lucide-react";

import useAuth from "@/hooks/useAuth";

const menuItems = {
  EMPLOYEE: [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Team",
      path: "/team",
      icon: Users,
    },
    {
      title: "Feedback History",
      path: "/feedback/history",
      icon: MessageSquare,
    },
    {
      title: "Profile",
      path: "/profile",
      icon: UserCircle,
    },
  ],

  HR: [
    {
      title: "Dashboard",
      path: "/hr",
      icon: LayoutDashboard,
    },
    {
      title: "Submitted Feedback",
      path: "/hr/feedbacks",
      icon: FileText,
    },
    {
      title: "Profile",
      path: "/profile",
      icon: UserCircle,
    },
  ],
};

export default function AppSidebar({ open }) {
  const { employee } = useAuth();

  const role = employee?.role;

  return (
    <aside
      className={`
        fixed
        top-[80px]
        left-0
        z-40
        h-[calc(100vh-80px)]
        w-72
        bg-white
        border-r
        shadow-sm
        transition-transform
        duration-300

        ${open ? "translate-x-0" : "-translate-x-full"}

      `}
    >
      <div
        className="
          p-5
          space-y-2
        "
      >
        {(menuItems[role] || []).map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-medium
                  transition-all
                  duration-300


                  ${
                    isActive
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-black hover:text-white"
                  }

                  `
              }
            >
              <Icon size={20} />

              {item.title}
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
}
