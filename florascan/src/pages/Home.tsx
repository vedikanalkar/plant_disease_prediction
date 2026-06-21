import { motion } from 'motion/react';
import { Upload, Maximize, Sprout, Microscope, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pt-24 bg-surface min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent z-10"></div>
          <img
            className="w-full h-full object-cover grayscale opacity-20 scale-110"
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=2000"
            alt="Botanical background"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center space-y-10"
          >
            <div className="space-y-6">
              <span className="inline-block text-[10px] uppercase tracking-[0.3em] font-bold text-secondary text-primary/60">
                Advanced Neural Diagnostics — v2.4
              </span>
              <h1 className="text-6xl md:text-8xl font-semibold text-primary leading-[1.1] font-serif tracking-tight">
                Identify Plant Diseases <span className="italic font-light">in Seconds</span>
              </h1>
              <p className="text-xl text-on-surface-variant max-w-lg leading-relaxed font-sans font-light">
                Protect your crops and garden with FloraScan. Our mobile laboratory uses precision imaging to diagnose pathology and provide expert treatment advice instantly.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/dashboard" className="btn-primary flex items-center justify-center gap-3">
                <Upload size={20} />
                Begin Diagnosis
              </Link>
              <Link to="/about" className="btn-secondary">
                Our Methodology
              </Link>
            </div>

            <div className="flex gap-12 pt-8 border-t border-accent/10">
              <div className="space-y-1">
                <div className="text-2xl font-serif font-semibold italic text-primary">42.5M+</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Specimens Audited</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-serif font-semibold italic text-primary">99.4%</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">Neural Precision</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="glass-card p-6 rounded-2xl relative z-10 bg-white border border-accent/20">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-white relative group grayscale hover:grayscale-0 transition-all duration-1000">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDztJmQwDlKnpG_TCF5Ba5v-DnK9FFoQ_Si8MZePgPaEwGfdx_iAXTcarX4OeknIindPKX5OkoL37x3cNZ71RMVpHWo2l3QuJ_9DHq4M4gg-oNqV4PLYTK28mLjrxS4JpLkRV_DhAo7Cd2PxHHV1r3Mnx0RExBNxDB435t4QP-TWrWjKbW1mB5Xcz5pNXj9zIXcyhhmXLq1F8J1VMDtVK7wXu105UzigKFbkdfcVj9Y2cNuCsapHTy-x4r_cgwdUEEaZPAXbtWkrVmV"
                  alt="Pathogen sample"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2 border border-accent/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></div>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Pathogen</span>
                </div>
              </div>
              <div className="mt-8 space-y-4 px-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-3xl font-serif italic text-primary">Late Blight</h3>
                  <span className="text-[10px] font-bold text-primary uppercase">Scan Result — 001</span>
                </div>
                <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                  Systemic necrosis detected on Lycopersicon esculentum foliage. Urgent structural intervention suggested.
                </p>
                <div className="pt-4 border-t border-accent/10">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">
                    <span>Calibration Confidence</span>
                    <span>98%</span>
                  </div>
                  <div className="w-full h-1 bg-accent/10 rounded-full overflow-hidden">
                    <div className="w-[98%] h-full bg-secondary"></div>
                  </div>
                </div>
              </div>
            </div>
            {/* Minimalist Accents */}
            <div className="dot-pattern absolute -top-12 -right-12 w-48 h-48 opacity-10 -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* Grid Features */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { id: '01', title: 'Capture Specimen', desc: 'Secure high-fidelity imaging of the affected foliage under neutral, diffuse lighting conditions.' },
              { id: '02', title: 'Neural Analysis', desc: 'Our architectural neural networks cross-reference data points against known botanical frameworks.' },
              { id: '03', title: 'Resolution Protocol', desc: 'Synthesized reports delivered with certified intervention and treatment protocols.' },
            ].map((step) => (
              <div key={step.id} className="space-y-8 group">
                <div className="text-5xl font-serif italic text-accent/30 group-hover:text-accent transition-colors duration-500">{step.id}</div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-serif text-primary font-semibold">{step.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Segment */}
      <section className="max-w-7xl mx-auto px-6 py-32 border-t border-accent/10 sm:px-16">
        <div className="bg-primary-container rounded-[1.5rem] p-12 sm:p-20 text-center space-y-10 relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-6xl font-serif text-on-primary-container leading-tight">Start Protecting Your <br />Agricultural Heritage Today</h2>
            <p className="text-on-primary-container/70 text-lg max-w-xl mx-auto leading-relaxed font-light">
              Free access for independent cultivators. Professional datasets available for industrial-scale operations.
            </p>
            <div className="pt-8 flex flex-wrap justify-center gap-6">
              <Link to="/dashboard" className="bg-white text-primary px-12 py-5 rounded-lg font-bold hover:scale-105 transition-transform">
                Get Started Free
              </Link>
              <button className="bg-transparent border border-white/20 text-white px-12 py-5 rounded-lg font-bold hover:bg-white/10 transition-colors">
                Contact Laboratory
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-12 opacity-5 scale-150">
            <Maximize size={400} strokeWidth={1} />
          </div>
        </div>
      </section>
    </div>
  );
}
