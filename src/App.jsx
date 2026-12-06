import React, { useState, useEffect } from 'react';
import SmoothScroll from './components/common/SmoothScroll';
import LuxuryPreloader from './components/common/LuxuryPreloader';
import { ComparisonProvider } from './context/ComparisonContext';
import { initAnalyticsTracker } from './utils/analyticsTracker';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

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

import TestDriveModal from './components/concierge/TestDriveModal';
import ComparisonModal from './components/comparison/ComparisonModal';
import AdminLoginModal from './components/database/AdminLoginModal';
import DatabaseModal from './components/database/DatabaseModal';

export default function App() {
  const [testDriveModalOpen, setTestDriveModalOpen] = useState(false);
  const [testDriveVehicle, setTestDriveVehicle] = useState(null);
  const [testDriveDealer, setTestDriveDealer] = useState(null);
  const [testDriveSpec, setTestDriveSpec] = useState(null);

  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [databaseModalOpen, setDatabaseModalOpen] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');

  useEffect(() => {
    const cleanupAnalytics = initAnalyticsTracker();
    const handleKeyDown = (e) => {
      if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') || (e.altKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        setAdminLoginOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cleanupAnalytics();
      window.removeEventListener('keydown', handleKeyDown);
    };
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
      <LuxuryPreloader />

      <SmoothScroll>
        <div className="min-h-screen bg-[#000000] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,102,177,0.12),rgba(0,0,0,0))] text-slate-100 selection:bg-sky-500/30 selection:text-white font-sans antialiased overflow-x-hidden">
          <Navbar onOpenTestDrive={() => handleOpenTestDrive()} />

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

          <VehicleSpecificationsShowcase />

          <HeroCollageTransition />

          <EngineeringStory />

          <MPerformanceShowcase
            onExploreM={() => {
              const el = document.getElementById('catalogue');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          <ElectricMobilityShowcase />

          <InteractiveStudio onOpenTestDrive={handleOpenTestDrive} />

          <VehicleCatalogue onOpenTestDrive={handleOpenTestDrive} />

          <CinematicGallery onOpenTestDrive={handleOpenTestDrive} />

          <DealerLocator onBookAtelier={(dealer) => handleOpenTestDrive(null, dealer)} />

          <Footer onOpenAdminLogin={() => setAdminLoginOpen(true)} />

          <TestDriveModal
            isOpen={testDriveModalOpen}
            onClose={handleCloseTestDrive}
            initialVehicle={testDriveVehicle}
            initialDealer={testDriveDealer}
            initialSpec={testDriveSpec}
          />

          <ComparisonModal onOpenTestDrive={handleOpenTestDrive} />

          <AdminLoginModal
            isOpen={adminLoginOpen}
            onClose={() => setAdminLoginOpen(false)}
            onSuccess={handleAdminSuccess}
          />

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

