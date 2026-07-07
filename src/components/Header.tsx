"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Search, Phone } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "About",
    children: [
      { name: "Vision & Mission", href: "/about" },
      { name: "Leadership", href: "/leadership" },
    ],
  },
  {
    name: "Innovation Hub",
    children: [
      { name: "Programs", href: "/innovation-hub/programs" },
      { name: "Grants", href: "/innovation-hub/grants" },
      { name: "Digital Services", href: "/digital-services" },
    ],
  },
  {
    name: "Resources",
    children: [
      { name: "Documents", href: "/resources" },
      { name: "News and Media", href: "/news" },
      { name: "Events", href: "/events" },
    ],
  },
  { name: "Contact", href: "/contact" },
  { name: "Login", href: "/login", isButton: true },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
      setSearchOpen(false);
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ── Identity bar — government trust signal ── */}
      <div className="hidden sm:block bg-primary text-white/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs">
          <span className="font-medium">An official website of the Kogi State Government</span>
          <a href="tel:+2340000000000" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone className="h-3.5 w-3.5" />
            +234 000 000 0000
          </a>
        </div>
      </div>

      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full transition-all duration-300 rounded-b-[15px] ${
          scrolled ? "bg-white/80 backdrop-blur-md shadow-md border-b border-white/20" : "bg-white shadow-sm border-b border-divider"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 relative">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0 relative z-10">
              <Image
                src="/images/kmist-logo.png"
                alt="KGMIST Logo"
                width={48}
                height={48}
                className="object-contain rounded-full"
                priority
              />
              <span className="hidden md:flex flex-col leading-tight">
                <span className="text-sm font-bold text-ink">Kogi State Ministry</span>
                <span className="text-xs text-muted-dark">Innovation, Science &amp; Technology</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center justify-end flex-1 space-x-1">
              {navigation.map((item) => (
                <div key={item.name} className="relative">
                  {item.children ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenDropdown(openDropdown === item.name ? null : item.name);
                      }}
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-ink rounded-md hover:text-accent hover:bg-bg-light transition-colors cursor-pointer"
                    >
                      {item.name}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : item.isButton ? (
                    <Link
                      href={item.href}
                      className="ml-3 bg-accent text-white px-5 py-2 rounded-md text-sm font-semibold hover:bg-blue-mid transition-colors"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-3 py-2 text-sm font-medium text-ink rounded-md hover:text-accent hover:bg-bg-light transition-colors"
                    >
                      {item.name}
                    </Link>
                  )}

                  {/* Dropdown Menu */}
                  {item.children && (
                    <div
                      className={`absolute left-0 mt-1 w-56 rounded-md bg-white border border-divider shadow-md transition-all duration-200 z-50 ${
                        openDropdown === item.name
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 translate-y-2 pointer-events-none"
                      }`}
                    >
                      <div className="py-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className={`block px-4 py-2.5 text-sm text-ink hover:bg-primary-pale hover:text-accent transition-colors ${
                              pathname === child.href ? "bg-primary-pale text-accent font-medium" : ""
                            }`}
                            onClick={() => setOpenDropdown(null)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right side (Search & Mobile Toggle) */}
            <div className="flex items-center gap-1 relative z-10">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Search"
                className="p-2.5 rounded-md text-ink hover:text-accent hover:bg-bg-light transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                className="lg:hidden p-2.5 rounded-md text-ink hover:text-accent hover:bg-bg-light transition-colors cursor-pointer"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Search overlay */}
            {searchOpen && (
              <div className="absolute inset-x-0 top-full mt-2 bg-white border border-divider rounded-md shadow-md p-4 animate-fadeIn z-50">
                <form onSubmit={handleSearch} className="flex gap-2">
                  <input
                    ref={searchRef}
                    type="text"
                    placeholder="Search documents, news, programs..."
                    className="flex-1 px-4 py-2 bg-bg-light border border-divider rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent text-ink"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="bg-accent text-white px-6 py-2 rounded-md hover:bg-blue-mid transition-colors cursor-pointer"
                  >
                    Search
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-md animate-slideDown border-t border-divider max-h-[80vh] overflow-y-auto">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.children ? (
                    <>
                      <div className="px-3 py-2 text-xs font-semibold text-accent uppercase tracking-wider mt-4">
                        {item.name}
                      </div>
                      <div className="pl-4 border-l-2 border-divider ml-3 space-y-1 mb-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="block px-3 py-2 text-base font-medium text-ink hover:text-accent transition-colors rounded-md"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : item.isButton ? (
                    <Link
                      href={item.href}
                      className="mt-4 block text-center bg-accent text-white px-3 py-3 text-base font-semibold rounded-md mx-3"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-3 py-2 text-base font-medium text-ink hover:text-accent hover:bg-bg-light rounded-md transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
