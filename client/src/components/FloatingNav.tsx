import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavItem {
  label: string;
  href: string;
}

interface NavGroup {
  label: string;
  href?: string;
  submenu?: NavItem[];
}

const navItems: NavGroup[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Journey", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  {
    label: "More",
    submenu: [
      { label: "Skills", href: "#skills" },
      { label: "Achievements", href: "#achievements" },
      { label: "Certifications", href: "#certifications" },
    ],
  },
  { label: "Contact", href: "#contact" },
];

export function FloatingNav() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = document.querySelectorAll("section[id]");
      let currentSection = "home";

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= 150) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle smooth scroll navigation
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  // Desktop Floating Dock
  return (
    <>
      {/* Desktop Navigation - Floating Dock */}
      <nav className="hidden md:fixed md:top-8 md:left-1/2 md:transform md:-translate-x-1/2 md:z-50 md:flex">
        <div
          className={`flex items-center gap-1 px-6 py-3 rounded-full transition-all duration-300 ${
            isScrolled
              ? "bg-background/80 backdrop-blur-md border border-border/50 shadow-lg shadow-primary/10"
              : "bg-background/40 backdrop-blur-sm border border-border/30"
          }`}
        >
          {/* Logo */}
          <div className="mr-4 font-bold text-lg text-primary">KP</div>

          {/* Navigation Items */}
          {navItems.map((item) => (
            <div key={item.label}>
              {item.submenu ? (
                // Dropdown Menu
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-sm font-medium text-foreground/80 hover:text-foreground flex items-center gap-1"
                    >
                      {item.label}
                      <ChevronDown className="w-3 h-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center" className="w-40">
                    {item.submenu.map((subitem) => (
                      <DropdownMenuItem
                        key={subitem.label}
                        onClick={() => handleNavClick(subitem.href)}
                        className="cursor-pointer"
                      >
                        {subitem.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                // Regular Nav Item
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavClick(item.href!)}
                  className={`text-sm font-medium transition-all ${
                    activeSection === item.href?.slice(1)
                      ? "text-primary border-b-2 border-primary"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Button>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation - Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-4">
          {/* Logo */}
          <div className="font-bold text-lg text-primary">KP</div>

          {/* Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-foreground"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border/50 animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col p-4 space-y-2 max-h-[calc(100vh-80px)] overflow-y-auto">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.submenu ? (
                    <>
                      <div className="text-sm font-semibold text-foreground/60 px-3 py-2">
                        {item.label}
                      </div>
                      {item.submenu.map((subitem) => (
                        <Button
                          key={subitem.label}
                          variant="ghost"
                          size="sm"
                          onClick={() => handleNavClick(subitem.href)}
                          className="w-full justify-start text-foreground/80 hover:text-foreground"
                        >
                          {subitem.label}
                        </Button>
                      ))}
                    </>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleNavClick(item.href!)}
                      className={`w-full justify-start ${
                        activeSection === item.href?.slice(1)
                          ? "text-primary font-semibold"
                          : "text-foreground/80 hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu Spacer */}
      <div className="md:hidden h-16" />
    </>
  );
}
