import React, { useState } from 'react';
import { ArchitectureSecuritySection } from './components/ArchitectureSecuritySection';
import { CompanyVisionSection } from './components/CompanyVisionSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IndustrySolutionsSection } from './components/IndustrySolutionsSection';
import { DemoBookingModal, ProductDetailModal, TryQmsModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProductMatrixSection } from './components/ProductMatrixSection';
import { QmsDmsShowcaseSection } from './components/QmsDmsShowcaseSection';
import { ProductItem } from './data/siteConfig';

export const App: React.FC = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [tryQmsModalOpen, setTryQmsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100">
      <Navbar
        onOpenDemo={() => setDemoModalOpen(true)}
        onOpenTryQms={() => setTryQmsModalOpen(true)}
      />

      <main>
        <HeroSection
          onOpenDemo={() => setDemoModalOpen(true)}
          onOpenTryQms={() => setTryQmsModalOpen(true)}
        />

        <ProductMatrixSection
          onSelectProduct={(p) => setSelectedProduct(p)}
          onOpenTryQms={() => setTryQmsModalOpen(true)}
        />

        <QmsDmsShowcaseSection onOpenTryQms={() => setTryQmsModalOpen(true)} />

        <IndustrySolutionsSection onOpenDemo={() => setDemoModalOpen(true)} />

        <ArchitectureSecuritySection />

        <CompanyVisionSection
          onOpenDemo={() => setDemoModalOpen(true)}
          onOpenTryQms={() => setTryQmsModalOpen(true)}
        />
      </main>

      <Footer
        onOpenDemo={() => setDemoModalOpen(true)}
        onOpenTryQms={() => setTryQmsModalOpen(true)}
      />

      <DemoBookingModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
      <TryQmsModal
        open={tryQmsModalOpen}
        onClose={() => setTryQmsModalOpen(false)}
        onBookDemo={() => setDemoModalOpen(true)}
      />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBookDemo={() => setDemoModalOpen(true)}
        onOpenTryQms={() => setTryQmsModalOpen(true)}
      />
    </div>
  );
};

export default App;
