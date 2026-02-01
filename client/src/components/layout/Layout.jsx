import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = () => {
  return (
    <div className="min-h-screen bg-neutral-50 selection:bg-primary-500/30 selection:text-primary-900">
      <Sidebar />
      
      {/* Main Content */}
      <div className="min-h-screen flex flex-col transition-all duration-300">
        <Header />
        <main className="pb-28 lg:pb-0 flex-1 relative max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
