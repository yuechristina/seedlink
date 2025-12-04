import { Home, Search, Calendar, MessageCircle, User } from "lucide-react";
import { NavLink } from "@/components/NavLink";

export const BottomNav = () => {
  const navItems = [
    { icon: Home, label: "Home", path: "/home" },
    { icon: Search, label: "Explore", path: "/explore" },
    { icon: Calendar, label: "Schedule", path: "/schedule" },
    { icon: MessageCircle, label: "Messages", path: "/messages" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 safe-bottom">
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-2">
        {navItems.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={path}
            to={path}
            className="flex items-center justify-center p-3 rounded-xl transition-colors"
            activeClassName="bg-secondary text-foreground"
          >
            {({ isActive }) => (
              <Icon className={`w-6 h-6 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
