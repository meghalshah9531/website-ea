import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-background/90 backdrop-blur-md border-border/50 shadow-sm" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <div className="font-serif text-xl font-semibold tracking-tight text-primary">
          E.A. Associates
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <button onClick={() => scrollTo("about")} className="hover:text-primary transition-colors">About</button>
          <button onClick={() => scrollTo("services")} className="hover:text-primary transition-colors">Tax Services</button>
          <button onClick={() => scrollTo("education")} className="hover:text-primary transition-colors">Education</button>
        </nav>

        <div>
          <Button onClick={() => scrollTo("contact")} className="rounded-full px-6">
            Consultation
          </Button>
        </div>
      </div>
    </header>
  );
}
