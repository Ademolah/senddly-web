import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { AppTourPage } from './pages/AppTourPage';
import { AuthPage } from './pages/AuthPage';
import { CitiesPage } from './pages/CitiesPage';
import { FleetPage } from './pages/FleetPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RidersPage } from './pages/RidersPage';

function MarketingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B0F19]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/app" element={<AppTourPage />} />
          <Route path="/cities" element={<CitiesPage />} />
          <Route path="/fleet" element={<FleetPage />} />
          <Route path="/riders" element={<RidersPage />} />
          <Route path="/terms" element={<LegalPage doc="terms" />} />
          <Route path="/privacy" element={<LegalPage doc="privacy" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
