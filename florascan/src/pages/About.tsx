import { motion } from 'motion/react';
import { Microscope, Globe, ShieldCheck, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Data Points', value: '42.5M+' },
    { label: 'Laboratories', value: '12' },
    { label: 'Precision', value: '99.4%' },
  ];

  return (
    <div className="pt-40 pb-24 px-6 md:px-16 max-w-7xl mx-auto bg-surface">
      <header className="mb-32 space-y-8">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] uppercase tracking-[0.3em] font-bold text-secondary/60"
        >
          Section — 00 / Our Ethos
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-8xl font-serif font-semibold tracking-tight leading-[1.1] text-primary"
        >
          The Intersection <br />
          of <span className="italic font-light">Biology</span> & <br />
          Neural Design.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-on-surface-variant max-w-xl font-sans font-light text-xl leading-relaxed"
        >
          FloraScan is a specialized architectural framework for botanical pathology. We leverage precision imaging and sophisticated neural networks to stabilize and protect global agricultural integrity.
        </motion.p>
      </header>

      <div className="grid grid-cols-12 gap-16 mb-40">
        <div className="col-span-12 lg:col-span-8">
          <div className="glass-card aspect-[21/9] rounded-2xl relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-accent/20">
            <img 
              src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=2000" 
              alt="Laboratory" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/5"></div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 flex flex-col justify-center gap-12">
          {stats.map((stat, idx) => (
            <motion.div 
              key={stat.label} 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className="space-y-1 relative"
            >
              <div className="text-4xl font-serif font-semibold italic text-primary">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <section className="grid grid-cols-12 gap-16">
        <div className="col-span-12 lg:col-span-4 space-y-10">
          <div className="space-y-4">
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-secondary">Our Philosophy.</h2>
            <div className="w-12 h-1 bg-accent/30"></div>
          </div>
          <p className="text-on-surface-variant font-sans font-light leading-relaxed text-lg">
            We believe in structural transparency. Every specimen analyzed is a data point contributing to the collective knowledge of planetary health. Our systems are designed to be invisible, fast, and precise—supporting cultivators without complicating their legacy.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: Microscope, title: 'Deep Analysis', text: 'Utilizing advanced imaging techniques adapted for consumer-grade mobile optics.' },
            { icon: Globe, title: 'Global Network', text: 'Distributed processing nodes across three continents ensuring rapid response times for field agents.' },
            { icon: ShieldCheck, title: 'Verified Accuracy', text: 'Triangulated results verified by leading agronomists and laboratory technicians.' },
            { icon: Heart, title: 'Sustainable Growth', text: 'Reducing chemical dependency through hyper-targeted intervention protocols and early detection.' },
          ].map((feature) => (
            <div key={feature.title} className="glass-card p-10 space-y-6 group rounded-2xl hover:bg-white transition-colors border border-accent/10">
              <feature.icon size={28} strokeWidth={1.5} className="text-secondary/40 group-hover:text-secondary transition-colors" />
              <div className="space-y-3">
                <h3 className="text-lg font-serif font-semibold text-primary">{feature.title}</h3>
                <p className="text-sm text-on-surface-variant font-light leading-relaxed">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-40 pt-12 border-t border-accent/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-neutral-400">
        <div className="flex items-center gap-4">
          <span className="text-secondary">EST. 2024</span>
          <span className="w-1 h-1 bg-accent/30 rounded-full"></span>
          <span>Tokyo Laboratory</span>
        </div>
        <div className="flex gap-8">
          <span>Neural Systems V2.4</span>
          <span>Open Protocol</span>
        </div>
      </footer>
    </div>
  );
}
