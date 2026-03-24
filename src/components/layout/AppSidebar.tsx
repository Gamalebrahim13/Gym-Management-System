import { useAuth } from "@/context/AuthContext";
import { useLocation, Link } from "react-router-dom";
import { LayoutDashboard, Users, Dumbbell, CreditCard, CalendarDays, Brain, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const AppSidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard", roles: ["admin", "trainer", "member"] },
    { label: "Members", icon: Users, path: "/members", roles: ["admin"] },
    { label: "Trainers", icon: Dumbbell, path: "/trainers", roles: ["admin"] },
    { label: "Subscriptions", icon: CreditCard, path: "/subscriptions", roles: ["admin", "member"] },
    { label: "Classes", icon: CalendarDays, path: "/classes", roles: ["admin", "trainer", "member"] },
    { label: "Fitness AI", icon: Brain, path: "/fitness", roles: ["admin", "trainer", "member"] },
  ];

  const filtered = navItems.filter((item) => user && item.roles.includes(user.role));

  return (
    <aside className={cn(
      "h-screen sticky top-0 flex flex-col border-r border-border bg-sidebar transition-all duration-300 z-30",
      collapsed ? "w-[68px]" : "w-64"
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <Dumbbell className="w-5 h-5 text-primary-foreground" />
        </div>
        {!collapsed && <span className="font-display font-bold text-lg text-foreground">GymPro</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {filtered.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={active ? "nav-item-active" : "nav-item"}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-border space-y-2">
        {!collapsed && user && (
          <div className="px-3 py-2">
            <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
          </div>
        )}
        <button onClick={logout} className="nav-item w-full text-destructive hover:text-destructive" title="Logout">
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
        <button onClick={() => setCollapsed(!collapsed)} className="nav-item w-full justify-center" title="Toggle sidebar">
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;
