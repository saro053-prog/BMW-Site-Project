import React, { useState, useEffect } from 'react';
import SmoothScroll from './components/common/SmoothScroll';
import LuxuryPreloader from './components/common/LuxuryPreloader';
import { ComparisonProvider } from './context/ComparisonContext';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Sections
import HeroCinematic3D from './components/hero/HeroCinematic3D';
import HeroCollageTransition from './components/hero/HeroCollageTransition';
import VehicleSpecificationsShowcase from './components/storytelling/VehicleSpecificationsShowcase';
import EngineeringStory from './components/storytelling/EngineeringStory';
import MPerformanceShowcase from './components/showcases/MPerformanceShowcase';
import ElectricMobilityShowcase from './components/showcases/ElectricMobilityShowcase';
import InteractiveStudio from './components/configurator/InteractiveStudio';
import VehicleCatalogue from './components/catalogue/VehicleCatalogue';
import CinematicGallery from './components/gallery/CinematicGallery';
import DealerLocator from './components/concierge/DealerLocator';

// Modals
import TestDriveModal from './components/concierge/TestDriveModal';
import ComparisonModal from './components/comparison/ComparisonModal';
import AdminLoginModal from './components/database/AdminLoginModal';
import DatabaseModal from './components/database/DatabaseModal';

export default function App() {
  const [testDriveModalOpen, setTestDriveModalOpen] = useState(false);
  const [testDriveVehicle, setTestDriveVehicle] = useState(null);
  const [testDriveDealer, setTestDriveDealer] = useState(null);
  const [testDriveSpec, setTestDriveSpec] = useState(null);

  // Admin Portal & Protected Database Console State
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [databaseModalOpen, setDatabaseModalOpen] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');

  // Global secret shortcut (Ctrl + Shift + A or Alt + A) to open Staff Admin Portal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') || (e.altKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        setAdminLoginOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenTestDrive = (vehicle = null, dealer = null, spec = null) => {
    setTestDriveVehicle(vehicle);
    setTestDriveDealer(dealer);
    setTestDriveSpec(spec);
    setTestDriveModalOpen(true);
  };

  const handleCloseTestDrive = () => {
    setTestDriveModalOpen(false);
    setTestDriveVehicle(null);
    setTestDriveDealer(null);
    setTestDriveSpec(null);
  };

  const handleAdminSuccess = (code) => {
    setAdminPasscode(code);
    setAdminLoginOpen(false);
    setDatabaseModalOpen(true);
  };

  return (
    <ComparisonProvider>
      {/* Luxury Intro Preloader with Precision Laser Scanline & Rotating HUD Ring */}
      <LuxuryPreloader />

      <SmoothScroll>
        <div className="min-h-screen bg-[#05070b] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,102,177,0.15),rgba(255,255,255,0))] text-slate-100 selection:bg-sky-500/30 selection:text-white font-sans antialiased overflow-x-hidden">
          {/* Global Luxury Navigation (Cleaned: No database button visible to public users) */}
          <Navbar onOpenTestDrive={() => handleOpenTestDrive()} />

          {/* 1. Cinematic Automotive Hero Showcase (Clean 48s Multi-Clip Background, Zero Text Collision) */}
          <HeroCinematic3D
            onOpenTestDrive={() => handleOpenTestDrive()}
            onExploreRange={() => {
              const el = document.getElementById('catalogue');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onDiscoverExperience={() => {
              const el = document.getElementById('vehicle-specifications') || document.getElementById('engineering');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* 2. Reference-Inspired Specifications & Benchmark Dossier Section */}
          <VehicleSpecificationsShowcase />

          {/* 3. Reference-Inspired Architectural Collage Transition */}
          <HeroCollageTransition />

          {/* 4. The 8-Scene BMW Progressive Engineering Storytelling & Permanent Specifications Panel */}
          <EngineeringStory />

          {/* 5. BMW M Motorsport Performance Division */}
          <MPerformanceShowcase
            onExploreM={() => {
              const el = document.getElementById('catalogue');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* 6. BMW i Electric Mobility & Interactive Range Assistant */}
          <ElectricMobilityShowcase />

          {/* 7. 360° Interactive Studio Configurator Preview */}
          <InteractiveStudio onOpenTestDrive={handleOpenTestDrive} />

          {/* 8. Comprehensive BMW Vehicle Catalogue (1-8 Series, X, Z, M, i) */}
          <VehicleCatalogue onOpenTestDrive={handleOpenTestDrive} />

          {/* 9. Cinematic Automotive Visual Gallery & Lightbox */}
          <CinematicGallery onOpenTestDrive={handleOpenTestDrive} />

          {/* 10. Worldwide Flagship Ateliers & Experience Centers */}
          <DealerLocator onBookAtelier={(dealer) => handleOpenTestDrive(null, dealer)} />

          {/* 11. Luxury Editorial Footer with Protected Staff Portal Trigger */}
          <Footer onOpenAdminLogin={() => setAdminLoginOpen(true)} />

          {/* Public Modals */}
          <TestDriveModal
            isOpen={testDriveModalOpen}
            onClose={handleCloseTestDrive}
            initialVehicle={testDriveVehicle}
            initialDealer={testDriveDealer}
            initialSpec={testDriveSpec}
          />

          <ComparisonModal onOpenTestDrive={handleOpenTestDrive} />

          {/* Protected Staff Concierge Gatekeeper (Passcode Required) */}
          <AdminLoginModal
            isOpen={adminLoginOpen}
            onClose={() => setAdminLoginOpen(false)}
            onSuccess={handleAdminSuccess}
          />

          {/* Protected Admin SQLite Database & Status Approval Console */}
          <DatabaseModal
            isOpen={databaseModalOpen}
            onClose={() => setDatabaseModalOpen(false)}
            adminPasscode={adminPasscode}
          />
        </div>
      </SmoothScroll>
    </ComparisonProvider>
  );
}
