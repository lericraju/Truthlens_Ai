import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Upload, FileImage, FileVideo, FileAudio, 
  ShieldCheck, AlertTriangle, XCircle, 
  Search, Activity, Lock, Zap, ChevronRight, 
  CheckCircle2, PlayCircle, Image as ImageIcon,
  Music, ShieldAlert, Shield
} from 'lucide-react';

type MediaType = 'image' | 'video' | 'audio' | null;
type AnalysisResult = {
  score: number;
  status: 'Real' | 'Suspicious' | 'AI Generated';
  explanation: string;
} | null;

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [mediaPreviewUrl, setMediaPreviewUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<MediaType>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult>(null);
  const [dragActive, setDragActive] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    setFile(selectedFile);
    setResult(null);
    
    // Determine type
    if (selectedFile.type.startsWith('image/')) setMediaType('image');
    else if (selectedFile.type.startsWith('video/')) setMediaType('video');
    else if (selectedFile.type.startsWith('audio/')) setMediaType('audio');
    else setMediaType(null);

    // Create preview
    const url = URL.createObjectURL(selectedFile);
    setMediaPreviewUrl(url);
  };

  const clearFile = () => {
    setFile(null);
    setMediaPreviewUrl(null);
    setMediaType(null);
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const analyzeMedia = () => {
    if (!file) return;
    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI analysis
    setTimeout(() => {
      const randomScore = Math.floor(Math.random() * 100);
      let status: 'Real' | 'Suspicious' | 'AI Generated' = 'Real';
      let explanation = '';

      if (randomScore > 85) {
        status = 'Real';
        explanation = 'No significant traces of AI manipulation detected. The media exhibits natural noise patterns, consistent lighting, and organic artifacts typical of authentic recordings.';
      } else if (randomScore > 40) {
        status = 'Suspicious';
        explanation = 'Some anomalies detected in the media structure. There are inconsistencies in compression artifacts or subtle unnatural patterns that warrant further human review.';
      } else {
        status = 'AI Generated';
        explanation = 'Strong indicators of AI generation found. The media contains synthetic noise profiles, unnatural edge blending, and structural patterns highly correlated with generative models.';
      }

      setResult({
        score: randomScore,
        status,
        explanation
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (mediaPreviewUrl) URL.revokeObjectURL(mediaPreviewUrl);
    };
  }, [mediaPreviewUrl]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Search className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">TruthLens<span className="text-blue-500">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors hidden sm:block">Log in</button>
            <button className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors shadow-[0_0_15px_rgba(37,99,235,0.3)]">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 -z-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
                <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                Next-Gen Deepfake Detection
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
                Uncover the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Truth</span> in Media
              </h1>
              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
                Advanced AI analysis to instantly detect deepfakes, synthetic voices, and AI-generated images with 99.9% accuracy.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Upload & Analysis Section */}
        <section id="analyze" className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl backdrop-blur-sm relative overflow-hidden">
            {/* Decorative background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-md h-32 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>
            
            {!file ? (
              <div 
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 ${
                  dragActive ? 'border-blue-500 bg-blue-500/5' : 'border-slate-700 hover:border-slate-600 hover:bg-slate-800/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  onChange={handleChange}
                  accept="image/*,video/*,audio/*"
                />
                <div className="pointer-events-none flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-6 shadow-inner">
                    <Upload className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Drag & drop media here</h3>
                  <p className="text-slate-400 mb-6 max-w-sm">
                    Upload images, videos, or audio files to analyze for AI generation or manipulation.
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><ImageIcon className="w-4 h-4" /> JPG, PNG</span>
                    <span className="flex items-center gap-1"><PlayCircle className="w-4 h-4" /> MP4, MOV</span>
                    <span className="flex items-center gap-1"><Music className="w-4 h-4" /> MP3, WAV</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                      {mediaType === 'image' && <FileImage className="w-6 h-6 text-blue-400" />}
                      {mediaType === 'video' && <FileVideo className="w-6 h-6 text-purple-400" />}
                      {mediaType === 'audio' && <FileAudio className="w-6 h-6 text-emerald-400" />}
                      {!mediaType && <Upload className="w-6 h-6 text-slate-400" />}
                    </div>
                    <div className="overflow-hidden">
                      <h3 className="text-lg font-medium text-white truncate max-w-[200px] md:max-w-md">{file.name}</h3>
                      <p className="text-sm text-slate-400">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button 
                    onClick={clearFile}
                    className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    disabled={isAnalyzing}
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>

                {/* Media Preview */}
                {mediaPreviewUrl && !result && !isAnalyzing && (
                  <div className="w-full h-64 bg-slate-950 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center relative">
                    {mediaType === 'image' && <img src={mediaPreviewUrl} alt="Preview" className="max-w-full max-h-full object-contain" />}
                    {mediaType === 'video' && <video src={mediaPreviewUrl} controls className="max-w-full max-h-full" />}
                    {mediaType === 'audio' && <audio src={mediaPreviewUrl} controls className="w-full max-w-md" />}
                  </div>
                )}

                {/* Analysis Loading State */}
                {isAnalyzing && (
                  <div className="w-full h-64 bg-slate-950 rounded-xl border border-blue-500/30 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-500/5 animate-pulse"></div>
                    
                    {/* Scanning line animation */}
                    <motion.div 
                      className="absolute top-0 left-0 w-full h-1 bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.8)]"
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                    />

                    <div className="relative z-10 flex flex-col items-center">
                      <Activity className="w-12 h-12 text-blue-500 mb-4 animate-bounce" />
                      <h3 className="text-xl font-semibold text-white mb-2">Analyzing Media...</h3>
                      <p className="text-slate-400 text-sm">Running through deep neural networks</p>
                    </div>
                  </div>
                )}

                {/* Results Dashboard */}
                {result && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-slate-950 rounded-2xl border border-white/10 overflow-hidden"
                  >
                    <div className={`p-6 border-b ${
                      result.status === 'Real' ? 'border-emerald-500/20 bg-emerald-500/5' :
                      result.status === 'Suspicious' ? 'border-amber-500/20 bg-amber-500/5' :
                      'border-red-500/20 bg-red-500/5'
                    }`}>
                      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                            result.status === 'Real' ? 'bg-emerald-500/20 text-emerald-400' :
                            result.status === 'Suspicious' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {result.status === 'Real' && <ShieldCheck className="w-8 h-8" />}
                            {result.status === 'Suspicious' && <AlertTriangle className="w-8 h-8" />}
                            {result.status === 'AI Generated' && <ShieldAlert className="w-8 h-8" />}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">Analysis Result</p>
                            <h2 className={`text-3xl font-bold ${
                              result.status === 'Real' ? 'text-emerald-400' :
                              result.status === 'Suspicious' ? 'text-amber-400' :
                              'text-red-400'
                            }`}>{result.status}</h2>
                          </div>
                        </div>
                        
                        <div className="text-center md:text-right">
                          <div className="inline-flex items-baseline gap-1">
                            <span className="text-5xl font-bold text-white">{result.score}</span>
                            <span className="text-xl text-slate-500">/100</span>
                          </div>
                          <p className="text-sm text-slate-400 mt-1">Authenticity Score</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h4 className="text-sm font-medium text-slate-300 uppercase tracking-wider mb-3">Explanation</h4>
                      <p className="text-slate-300 leading-relaxed bg-slate-900/50 p-4 rounded-xl border border-white/5">
                        {result.explanation}
                      </p>
                      
                      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
                          <div className="text-xs text-slate-500 mb-1">Metadata Analysis</div>
                          <div className="text-sm font-medium text-slate-300 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Complete
                          </div>
                        </div>
                        <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
                          <div className="text-xs text-slate-500 mb-1">Noise Pattern</div>
                          <div className="text-sm font-medium text-slate-300 flex items-center gap-2">
                            {result.status === 'AI Generated' ? <XCircle className="w-4 h-4 text-red-500" /> : <CheckCircle2 className="w-4 h-4 text-emerald-500" />} 
                            {result.status === 'AI Generated' ? 'Synthetic' : 'Natural'}
                          </div>
                        </div>
                        <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
                          <div className="text-xs text-slate-500 mb-1">Spectral Analysis</div>
                          <div className="text-sm font-medium text-slate-300 flex items-center gap-2">
                            {result.status === 'Real' ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertTriangle className="w-4 h-4 text-amber-500" />}
                            {result.status === 'Real' ? 'Consistent' : 'Anomalies Found'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {!result && !isAnalyzing && (
                  <button 
                    onClick={analyzeMedia}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2"
                  >
                    <Search className="w-5 h-5" />
                    Analyze Media
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 border-t border-white/5 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Enterprise-Grade Detection</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Our multi-modal AI models analyze thousands of parameters to detect even the most sophisticated manipulations.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Zap className="w-6 h-6 text-blue-400" />,
                  title: "Real-time Analysis",
                  desc: "Get results in seconds. Our optimized infrastructure processes high-resolution media instantly."
                },
                {
                  icon: <Shield className="w-6 h-6 text-blue-400" />,
                  title: "Multi-Modal Models",
                  desc: "We don't just look at pixels. We analyze audio frequencies, visual artifacts, and metadata simultaneously."
                },
                {
                  icon: <Lock className="w-6 h-6 text-blue-400" />,
                  title: "Privacy First",
                  desc: "Your media is never stored or used for training. All analysis is ephemeral and secure."
                }
              ].map((feature, i) => (
                <div key={i} className="bg-slate-900/50 border border-white/5 p-8 rounded-2xl hover:bg-slate-900 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 border-t border-white/5 bg-slate-900/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">About TruthLens AI</h2>
            <p className="text-lg text-slate-400 leading-relaxed mb-8">
              In an era where generative AI makes it increasingly difficult to distinguish fact from fiction, TruthLens AI provides the tools needed to verify digital reality. Founded by researchers in computer vision and adversarial machine learning, our mission is to restore trust in digital media.
            </p>
            <div className="inline-flex items-center gap-2 text-blue-400 font-medium hover:text-blue-300 cursor-pointer transition-colors">
              Read our whitepaper <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
              <Search className="w-3 h-3 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">TruthLens<span className="text-blue-500">AI</span></span>
          </div>
          <div className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} TruthLens AI. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
