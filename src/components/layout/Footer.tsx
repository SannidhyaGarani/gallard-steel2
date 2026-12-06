import React from 'react';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { industries } from '../../data/industries';
import { products } from '../../data/products';
import { BrandLogo } from '../ui/BrandLogo';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

const defaultScrollToHref = (href: string) => {
  const id = href.replace('#', '');
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (href: string) => {
    if (onNavigate) {
      onNavigate(href);
    } else {
      defaultScrollToHref(href);
    }
  };

  return (
    <footer className="relative border-t border-silver/10 bg-graphite text-silver">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {siteContent.company.shortDescription}
            </p>
            <div className="mt-6 inline-flex items-center gap-3 border border-silver/10 bg-titanium/60 px-3.5 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-precision" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
                EST. {siteContent.company.established} // {siteContent.company.domain}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="tech-label mb-5 text-offwhite">Navigation</h3>
            <ul className="space-y-3 text-sm">
              {siteContent.navigation.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.href);
                    }}
                    className="text-muted transition-colors hover:text-precision"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-2">
            <h3 className="tech-label mb-5 text-offwhite">Industries</h3>
            <ul className="space-y-3 text-sm">
              {industries.map((industry) => (
                <li key={industry.id}>
                  <a
                    href="#industries"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('#industries');
                    }}
                    className="text-muted transition-colors hover:text-precision"
                  >
                    {industry.name.charAt(0) + industry.name.slice(1).toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h3 className="tech-label mb-5 text-offwhite">Products</h3>
            <ul className="space-y-2.5 text-sm">
              {products.map((product) => (
                <li key={product.id}>
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('#products');
                    }}
                    className="text-muted transition-colors hover:text-precision"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="tech-label mb-5 text-offwhite">Contact</h3>
            <div className="space-y-4 text-sm text-muted">
              <a
                href={siteContent.contact.phoneHref}
                className="flex items-center gap-2.5 text-silver transition-colors hover:text-precision"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-precision" aria-hidden="true" />
                <span>{siteContent.contact.phone}</span>
              </a>
              <a
                href={siteContent.contact.emailHref}
                className="flex items-center gap-2.5 text-silver transition-colors hover:text-precision"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-precision" aria-hidden="true" />
                <span>{siteContent.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-precision" aria-hidden="true" />
                <div>
                  <p className="font-medium text-silver">Registered Office</p>
                  <p>Khatiwala Tank, Indore, MP</p>
                  <p className="mt-2 font-medium text-silver">Facility</p>
                  <p>Sector-3, Pithampur, Dhar, MP</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-silver/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">{siteContent.footer.copyright}</p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2.5 border border-silver/15 bg-titanium/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-silver transition-all duration-300 hover:border-precision hover:text-offwhite"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-precision transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
