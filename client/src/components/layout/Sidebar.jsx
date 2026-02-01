import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaComments, FaQuestionCircle, FaUser } from 'react-icons/fa';

const navItems = [
  { to: '/', label: 'होम', labelEn: 'Home', icon: FaHome },
  { to: '/chat', label: 'चैट', labelEn: 'Chat', icon: FaComments },
  { to: '/help', label: 'मदद', labelEn: 'Help', icon: FaQuestionCircle },
  { to: '/profile', label: 'प्रोफाइल', labelEn: 'Profile', icon: FaUser },
];

const Sidebar = () => {
  return (
    <>
      {/* Mobile Bottom Navigation - Floating Glassmorphism */}
      <nav className="lg:hidden fixed left-4 right-4 bg-white/90 backdrop-blur-lg border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-xl z-50 safe-area-pb-margin">
        <ul className="flex justify-around items-center h-14 px-2">
          {navItems.map((item) => (
            <li key={item.to} className="flex-1">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl transition-all duration-300 relative ${
                    isActive
                      ? 'text-primary-600 scale-105'
                      : 'text-neutral-400 hover:text-neutral-600'
                  }`
                }
              >
                {({ isActive }) => (
                    <>
                        {isActive && (
                             <span className="absolute -top-2 w-8 h-1 bg-primary-500 rounded-b-full shadow-[0_2px_8px_rgba(16,185,129,0.4)]"></span>
                        )}
                        <item.icon className={`w-5 h-5 ${isActive ? "drop-shadow-[0_4px_6px_rgba(16,185,129,0.2)]" : ""}`} />
                        <span className={`text-[10px] font-medium tracking-wide ${isActive ? 'font-bold' : ''}`}>{item.label}</span>
                    </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;
