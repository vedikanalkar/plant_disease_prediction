import { Globe, Mail, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface text-primary w-full border-t border-accent/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 px-6 md:px-16 py-24 max-w-7xl mx-auto items-start">
        <div className="col-span-12 md:col-span-5 space-y-8">
          <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-primary block">FloraScan</Link>
          <p className="text-on-surface-variant text-[10px] uppercase tracking-widest leading-loose max-w-xs font-sans font-bold opacity-60">
            Precision botanical pathology for a more resilient agricultural future. <br />
            Tokyo Laboratory • Berlin Hub • New York Collective
          </p>
          <div className="flex gap-4 pt-4">
            {[Share2, Mail, Globe].map((Icon, i) => (
              <button key={i} className="w-10 h-10 rounded-full border border-accent/20 flex items-center justify-center text-secondary hover:bg-secondary hover:text-white transition-all duration-300">
                <Icon size={18} strokeWidth={1.5} />
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-12 md:col-span-4 grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-secondary/50">Systems</h4>
            <ul className="space-y-3 text-sm font-light text-on-surface-variant">
              <li><Link to="/dashboard" className="hover:text-secondary transition-colors">Dashboard</Link></li>
              <li><Link to="/about" className="hover:text-secondary transition-colors">Methodology</Link></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Lab Reports</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-secondary/50">Ethos</h4>
            <ul className="space-y-3 text-sm font-light text-on-surface-variant">
              <li><a href="#" className="hover:text-secondary transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-secondary/50">Connect</h4>
          <div className="flex flex-wrap gap-2">
            {['Instagram', 'Twitter', 'LinkedIn'].map((platform) => (
              <button key={platform} className="px-4 py-2 border border-accent/20 rounded-full text-[10px] font-bold uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all">
                {platform}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 border-t border-accent/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-secondary/40 uppercase tracking-widest font-bold">
        <p>© 2024 FloraScan Agricultural Labs. All rights reserved.</p>
        <div className="flex gap-12">
          <span className="italic">Design as Organic Form</span>
          <span>EST. 2024</span>
        </div>
      </div>
    </footer>
  );
}
