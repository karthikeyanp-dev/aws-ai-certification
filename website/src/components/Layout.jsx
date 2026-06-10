import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export function Layout({ progress }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const overallProgress = progress.getOverallProgress();

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      progress.resetProgress();
    }
  };

  return (
    <div className="min-h-screen bg-aws-darkest">
      <Sidebar
        getModuleProgress={progress.getModuleProgress}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="lg:ml-72">
        <Navbar
          overallProgress={overallProgress}
          onMenuClick={() => setSidebarOpen(true)}
          onReset={handleReset}
        />
        <main className="p-4 md:p-6 lg:p-8 max-w-5xl mx-auto">
          <Outlet context={{ progress }} />
        </main>
      </div>
    </div>
  );
}
