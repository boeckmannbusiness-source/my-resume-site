import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const isGamesActive = pathname === "/games" || pathname.startsWith("/games/");
  const isBlogActive = pathname === "/blog" || pathname.startsWith("/blog/");

  const navItems = [
    { label: t("nav.about"), href: "/#about" },
    { label: t("nav.experience"), href: "/#experience" },
    { label: t("nav.projects"), href: "/#projects" },
    { label: t("nav.games"), href: "/games", isActive: isGamesActive },
    { label: t("nav.skills"), href: "/#skills" },
    { label: t("nav.services"), href: "/#services" },
    { label: t("nav.education"), href: "/#education" },
    { label: t("nav.blog"), href: "/blog", isActive: isBlogActive },
    { label: t("nav.contact"), href: "/#contact" },
    { label: t("imprint.link"), href: "/imprint" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-6 py-4" aria-label="Main navigation">
        <div className="flex items-center justify-between">
          <a href="/" className="font-serif text-2xl font-semibold text-foreground">
            JB
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={item.isActive ? "page" : undefined}
                  className={cn(
                    "text-sm font-medium transition-colors link-underline",
                    item.isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <LanguageToggle />
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 lg:hidden">
            <LanguageToggle />
            <button
              className="text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <ul id="mobile-navigation" className="lg:hidden mt-4 pb-4 space-y-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={item.isActive ? "page" : undefined}
                  className={cn(
                    "block transition-colors",
                    item.isActive
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Header;
