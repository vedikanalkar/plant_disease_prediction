import { motion } from 'motion/react';
import { Upload, Search, Info, Lightbulb, Focus, Maximize, MessageSquare, Loader2, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useRef, ChangeEvent } from 'react';

interface Prediction {
  class: string;
  confidence: number;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      // Note: In real scenarios, localhost might need to be resolved to an external IP
      // or proxied if the user is testing the AIS preview on a different network.
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Server responded with an error. Please ensure the backend is running.');
      }

      const data: Prediction = await response.json();
      
      // Pass the result to the result page via state
      // (Result page will need to be updated to handle this, 
      // or we can use a global store/context)
      navigate('/result', { state: { prediction: data, previewUrl } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Calibration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-16">
      {/* Sidebar: Tips & Support */}
      <aside className="hidden lg:flex flex-col w-80 shrink-0 gap-8">
        <div className="bg-white border border-accent/20 p-8 rounded-xl botanical-shadow">
          <h2 className="text-2xl font-serif text-primary mb-4 leading-tight">Expert Consultation</h2>
          <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
            Connect with our botanical specialists for authenticated laboratory reports and treatment protocols.
          </p>
          <button className="w-full py-3 bg-primary text-white rounded-lg font-bold text-sm hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2">
            <MessageSquare size={18} />
            Consult Agronomist
          </button>
        </div>

        <div className="bg-accent/10 border border-accent/20 p-8 rounded-xl">
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Laboratory News</h4>
          <div className="space-y-4">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-secondary uppercase">Update</span>
              <p className="text-sm font-medium text-primary">Neural model v2.4 deployed for citrus variants.</p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-secondary uppercase">Notice</span>
              <p className="text-sm font-medium text-primary">API latency optimized for spectral imaging.</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content: Diagnostic Upload */}
      <section className="flex-grow flex flex-col items-center">
        <header className="w-full max-w-3xl text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-secondary mb-4 block">New Scan</span>
          <h1 className="text-5xl font-serif text-primary mb-6 leading-tight font-semibold">Plant Health Diagnostic</h1>
          <p className="text-lg text-on-surface-variant max-w-xl mx-auto leading-relaxed">
            Upload a clear photo of the leaf specimen below to execute a neural pathology analysis.
          </p>
        </header>

        {/* Upload Zone */}
        <div className="w-full max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`w-full aspect-[16/10] bg-white border-2 border-dashed rounded-[1.5rem] flex flex-col items-center justify-center p-12 transition-all shadow-sm ${
              previewUrl ? 'border-primary' : 'border-accent/40 hover:border-primary'
            }`}
          >
            {previewUrl ? (
              <div className="relative w-full h-full flex flex-col items-center">
                <div className="flex-grow w-full relative rounded-xl overflow-hidden bg-surface-container">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
                  <button 
                    onClick={clearSelection}
                    className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="mt-8 flex gap-4 w-full justify-center">
                  <button 
                    disabled={isLoading}
                    onClick={handleUpload}
                    className="bg-primary text-white px-10 py-4 rounded-lg font-bold flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-container transition-all"
                  >
                    {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
                    {isLoading ? 'Processing Neural Data...' : 'Analyze Specimen'}
                  </button>
                </div>
              </div>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center text-center cursor-pointer group"
              >
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Upload className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-serif text-primary mb-2">Ingest Specimen Image</h3>
                <p className="text-on-surface-variant mb-8 text-sm max-w-xs">
                  Drag and drop raw data or click to select <br /> (JPG, PNG, HEIC up to 10MB)
                </p>
                <button className="px-8 py-3 bg-white border border-accent/40 text-primary rounded-lg font-bold hover:bg-accent/10 transition-all">
                  Choose File
                </button>
              </div>
            )}
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange}
              accept="image/*"
            />
          </motion.div>

          {error && (
            <div className="mt-4 p-4 bg-error/10 border border-error/20 rounded-lg text-error text-sm font-medium flex items-center gap-2">
              <Info size={16} />
              {error}
            </div>
          )}
        </div>

        {/* Tips Grid */}
        <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: Lightbulb, title: 'Neutral Lighting', desc: 'Ensure the specimen is illuminated by diffuse, natural light to maintain color fidelity.' },
            { icon: Focus, title: 'Structural Focus', desc: 'Align focus on the primary necrosis or symptom patterns for high-frequency capture.' },
            { icon: Maximize, title: 'Scale & Detail', desc: 'Keep the lens 4-6 inches from the surface to enable textural neural processing.' },
          ].map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white rounded-xl border border-accent/10 botanical-shadow flex flex-col gap-4 group hover:border-accent transition-all"
            >
              <tip.icon className="text-secondary group-hover:scale-110 transition-transform" size={24} />
              <div className="space-y-2">
                <h5 className="font-bold text-primary font-serif tracking-tight text-lg">{tip.title}</h5>
                <p className="text-sm text-on-surface-variant leading-relaxed font-sans">{tip.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
