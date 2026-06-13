import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, Heart } from "lucide-react";

// ============================================================================
// Navigation Routing Types & Structural Configuration
// ============================================================================

interface NavItem {
  name: string;
  path: string;
}

const navItems: NavItem[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Initiatives", path: "/initiatives" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

// ============================================================================
// Clean Architecture: Branding Logo Complex Block
// ============================================================================

function BrandLogo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 sm:gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl p-1 transition-all flex-shrink-0"
      aria-label="MAA SARDA SEVA Home"
    >
      {/* Container holding the application local public asset logo */}
      <div className="relative flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-white dark:bg-slate-900 p-1.5 shadow-md border border-slate-200/80 dark:border-slate-800/80 group-hover:border-blue-500/50 group-hover:shadow-blue-500/10 transition-all duration-500 ease-out overflow-hidden">
        <img
          src="/maa-sarda-logo.png"
          alt="Maa Sarda Seva Logo"
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
          onError={(e) => {
            // Self-healing safe layout handling if asset paths are broken
            e.currentTarget.style.display = 'none';
          }}
        />
        {/* Absolute interior hover radial highlight luster sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>

      {/* Corporate Identity Branding Label Grouping */}
      <div className="flex flex-col">
        <h1 className="text-base sm:text-lg md:text-xl font-black tracking-tight text-slate-950 dark:text-white leading-none font-sans transition-colors">
          MAA SARDA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 font-black">SEVA</span>
        </h1>
        <span className="text-[10px] sm:text-xs font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase leading-none mt-1 sm:mt-1.5">
          Charitable Trust
        </span>
      </div>
    </Link>
  );
}

// ============================================================================
// Core Application Smart Navigation Interface Component
// ============================================================================

export default function Header() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) return savedTheme === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  // Structural Interface DOM Theme Contrast Synchronization
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  // Window Passive Capture Scroll Position Listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Structural Side Drawer Scroll Capture Interceptor
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Primary Structural Layout Floating Header Wrapper */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${scrolled
          ? "bg-white/85 dark:bg-slate-950/80 backdrop-blur-xl shadow-2xl border-b border-slate-200/60 dark:border-slate-800/60 py-2 sm:py-2.5"
          : "bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 py-4 sm:py-5"
          }`}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* Left Hand: Corporate Identity Cluster Box */}
            <div className="flex-shrink-0">
              <BrandLogo />
            </div>

            {/* Middle Deck Area: Premium Floating Embedded Navigation Deck */}
            <nav className="hidden lg:flex items-center justify-center bg-slate-50/90 dark:bg-slate-900/40 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-800/30 shadow-inner relative backdrop-blur-sm gap-0.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative px-4 xl:px-5 py-2 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 group focus:outline-none ${isActive
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative z-10">{item.name}</span>

                      {/* Micro Geometric Radiant Underline Path Structure */}
                      {isActive ? (
                        <span className="absolute bottom-0 left-3 right-3 h-[3px] bg-gradient-to-r from-blue-600 via-purple-600 via-orange-500 to-amber-500 rounded-full shadow-lg shadow-blue-500/40" />
                      ) : (
                        <span className="absolute bottom-0 left-1/2 right-1/2 h-[2px] bg-blue-500/70 rounded-full opacity-0 group-hover:opacity-100 group-hover:left-3 group-hover:right-3 transition-all duration-300" />
                      )}

                      {/* Interactive pill background glow masking context */}
                      {!isActive && (
                        <span className="absolute inset-0 rounded-xl bg-slate-200/50 dark:bg-slate-800/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}

              {/* Structural divider separator context pill inside navigation card wrapper */}
              <span className="h-5 w-[1px] bg-slate-300 dark:bg-slate-700 mx-2" />

              {/* Seamlessly Nested High-Impact Donate CTA Trigger Button */}
              <NavLink
                to="/donate"
                className={({ isActive }) =>
                  `relative px-5 py-2 rounded-xl font-black text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-2 overflow-hidden shadow-md group ${isActive
                    ? "bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white shadow-orange-500/20"
                    : "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-0.5 active:translate-y-0"
                  }`
                }
              >
                <Heart className="w-3.5 h-3.5 fill-white/10 text-amber-300 group-hover:scale-110 transition-transform duration-300" />
                <span>Donate</span>
                {/* Embedded Linear Dynamic Light Sheen Shimmer Reflection */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
              </NavLink>
            </nav>

            {/* Right Hand Control Suite Deck */}
            <div className="flex items-center gap-2.5 sm:gap-3.5">

              {/* High Contrast Screen-Reader Theme Switch Action Trigger */}
              <button
                onClick={() => setIsDark(!isDark)}
                aria-label="Toggle structural light and dark display theme alignment"
                className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-amber-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 sm:w-5 h-5 text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.6)]" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-5 h-5 text-slate-600" />
                )}
              </button>

              {/* Secondary Volunteer System Link Access */}
              <Link
                to="/volunteer"
                className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 sm:px-5 sm:py-3 text-xs font-bold tracking-wider uppercase border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200"
              >
                Volunteer
              </Link>

              {/* Multi-Breakpoint Responsive Drawer Mobile Menu Toggle Switch */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label="Toggle Application Main Sidebar Overlay Drawer Navigation"
                className="lg:hidden flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all focus:outline-none"
              >
                {isOpen ? <X className="w-4 h-4 sm:w-5 h-5 text-orange-500" /> : <Menu className="w-4 h-4 sm:w-5 h-5" />}
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* Mobile, Tablet Slide Out Navigation Drawer Panel System */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-500 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
      >
        {/* Soft Blurred Backdrop Anchor Layer */}
        <div
          className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        />

        {/* Sliding Panel Content Surface Layout Sheet */}
        <div
          className={`absolute right-0 top-0 h-full w-full max-w-xs sm:max-w-sm bg-white dark:bg-slate-950 shadow-2xl border-l border-slate-200/80 dark:border-slate-800/80 p-5 sm:p-6 flex flex-col justify-between transition-transform duration-500 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <div>
            {/* Mobile Panel Upper Utility Section Bar */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900/60 pb-5">
              <BrandLogo />
              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                aria-label="Close mobile application navigation pane"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Routing Route Hyperlink Iteration List Container */}
            <div className="mt-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `px-5 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all relative ${isActive
                      ? "bg-blue-50/80 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {/* Explicitly integrated mobile collapse path mapping for Donate */}
              <NavLink
                to="/donate"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-5 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all relative mt-1 ${isActive
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-l-4 border-amber-600"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                  }`
                }
              >
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-orange-500 fill-orange-500/10" />
                  <span>Donate Support</span>
                </div>
              </NavLink>
            </div>
          </div>

          {/* Action Footer Attachment Bracket Segment */}
          <div className="border-t border-slate-100 dark:border-slate-900/60 pt-5 flex flex-col gap-3">
            {/* Panel Contrast Appearance Mode Trigger Control row */}
            <div className="flex items-center justify-between px-2 mb-1">
              <span className="text-xs font-bold tracking-wider uppercase text-slate-400">Theme Contrast</span>
              <button
                onClick={() => setIsDark(!isDark)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-bold bg-slate-50 dark:bg-slate-900"
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-slate-200">Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-slate-600" />
                    <span className="text-slate-800">Dark Mode</span>
                  </>
                )}
              </button>
            </div>

            <Link
              to="/volunteer"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs tracking-widest uppercase hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors focus:outline-none"
            >
              Become Volunteer
            </Link>

            <Link
              to="/donate"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3.5 rounded-xl bg-gradient-to-r from-blue-700 via-indigo-600 to-orange-500 text-white font-black text-xs tracking-widest uppercase shadow-xl shadow-blue-600/10 active:scale-[0.99] transition-transform focus:outline-none"
            >
              Donate Now
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}