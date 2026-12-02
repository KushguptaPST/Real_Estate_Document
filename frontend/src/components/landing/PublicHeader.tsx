import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const PRIMARY_LINKS = [
  { label: 'Platform', href: '/#showcase' },
  { label: 'Solutions', href: '/#pillars' },
  { label: 'Pricing', to: '/pricing' },
];

const MORE_LINKS = [
  { label: 'Contract & Date Rules', description: 'See how closing deadlines are calculated', to: '/contracts-library' },
  { label: 'Security & Privacy', description: 'How your client data and contracts stay safe', to: '/security' },
  { label: 'Help & Guides', description: 'Setup guides and common questions', to: '/docs' },
];

export function PublicHeader() {
  const { user } = useAuth();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isMoreActive = MORE_LINKS.some((r) => location.pathname === r.to);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-zinc-200/80 shadow-[0_1px_8px_rgba(0,0,0,0.03)]'
          : 'bg-white/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center shrink-0 focus:outline-none">
          <img
            src="/brand/eigen-estate-full.png"
            alt="Eigen Estate"
            className="h-7 w-auto object-contain transition-opacity hover:opacity-85"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-8 text-[14.5px] font-medium text-zinc-600"
        >
          {PRIMARY_LINKS.map((link) =>
            link.to ? (
              <Link
                key={link.label}
                to={link.to}
                className={`transition-colors duration-150 whitespace-nowrap ${
                  location.pathname === link.to
                    ? 'text-[#111827] font-semibold'
                    : 'hover:text-[#111827]'
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-150 hover:text-[#111827] whitespace-nowrap"
              >
                {link.label}
              </a>
            ),
          )}

          {/* Resources Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isMoreActive || moreOpen ? 'text-[#111827] font-semibold' : 'hover:text-[#111827]'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 rounded-2xl border border-zinc-200 bg-white p-2 shadow-[0_18px_40px_rgba(17,24,39,0.08)]">
                {MORE_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                      location.pathname === item.to
                        ? 'bg-zinc-100 text-[#111827]'
                        : 'hover:bg-zinc-50 text-zinc-800'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#111827]">{item.label}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">{item.description}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {user ? (
            <Link
              to="/deals"
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors whitespace-nowrap"
            >
              <span>Open Workspace</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-[#111827] transition-colors whitespace-nowrap"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-5 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors whitespace-nowrap"
              >
                <span>Start free trial</span>
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 -mr-1 rounded-lg text-zinc-700 hover:text-[#111827] hover:bg-zinc-100 transition-colors cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 bg-white px-5 py-5 space-y-4">
          <nav className="flex flex-col space-y-1">
            {PRIMARY_LINKS.map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl text-base font-medium text-zinc-800 hover:bg-zinc-50"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-xl text-base font-medium text-zinc-800 hover:bg-zinc-50"
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>

          <div className="pt-3 border-t border-zinc-100 space-y-1">
            {MORE_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 rounded-xl text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-100 flex flex-col gap-2.5">
            {user ? (
              <Link
                to="/deals"
                className="w-full text-center py-3 rounded-full bg-[#111827] text-white text-sm font-medium"
              >
                Open Workspace
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="w-full text-center py-3 rounded-full border border-zinc-300 bg-white text-[#111827] text-sm font-medium"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="w-full text-center py-3 rounded-full bg-[#111827] text-white text-sm font-medium"
                >
                  Start free trial
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
