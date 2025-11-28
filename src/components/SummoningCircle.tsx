import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export const SummoningCircle = () => {
  const [query, setQuery] = useState("");

  const handleSummon = (e: React.FormEvent) => {
    e.preventDefault();
    // This will connect to backend search functionality later
    console.log("Summoning:", query);
  };

  return (
    <form onSubmit={handleSummon} className="relative w-full max-w-2xl mx-auto">
      <div className="relative group">
        {/* Glowing border effect on focus */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-primary rounded-xl opacity-30 group-hover:opacity-50 blur transition duration-500 animate-glow-pulse"></div>
        
        {/* Main search container with glassmorphism */}
        <div className="relative glass rounded-xl p-1">
          <div className="flex items-center gap-3 px-4 py-3">
            <Search className="h-5 w-5 text-primary animate-pulse" />
            <Input
              type="text"
              placeholder="Summon your desired media..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent border-0 text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 font-inter"
            />
          </div>
        </div>
      </div>
      
      {/* Mystical hint text */}
      <p className="text-center text-xs text-muted-foreground mt-3 font-inter">
        Enter your query and press <kbd className="px-2 py-1 bg-card rounded text-primary">Enter</kbd> to begin the summoning
      </p>
    </form>
  );
};
