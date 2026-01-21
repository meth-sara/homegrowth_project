
import React, { useState, useRef } from 'react';
import { Camera, Upload, AlertCircle, CheckCircle2, RefreshCcw, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { diagnosePlant } from '../services/gemini';
import { DiagnosisResult } from '../types';

const AIDoctor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const diagnosis = await diagnosePlant(image);
      setResult(diagnosis);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please try again with a clearer photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-slate-800 mb-2">AI Plant Doctor</h2>
        <p className="text-lg text-slate-500">Snap a photo of your plant's leaves for instant diagnosis and organic cures.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div 
            className={`aspect-square rounded-[40px] border-4 border-dashed relative overflow-hidden flex flex-col items-center justify-center transition-all ${
              image ? 'border-green-500' : 'border-slate-200 bg-white hover:border-green-400'
            }`}
          >
            {image ? (
              <>
                <img src={image} className="w-full h-full object-cover" alt="Captured plant" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => setImage(null)}
                    className="bg-white/90 backdrop-blur-md p-4 rounded-2xl text-red-500 font-bold flex items-center gap-2"
                  >
                    <RefreshCcw size={20} /> Reset
                  </button>
                </div>
              </>
            ) : (
              <div className="p-10 text-center">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-6 mx-auto">
                  <Camera size={40} />
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">Upload or Take Photo</h4>
                <p className="text-slate-400 mb-8 max-w-xs mx-auto">Position the leaf clearly in focus under good lighting for best results.</p>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-green-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-green-700 transition-all shadow-xl shadow-green-200"
                >
                  Choose Image
                </button>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileUpload} 
            />
          </div>

          <button
            onClick={runAnalysis}
            disabled={!image || isAnalyzing}
            className={`w-full py-5 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-3 ${
              !image || isAnalyzing 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-[#16a34a] text-white hover:bg-green-700 shadow-xl shadow-green-100'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="animate-spin" size={28} />
                Analyzing...
              </>
            ) : (
              'Diagnose Plant'
            )}
          </button>
        </div>

        <div className="bg-white rounded-[40px] p-8 shadow-soft border border-slate-100 flex flex-col justify-center min-h-[400px]">
          <AnimatePresence mode="wait">
            {!image && !isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mx-auto">
                  <AlertCircle size={32} />
                </div>
                <p className="text-slate-400 font-medium">Results will appear here after analysis.</p>
              </motion.div>
            )}

            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="h-full bg-green-500"
                  />
                </div>
                <div className="space-y-4">
                  <div className="h-6 bg-slate-50 rounded-lg w-3/4 animate-pulse" />
                  <div className="h-4 bg-slate-50 rounded-lg w-full animate-pulse" />
                  <div className="h-4 bg-slate-50 rounded-lg w-full animate-pulse" />
                  <div className="h-4 bg-slate-50 rounded-lg w-5/6 animate-pulse" />
                </div>
                <p className="text-center text-green-600 font-bold">Scanning symptoms using AI neural network...</p>
              </motion.div>
            )}

            {result && !isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 text-green-600 mb-2">
                  <CheckCircle2 size={24} />
                  <span className="font-bold text-sm uppercase tracking-widest">Analysis Complete</span>
                </div>
                
                <h3 className="text-3xl font-black text-slate-800">{result.diagnosis}</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Identified Symptoms</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.symptoms.map((s, idx) => (
                        <span key={idx} className="bg-slate-100 px-3 py-1 rounded-full text-sm font-medium text-slate-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-3xl p-6 border border-green-100">
                    <h4 className="text-xs font-black text-green-800 uppercase tracking-widest mb-2">Organic Treatment</h4>
                    <p className="text-green-900 leading-relaxed font-medium">{result.cure}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-sm text-slate-400">Confidence Score</span>
                    <span className="text-sm font-bold text-green-600">{Math.round(result.confidence * 100)}% Match</span>
                  </div>
                </div>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="bg-red-50 p-6 rounded-3xl border border-red-100 text-center space-y-4"
              >
                <AlertCircle className="text-red-500 mx-auto" size={32} />
                <p className="text-red-700 font-bold">{error}</p>
                <button onClick={() => setError(null)} className="text-red-600 underline font-medium">Try Again</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AIDoctor;
