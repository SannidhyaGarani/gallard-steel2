import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { BrandLogo } from '../ui/BrandLogo';

interface HeaderProps {
  onNavigate?: (href: string) => void;
}

const defaultScrollToHref = (href: string) => {
  const id = href.replace('#', '');
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sectionIds = siteContent.navigation.map((item) => item.sectionId);
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActiveId(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      defaultScrollToHref(href);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-silver/10 bg-graphite/85 py-3.5 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-graphite/85 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="focus-visible:outline-precision"
            aria-label="Gallard Steel Limited — Home"
          >
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
            {siteContent.navigation.map((item) => {
              const isActive = activeId === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`group relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive ? 'text-offwhite' : 'text-muted hover:text-silver'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-precision transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="hidden items-center gap-2 border border-silver/20 bg-titanium/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-offwhite transition-all duration-300 hover:border-precision hover:bg-precision/10 sm:inline-flex"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-precision" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center border border-silver/15 bg-titanium/80 text-offwhite transition-colors hover:border-precision lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-graphite/95 px-6 pb-10 pt-28 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <nav aria-label="Mobile Primary Navigation" className="flex flex-col space-y-5">
          {siteContent.navigation.map((item, idx) => (
            <a
              key={item.sectionId}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="group flex items-baseline justify-between border-b border-silver/10 pb-4 font-display text-2xl font-medium tracking-tight text-offwhite transition-colors hover:text-precision"
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs tracking-[0.2em] text-muted group-hover:text-precision">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-4 border-t border-silver/10 pt-6">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="flex w-full items-center justify-between border border-precision/50 bg-precision/10 px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-offwhite"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-4 w-4 text-precision" />
          </a>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <a href={siteContent.contact.phoneHref} className="hover:text-silver">
              {siteContent.contact.phone}
            </a>
            <a href={siteContent.contact.emailHref} className="hover:text-silver">
              {siteContent.contact.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
