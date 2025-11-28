import { Heart, Sparkles } from "lucide-react";
import { useEffect } from "react";

export const Footer = () => {
  useEffect(() => {
    // Console easter egg for PatrickK's signature
    console.log(
      '%c⚡ Forged by PatrickK ⚡',
      'color: #7B0001; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #7B0001;'
    );
  }, []);

  return (
    <footer className="border-t border-border mt-20">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left side - Branding */}
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-cinzel text-sm text-foreground">
              MovyManic Media Sanctuary
            </span>
          </div>

          {/* Center - Signature */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-inter">
            <span>Forged with</span>
            <Heart className="h-4 w-4 text-primary animate-pulse" />
            <span>by</span>
            <span className="text-primary font-semibold">PatrickK</span>
          </div>

          {/* Right side - Year */}
          <div className="text-sm text-muted-foreground font-inter">
            © {new Date().getFullYear()} All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
};
