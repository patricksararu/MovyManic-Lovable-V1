import { Film, Sparkles, Archive, User } from "lucide-react";
import { NavLink } from "@/components/NavLink";

export const Navigation = () => {
  const navItems = [
    { to: "/", label: "Home", icon: Sparkles },
    { to: "/discovery", label: "Discovery Zone", icon: Archive },
    { to: "/sorcerer", label: "The Sorcerer", icon: Film },
    { to: "/profile", label: "Curator Profile", icon: User },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-lg blur-sm opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <Sparkles className="h-8 w-8 text-primary relative" />
            </div>
            <span className="text-2xl font-cinzel font-bold text-glow">
              MovyManic
            </span>
          </NavLink>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-inter text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-card/50 transition-all duration-300"
                activeClassName="text-primary bg-card glow"
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden md:inline">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
