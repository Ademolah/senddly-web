import { useState } from 'react';
import { DownloadModal } from './components/DownloadModal';
import { FleetAndCitiesSection } from './components/FleetAndCitiesSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { RoleSwitchSection } from './components/RoleSwitchSection';
import { VehicleGrid } from './components/VehicleGrid';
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
        <RoleSwitchSection onOpenAction={openAction} />
        <VehicleGrid />
        <ProductShowcase />
        <FleetAndCitiesSection onOpenAction={openAction} />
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
