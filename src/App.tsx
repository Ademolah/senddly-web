import { useState } from 'react';
import { AppWalkthrough } from './components/AppWalkthrough';
import { CityHubsSection } from './components/CityHubsSection';
import { ComparisonFlow } from './components/ComparisonFlow';
import { CourierBanner } from './components/CourierBanner';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ParcelStats } from './components/ParcelStats';
import type { ActionMode } from './data/siteContent';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ActionMode>('send');

  const openAction = (mode: ActionMode) => {
    setModalMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      <Navbar onOpenAction={openAction} />
      <main>
        <Hero onOpenAction={openAction} />
        <ParcelStats />
        <ComparisonFlow onOpenAction={openAction} />
        <AppWalkthrough onOpenAction={openAction} />
        <CityHubsSection onOpenAction={openAction} />
        <CourierBanner onOpenAction={openAction} />
      </main>
      <Footer onOpenAction={openAction} />
      <DownloadModal
        open={modalOpen}
        initialMode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
