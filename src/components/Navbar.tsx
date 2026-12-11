import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Instagram, Menu, X } from "lucide-react";
import logo from "@/assets/morph-haus-logo.png";

const navItems = ["Home", "About", "Services", "Contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    const target = id.toLowerCase();
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-24 py-4">
        <button onClick={() => scrollTo("home")}>
          <img src={logo} alt="Morph Haus" className="h-8 md:h-10" />
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="font-body text-xs uppercase tracking-[0.2em] text-foreground hover:text-accent transition-colors"
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              navigate("/testimonials");
            }}
            className="font-body text-xs uppercase tracking-[0.2em] text-foreground hover:text-accent transition-colors"
          >
            Testimonials
          </button>
          <Button asChild variant="sage" size="lg">
            <a href="https://app.acuityscheduling.com/schedule/43920a3f" target="_blank" rel="noopener noreferrer">
              Book Appointment
            </a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-6 flex flex-col gap-4">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="font-body text-sm uppercase tracking-[0.2em] text-foreground text-left py-2"
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              navigate("/testimonials");
            }}
            className="font-body text-sm uppercase tracking-[0.2em] text-foreground text-left py-2"
          >
            Testimonials
          </button>
          <Button asChild variant="sage">
            <a href="https://app.acuityscheduling.com/schedule/43920a3f" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
              Book Appointment
            </a>
          </Button>
          <a
            href="https://www.instagram.com/morphhaus_au/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Morph Haus on Instagram"
            className="flex items-center gap-2 py-2 font-body text-sm uppercase tracking-[0.2em] text-foreground"
          >
            <Instagram size={16} strokeWidth={1.5} />
            @morphhaus_au
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
