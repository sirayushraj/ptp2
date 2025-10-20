import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useTheme } from '../../context/themeContext';

const Layout: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  // Default theme background
  const defaultBackground = (
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: `
          linear-gradient(180deg, 
            rgba(245,245,220,1) 0%, 
            rgba(255,223,186,0.8) 25%, 
            rgba(255,182,193,0.6) 50%, 
            rgba(147,112,219,0.7) 75%, 
            rgba(72,61,139,0.9) 100%
          ),
          radial-gradient(circle at 30% 20%, rgba(255,255,224,0.4) 0%, transparent 50%),
          radial-gradient(circle at 70% 80%, rgba(72,61,139,0.6) 0%, transparent 70%),
          radial-gradient(circle at 50% 60%, rgba(147,112,219,0.3) 0%, transparent 60%)
        `,
      }}
    />
  );

  // Morning Haze theme background
  const morningHazeBackground = (
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 100%, rgba(253, 224, 71, 0.4) 0%, transparent 60%),
          radial-gradient(circle at 50% 100%, rgba(251, 191, 36, 0.4) 0%, transparent 70%),
          radial-gradient(circle at 50% 100%, rgba(244, 114, 182, 0.5) 0%, transparent 80%)
        `,
      }}
    />
  );

  // Warm Orange Glow theme background
  const warmOrangeBackground = (
    <div
      className="absolute inset-0 z-0"
      style={{
        background: "#ffffff",
        backgroundImage: `
          radial-gradient(
            circle at top right,
            rgba(255, 140, 60, 0.5),
            transparent 70%
          )
        `,
        filter: "blur(80px)",
        backgroundRepeat: "no-repeat",
      }}
    />
  );

  // Amber Glow theme background
  const amberGlowBackground = (
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: `
          radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #f59e0b 100%)
        `,
        backgroundSize: "100% 100%",
      }}
    />
  );

  // Grid Fade theme background
  const gridFadeBackground = (
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: `
          linear-gradient(to right, #e7e5e4 1px, transparent 1px),
          linear-gradient(to bottom, #e7e5e4 1px, transparent 1px)
        `,
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0, 0 0",
        maskImage: `
              repeating-linear-gradient(
                to right,
                black 0px,
                black 3px,
                transparent 3px,
                transparent 8px
              ),
              repeating-linear-gradient(
                to bottom,
                black 0px,
                black 3px,
                transparent 3px,
                transparent 8px
              ),
             radial-gradient(ellipse 80% 80% at 100% 100%, #000 50%, transparent 90%)
        `,
        WebkitMaskImage: `
                     repeating-linear-gradient(
                to right,
                black 0px,
                black 3px,
                transparent 3px,
                transparent 8px
              ),
              repeating-linear-gradient(
                to bottom,
                black 0px,
                black 3px,
                transparent 3px,
                transparent 8px
              ),
             radial-gradient(ellipse 80% 80% at 100% 100%, #000 50%, transparent 90%)
        `,
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    />
  );

  // Diagonal Grid theme background
  const diagonalGridBackground = (
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        backgroundImage: `
          repeating-linear-gradient(45deg, rgba(0, 0, 0, 0.1) 0, rgba(0, 0, 0, 0.1) 1px, transparent 1px, transparent 20px),
        repeating-linear-gradient(-45deg, rgba(0, 0, 0, 0.1) 0, rgba(0, 0, 0, 0.1) 1px, transparent 1px, transparent 20px)
        `,
        backgroundSize: "40px 40px",
      }}
    />
  );

  return (
    <div className="min-h-screen w-full relative text-text-primary bg-[#fafafa]">
      {/* Theme-specific background */}
      {theme === 'morning-haze' ? morningHazeBackground : theme === 'warm-orange' ? warmOrangeBackground : theme === 'amber-glow' ? amberGlowBackground : theme === 'grid-fade' ? gridFadeBackground : theme === 'diagonal-grid' ? diagonalGridBackground : defaultBackground}
      <div className="relative z-10 flex h-screen bg-transparent overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <div className="flex flex-col flex-1 w-full overflow-hidden">
          <Header toggleSidebar={toggleSidebar} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;