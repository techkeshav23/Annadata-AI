import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaBell, FaSearch, FaHome, FaComments, FaQuestionCircle, FaUser, FaLeaf } from 'react-icons/fa';

const navItems = [
  { to: '/', label: 'होम', labelEn: 'Home', icon: FaHome },
  { to: '/chat', label: 'चैट', labelEn: 'Chat', icon: FaComments },
  { to: '/help', label: 'मदद', labelEn: 'Help', icon: FaQuestionCircle },
  { to: '/profile', label: 'प्रोफाइल', labelEn: 'Profile', icon: FaUser },
];

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Bar - Refined - Gradient background */}
      <div className="bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 text-white text-[11px] lg:text-xs py-1.5 px-4 lg:px-8 hidden lg:block tracking-wide">
        <div className="flex justify-between items-center max-w-7xl mx-auto opacity-90">
          <div className="flex items-center gap-2">
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="h-4 w-auto brightness-0 invert" />
             <span>भारत सरकार की पहल (Initiative of Govt of India)</span>
          </div>
          <div className="flex gap-6 font-medium">
             <span className="cursor-pointer hover:text-secondary-300 transition-colors">Skip to Main Content</span>
             <span className="cursor-pointer hover:text-secondary-300 transition-colors">Screen Reader Access</span>
          </div>
        </div>
      </div>

      {/* Main Navbar - Glassmorphism */}
      <div className="backdrop-blur-xl bg-white/80 border-b border-white/20 shadow-sm transition-all duration-300">
        <div className="px-4 lg:px-8 py-3 max-w-7xl mx-auto w-full">
          <div className="flex items-center justify-between gap-8">
            {/* Logo Section */}
            <div className="flex items-center gap-3 shrink-0 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                <img 
                  src="/logo.jpeg" 
                  alt="Annadata AI Logo" 
                  className="relative w-10 h-10 lg:w-11 lg:h-11 rounded-xl object-cover shadow-sm ring-1 ring-white"
                />
              </div>
              <div>
                <h1 className="font-bold text-xl text-neutral-900 leading-tight tracking-tight group-hover:text-primary-700 transition-colors">
                  Annadata <span className="text-primary-600">AI</span>
                </h1>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Smart Agriculture Assistant</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center bg-neutral-100/50 p-1.5 rounded-2xl border border-neutral-200/50">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                      isActive
                        ? 'bg-white text-primary-700 shadow-sm ring-1 ring-black/5'
                        : 'text-neutral-500 hover:text-neutral-900 hover:bg-white/50'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
            
            {/* Right Section */}
            <div className="flex items-center gap-4 shrink-0">
              {/* Search Bar - Desktop - Modernized */}
               <div className="hidden xl:group flex items-center relative w-64 group-focus-within:w-72 transition-all duration-300">
                <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-3.5 h-3.5 group-focus-within:text-primary-500 transition-colors" />
                <input
                  type="text"
                  placeholder="खोजें... (Search)"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-100/50 border-transparent focus:border-primary-500/30 focus:bg-white focus:ring-4 focus:ring-primary-500/10 rounded-xl text-sm transition-all shadow-inner hover:bg-neutral-100"
                />
              </div>

              {/* Notification */}
              <button className="relative p-2.5 rounded-xl text-neutral-500 hover:bg-neutral-100 hover:text-secondary-600 transition-all active:scale-95">
                <FaBell className="w-5 h-5" />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white animate-pulse"></span>
              </button>
              
              {/* Profile Avatar */}
              <button className="flex items-center gap-3 pl-1 pr-3 py-1 rounded-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 transition-all hover:shadow-sm group">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform text-white">
                  <span className="text-xs font-bold">क</span>
                </div>
                <div className="flex flex-col items-start hidden sm:flex">
                    <span className="text-xs font-bold text-neutral-700 leading-none mb-0.5">किसान</span>
                    <span className="text-[10px] text-neutral-400 font-medium">Free Plan</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );

};

export default Header;
