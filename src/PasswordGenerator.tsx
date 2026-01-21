/**
 * @project OVIC SECURE PRO
 * @author PlonoXx
 * @github PlonoXxcoder
 * @identity CLASSIC VISUAL EDITION
 */

// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw, CheckCircle, Zap, Shield, Eye, EyeOff, AlertTriangle, Download } from 'lucide-react';

const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [batchCount, setBatchCount] = useState(5);
  const [batchPasswords, setBatchPasswords] = useState([]);
  const [options, setOptions] = useState({ uppercase: true, lowercase: true, numbers: true, symbols: true });
  const [strength, setStrength] = useState({ score: 0, label: '', color: '' });
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [showBatch, setShowBatch] = useState(false);

  const playSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.connect(g);
      g.connect(ctx.destination);
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      g.gain.setValueAtTime(0.05, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) { console.error(e); }
  };

  const gen = (l, opt) => {
    let c = '';
    if (opt.lowercase) c += 'abcdefghijklmnopqrstuvwxyz';
    if (opt.uppercase) c += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (opt.numbers) c += '0123456789';
    if (opt.symbols) c += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!c) return '';
    const a = new Uint32Array(l);
    window.crypto.getRandomValues(a);
    return Array.from(a).map(x => c[x % c.length]).join('');
  };

  const calc = (p) => {
    let s = 0;
    if (p.length >= 12) s += 2;
    if (/[A-Z]/.test(p)) s += 2;
    if (/[0-9]/.test(p)) s += 2;
    if (/[^a-zA-Z0-9]/.test(p)) s += 2;
    if (/(123|abc|password|qwerty)/i.test(p)) return { label: 'Compromis', color: 'from-red-500 to-red-600', score: 1, alert: true };
    if (s <= 4) return { label: 'Faible', color: 'from-orange-500 to-orange-600', score: s };
    if (s <= 6) return { label: 'Moyen', color: 'from-yellow-500 to-yellow-600', score: s };
    return { label: 'Très Fort', color: 'from-green-500 to-green-600', score: s };
  };

  const update = () => {
    const p = gen(length, options);
    setPassword(p);
    setStrength(calc(p));
  };

  const copy = (t) => {
    navigator.clipboard.writeText(t);
    setCopied(true);
    playSound();
    setTimeout(() => setCopied(false), 2000);
  };

  const batch = () => {
    setBatchPasswords(Array.from({ length: batchCount }, () => gen(length, options)));
    setShowBatch(true);
  };

  const download = () => {
    const blob = new Blob([batchPasswords.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ovic_passwords.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => { update(); }, [length, options]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#1e293b] relative overflow-hidden flex items-center justify-center p-6">
      {/* Background Blobs Original */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
            OVIC SECURE
          </h1>
          <p className="text-slate-300 text-lg opacity-80">Par PlonoXx • Cryptographie Avancée</p>
        </div>

        <div className="bg-slate-800/30 backdrop-blur-xl rounded-3xl border border-slate-700/50 shadow-2xl p-8">
          
          {/* Main Password Area */}
          <div className="mb-8">
            <div className="flex gap-3">
              <div className="flex-1 bg-slate-900/50 rounded-xl px-5 py-4 border border-slate-700/50 flex items-center overflow-hidden">
                <p className={`text-white font-mono text-xl md:text-2xl truncate transition-all ${!isVisible ? 'blur-lg' : 'blur-0'}`}>
                  {password}
                </p>
              </div>
              <button onClick={() => setIsVisible(!isVisible)} className="px-4 bg-slate-700/40 hover:bg-slate-700 text-white rounded-xl transition-all">
                {isVisible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
              <button onClick={() => copy(password)} className="px-6 bg-gradient-to-r from-purple-500 to-indigo-600 hover:scale-105 text-white rounded-xl transition-all flex items-center gap-2 font-bold shadow-lg shadow-purple-500/20">
                {copied ? <CheckCircle size={20} /> : <Copy size={20} />}
                <span>{copied ? 'Copié' : 'Copier'}</span>
              </button>
              <button onClick={update} className="px-4 bg-indigo-500 hover:rotate-180 duration-500 text-white rounded-xl transition-all">
                <RefreshCw size={20} />
              </button>
            </div>
          </div>

          {/* Strength & Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-900/30 rounded-xl p-5 border border-slate-700/50">
              <div className="flex justify-between items-center mb-3">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Force du Secret</span>
                <span className="text-white font-bold">{strength.label}</span>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                <div className={`h-full bg-gradient-to-r ${strength.color} transition-all duration-1000`} style={{ width: `${(strength.score / 8) * 100}%` }} />
              </div>
            </div>
            <div className="bg-slate-900/30 rounded-xl p-5 border border-slate-700/50 flex items-center gap-4">
              <Zap className="text-yellow-400" size={20} />
              <div>
                <p className="text-slate-400 text-[10px] uppercase font-bold">Crack estimé</p>
                <p className="text-white text-sm font-bold">{length > 12 ? 'Des millénaires' : 'Quelques secondes'}</p>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-8">
            <div>
              <div className="flex justify-between text-slate-300 text-sm font-medium mb-4">
                <span>Longueur : <strong className="text-white font-mono">{length}</strong></span>
                <span className="opacity-50 tracking-tighter uppercase text-[10px]">Sécurité max conseillée : 16+</span>
              </div>
              <input type="range" min="8" max="64" value={length} onChange={(e) => setLength(parseInt(e.target.value))} className="w-full h-2 bg-slate-700/50 rounded-full appearance-none cursor-pointer accent-purple-500" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.keys(options).map((opt) => (
                <button
                  key={opt}
                  onClick={() => setOptions({ ...options, [opt]: !options[opt] })}
                  className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${options[opt] ? 'bg-purple-500/10 border-purple-500/50 text-purple-300' : 'bg-transparent border-slate-700 text-slate-500 hover:border-slate-600'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {strength.alert && (
            <div className="mt-8 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 text-red-400 text-xs font-bold uppercase tracking-tighter animate-pulse">
              <AlertTriangle size={16} />
              <span>Séquence Compromise détectée</span>
            </div>
          )}

          {/* Batch Section */}
          <div className="mt-10 pt-8 border-t border-slate-700/50">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <input type="number" min="1" max="25" value={batchCount} onChange={(e) => setBatchCount(parseInt(e.target.value) || 1)} className="w-16 bg-slate-900/50 border border-slate-700 rounded-lg p-2 text-center text-white font-mono focus:border-purple-500 outline-none" />
                <button onClick={batch} className="text-xs font-black text-purple-400 hover:text-purple-300 uppercase tracking-widest transition-colors">Générer un lot</button>
              </div>
              {showBatch && (
                <button onClick={download} className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700 text-[10px] font-bold uppercase rounded-lg transition-all text-slate-300">
                  <Download size={14} /> Exporter .TXT
                </button>
              )}
            </div>

            {showBatch && (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                {batchPasswords.map((p, i) => (
                  <div key={i} className="flex justify-between items-center bg-slate-900/40 p-4 rounded-xl border border-slate-700/30 group hover:border-purple-500/40 transition-all">
                    <span className="font-mono text-xs text-slate-300 truncate max-w-[80%]">{p}</span>
                    <button onClick={() => copy(p)} className="text-[10px] font-black text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity uppercase">Copier</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <footer className="mt-8 text-center opacity-40 hover:opacity-100 transition-opacity">
           <a href="https://github.com/PlonoXxcoder" target="_blank" rel="noreferrer" className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] flex flex-col items-center gap-1">
              <span>OVIC ENGINE v1.0.3 BY PLONOXX</span>
              <span className="text-purple-400 font-mono tracking-normal lowercase opacity-80">github.com/PlonoXxcoder</span>
           </a>
        </footer>
      </div>
    </div>
  );
};

export default PasswordGenerator;