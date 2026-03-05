import React, { useCallback, useMemo } from "react";
import {
  ChartBarIcon,
  FolderOpenIcon,
  DocumentTextIcon,
  TrophyIcon,
  BellIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";

import { Icon } from "./SharedUI";

const SidebarNavigation = React.memo(({ current, onNav, user }) => {
  const navItems = useMemo(
    () => [
      { name: "Dashboard", key: "dashboard", icon: ChartBarIcon },
      { name: "Documents", key: "documents", icon: DocumentTextIcon },
      { name: "Projects", key: "projects", icon: FolderOpenIcon },
      { name: "Achievements", key: "achievements", icon: TrophyIcon },
      {
        name: "Notifications",
        key: "notifications",
        icon: BellIcon,
        count: user?.notifications?.filter((n) => !n.read).length || 0,
      },
      { name: "Settings", key: "settings", icon: Cog6ToothIcon },
    ],
    [user]
  );

  const handleNavItemClick = useCallback(
    (key) => {
      if (onNav) onNav(key);
    },
    [onNav]
  );

  return (
    <aside className="bg-black text-zinc-200 w-64 flex flex-col border-r border-zinc-800 h-screen sticky top-0">

      {/* Logo / Brand */}
      <div className="px-6 py-6 border-b border-zinc-800">
        <h1 className="text-xl font-bold font-outfit tracking-wide">
          OpenWrite
        </h1>
        {user && (
          <p className="text-xs text-zinc-500 mt-1">
            {user.fullName}
          </p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = current === item.key;

          return (
            <button
              key={item.key}
              onClick={() => handleNavItemClick(item.key)}
              className={`
                relative w-full flex items-center gap-3 px-4 py-3 rounded-xl
                text-sm font-medium transition-all duration-200
                ${
                  isActive
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }
              `}
            >
              {/* Active Indicator */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 bg-white rounded-r-full" />
              )}

              <Icon
                component={item.icon}
                className={`w-5 h-5 ${
                  isActive ? "text-white" : "text-zinc-500"
                }`}
              />

              <span>{item.name}</span>

              {item.count > 0 && item.key === "notifications" && (
                <span className="ml-auto bg-white text-black text-xs font-semibold px-2 py-0.5 rounded-full">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Section */}
      <div className="px-6 py-4 border-t border-zinc-800 text-xs text-zinc-600">
        © {new Date().getFullYear()} OpenWrite
      </div>
    </aside>
  );
});

export default SidebarNavigation;
