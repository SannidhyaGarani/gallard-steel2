import { useState } from 'react';
import { ChevronLeft, ChevronRight, Rotate3d } from 'lucide-react';
import { products } from '../../data/products';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeader } from '../layout/SectionHeader';
import { SceneWrapper, DefaultWebGLFallback } from '../three/SceneWrapper';
import { ProductModel3D } from '../three/ProductModel3D';

export function ProductShowcaseSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const activeProduct = products[selectedIndex];

  const goPrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const goNext = () => {
    setSelectedIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="products"
      aria-label="Precision Components Portfolio"
      className="relative border-t border-silver/10 bg-titanium/25 py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={siteContent.productsSection.eyebrow}
            titleLine1={siteContent.productsSection.headline}
            subtitle={siteContent.productsSection.subtitle}
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous component"
              className="inline-flex h-11 w-11 items-center justify-center border border-silver/20 bg-graphite text-silver transition-colors hover:border-precision hover:text-offwhite"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[64px] text-center font-mono text-xs tracking-[0.2em] text-silver">
              0{selectedIndex + 1} / 0{products.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next component"
              className="inline-flex h-11 w-11 items-center justify-center border border-silver/20 bg-graphite text-silver transition-colors hover:border-precision hover:text-offwhite"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main 3D Studio + Portfolio Selector */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive 3D Component Viewport */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-silver/15 bg-graphite shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between border-b border-silver/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.22em] text-precision">
                    {activeProduct.code}
                  </span>
                  <span className="text-xs text-silver/40">//</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-offwhite">
                    {activeProduct.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <Rotate3d className="h-3.5 w-3.5 text-precision" />
                  <span>Drag to Inspect</span>
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full sm:aspect-[16/11]">
                <div className="blueprint-grid-fine pointer-events-none absolute inset-0 opacity-45" />
                <SceneWrapper
                  camera={{ position: [0, 0.75, 4.1], fov: 35 }}
                  fallback={
                    <DefaultWebGLFallback label={`${activeProduct.name} // 3D COMPONENT`} />
                  }
                >
                  <ProductModel3D
                    variant={activeProduct.geometryVariant}
                    reducedMotion={reducedMotion}
                  />
                </SceneWrapper>

                {/* Technical dimension overlay frame (non-fabricated structural markers) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-6 right-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted"
                >
                  <span>APPLICATION // {activeProduct.applicationArea}</span>
                  <span className="hidden sm:inline">ASSET SLOT // {activeProduct.modelSlot}</span>
                </div>
              </div>

              {/* Active Product Details Bar */}
              <div className="border-t border-silver/10 bg-titanium/60 p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-precision">
                      {activeProduct.sectorFocus}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-offwhite sm:text-3xl">
                      {activeProduct.name}
                    </h3>
                  </div>
                  <span className="inline-block self-start border border-silver/15 bg-graphite px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    {activeProduct.applicationArea}
                  </span>
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-silver/85 sm:text-base">
                  {activeProduct.description}
                </p>
              </div>
            </div>
          </div>

          {/* 8-Component Portfolio Selector List */}
          <div className="lg:col-span-5">
            <div
              role="listbox"
              aria-label="Select precision component"
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1"
            >
              {products.map((product, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(index)}
                    className={`group flex w-full items-center justify-between border px-5 py-4 text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-precision/80 bg-titanium shadow-[0_0_24px_rgba(74,157,206,0.12)]'
                        : 'border-silver/10 bg-graphite/70 hover:border-silver/30 hover:bg-titanium/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[10px] tracking-[0.22em] ${
                            isSelected ? 'text-precision' : 'text-muted'
                          }`}
                        >
                          {product.code}
                        </span>
                        <span className="font-display text-base font-semibold text-offwhite sm:text-lg">
                          {product.name}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {product.applicationArea}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 transition-transform duration-300 ${
                        isSelected
                          ? 'scale-110 bg-precision'
                          : 'bg-silver/20 group-hover:bg-silver/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
