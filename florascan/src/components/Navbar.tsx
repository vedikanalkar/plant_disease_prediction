import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, User, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-accent/10">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-10">
          <Link to="/" className="text-2xl font-bold text-primary italic font-serif">
            FloraScan
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-sans text-sm font-semibold tracking-wide transition-colors hover:text-secondary ${
                  location.pathname === link.path ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/dashboard"
            className="hidden sm:flex items-center gap-2 bg-primary text-white border border-primary px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-widest active:translate-y-0.5 transition-all hover:bg-primary-container shadow-[0_2px_0_0_rgba(1,45,29,0.2)]"
          >
            <Plus size={16} strokeWidth={3} />
            <span>New Diagnosis</span>
          </Link>
          <div className="flex items-center gap-2">
            <button className="text-on-surface-variant p-2.5 hover:bg-surface-container rounded-full transition-colors border border-transparent hover:border-accent/20">
              <Bell size={20} />
            </button>
            <button className="text-on-surface-variant p-2.5 hover:bg-surface-container rounded-full transition-colors border border-transparent hover:border-accent/20">
              <User size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
