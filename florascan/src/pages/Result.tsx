import { motion } from 'motion/react';
import { ArrowLeft, AlertCircle, CheckCircle2, Download, ZoomIn, Sprout, Microscope, History, MessageSquare, AlertTriangle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface Prediction {
  class: string;
  confidence: number;
}

export default function Result() {
  const location = useLocation();
  const state = location.state as { prediction?: Prediction; previewUrl?: string } | null;

  // Default mock data if no state provided
  const prediction = state?.prediction || { class: 'Leaf Rust (Hemileia vastatrix)', confidence: 0.94 };
  const imageUrl = state?.previewUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBikkGy2jiolBzdwZAeG5cEWlEAnXafCN5okuHMVWqkv1r7EiIdfOwR52hDR_puOS3bdKWxq1rr512skhTFyDMeTxF6o3BbuObNsLUBNKIiE9qRwcKfPF2Fpf6U7ovmfldvy3QC-RrQRCrvzxjPcScti9Ic3NlreT-1dzjedXtvB8rK5Ip7rFkbkh7OjzWwz7BDweTlgHX-MuILKXFmqsyhlfImBhAU18se6PlRjRFc0J-qR4ZSZUauy8kdc1H8z7vqOxMMC29M06Ro';

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto w-full relative">
      <div className="line-accent absolute left-8 top-40 h-64 hidden md:block opacity-10"></div>

      <header className="mb-24 space-y-6">
        <Link to="/dashboard" className="text-[10px] uppercase font-bold tracking-[0.3em] text-neutral-400 hover:text-primary transition-colors block mb-12">
          ← Return to Diagnostic Lab
        </Link>
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-12">
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-secondary">Final Analysis Archive</span>
            <h1 className="text-6xl md:text-7xl font-semibold tracking-tight leading-tight text-primary font-serif">Diagnosis Outcome.</h1>
          </div>
          <p className="text-on-surface-variant max-w-md font-light text-lg leading-relaxed font-sans">
            Structural audit results for the submitted botanical specimen. Pathological markers detected within the cellular matrix.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-16 items-start">
        {/* Imaging Data */}
        <div className="col-span-12 lg:col-span-7 space-y-12">
          <div className="bg-white p-6 rounded-2xl botanical-shadow border border-accent/10 overflow-hidden relative">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-surface-container">
              <img
                src={imageUrl}
                alt="Diagnosis focus"
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
              
              {/* Analysis Overlays */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute top-1/4 left-1/3 w-24 h-24 border border-white/40 flex items-center justify-center"
              >
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </motion.div>
            </div>
            
            <div className="mt-6 flex justify-between items-center px-2">
              <div className="flex gap-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">Specimen Authenticated</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Neutral Light Protocol Active</span>
              </div>
              <button className="flex items-center gap-2 text-primary font-bold hover:text-secondary group transition-all text-sm">
                <ZoomIn size={18} className="group-hover:scale-110 transition-transform" />
                Spectral Inspection
              </button>
            </div>
          </div>

          <div className="bg-accent/5 p-12 rounded-2xl border border-accent/20 space-y-10">
            <h3 className="text-3xl font-serif italic text-primary">Intervention Protocol.</h3>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-secondary">
                  <Sprout size={20} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Systemic Recovery</span>
                </div>
                <ul className="space-y-4 text-on-surface-variant text-sm font-light leading-relaxed">
                  <li className="flex items-start gap-4">
                    <span className="text-secondary font-bold">01.</span> Implement focused organic oil dispersion on compromised textures.
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-secondary font-bold">02.</span> Apply targeted hydration cycles strictly at substrate level.
                  </li>
                </ul>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3 text-primary">
                  <Microscope size={20} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Structural Maintenance</span>
                </div>
                <ul className="space-y-4 text-on-surface-variant text-sm font-light leading-relaxed">
                  <li className="flex items-start gap-4">
                    <span className="text-primary font-bold">01.</span> Execute manual excision of severely necrotic leaf sections.
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-primary font-bold">02.</span> Optimize canopy architectural spacing to enhance laminar airflow.
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t border-accent/20 flex justify-end">
              <button className="btn-primary flex items-center gap-3">
                <Download size={18} />
                Export Analytical Archive
              </button>
            </div>
          </div>
        </div>

        {/* Diagnostic Results Sidebar */}
        <div className="col-span-12 lg:col-span-5 space-y-8">
          <div className="bg-white p-10 rounded-2xl botanical-shadow border border-accent/10 relative overflow-hidden">
            <div className="space-y-4 mb-12">
              <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest block">Neural Identification Result</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary font-semibold tracking-tight leading-tight break-words">
                {prediction.class.replace(/___/g, ' ').replace(/_/g, ' ')}
              </h2>
            </div>

            <div className="pt-12 border-t border-accent/10 space-y-8 text-on-surface-variant font-light leading-loose">
              <p>
                Calibration analysis indicates high probability of pathological colonization. The specimen exhibits typical spectral signatures associated with this variant. 
              </p>
              
              <div className="p-6 bg-error/5 border border-error/20 rounded-xl flex items-start gap-4">
                <AlertCircle className="text-error mt-1" size={24} />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-error uppercase tracking-widest">Protocol Priority: High</p>
                  <p className="text-xs text-error/80 leading-relaxed font-medium italic">Action suggested within 48-hour window to preserve colonial structural integrity.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary p-12 rounded-2xl text-white relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <h3 className="text-3xl font-serif italic">Manual Audit Escalation.</h3>
              <p className="text-accent/70 text-sm leading-relaxed font-light font-sans">
                Complex cases can be escalated for structural verification by our resident agronomists.
              </p>
              <button className="w-full bg-white text-primary py-4 rounded-lg font-bold shadow-lg hover:bg-accent transition-colors flex items-center justify-center gap-3">
                <MessageSquare size={18} /> Escalate to Lab Tech
              </button>
            </div>
            <Microscope className="absolute -bottom-10 -right-10 text-white/5 w-64 h-64 -rotate-12 transition-transform group-hover:rotate-0 duration-1000" />
          </div>
        </div>
      </div>
    </div>
  );
}
