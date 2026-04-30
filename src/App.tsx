/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { TRACKS } from './constants';
import { motion } from 'motion/react';
import { Terminal, Cpu, Activity } from 'lucide-react';

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [score, setScore] = useState(0);
  
  const currentTrack = useMemo(() => TRACKS[currentTrackIndex], [currentTrackIndex]);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black text-neon-cyan p-4 overflow-hidden md:p-8 crt-flicker screen-tear">
      {/* Static Overlay & Noise */}
      <div className="static-overlay" />
      
      {/* Hex Background Grid */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle, #00ffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
      />

      {/* Header / System Header */}
      <header className="relative z-10 w-full max-w-6xl flex justify-between items-end border-b-2 border-neon-cyan mb-8 pb-2">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono leading-none opacity-50 uppercase tracking-[0.3em]">Protocol Layer 7 // Active</span>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase leading-none glitch-text" data-text="NEON_RHYTHM_OS">
            NEON_RHYTHM_OS
          </h1>
        </div>
        
        <div className="flex gap-12 font-mono text-[11px] uppercase opacity-70">
          <div className="flex items-center gap-2">
            <Cpu className="w-3 h-3 text-neon-magenta" />
            <span>Core_Sync: 99.82%</span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-neon-green" />
            <span>N_Node: 0x8F2</span>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Diagnostics */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="border border-neon-magenta p-4 bg-neon-magenta/5 aspect-square flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold tracking-widest uppercase text-neon-magenta">Buffer_State</span>
              <Terminal className="w-4 h-4 text-neon-magenta" />
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-black italic text-neon-magenta leading-none">{score}</span>
              <span className="text-[10px] opacity-60 text-neon-magenta">BIT_FRAGMENTS_COLLECTED</span>
            </div>
          </div>

          <div className="border border-neon-cyan/30 p-4 font-mono text-[10px] space-y-2 opacity-60">
            <p className="text-neon-cyan font-bold tracking-tighter mb-1">[SYSTEM_DIRECTIVES]</p>
            <p>1. INGEST_PHOTONS (YEL)</p>
            <p>2. AVOID_WALL_SYNC_ERR</p>
            <p>3. MODULATE_WAVE_STRUCT</p>
          </div>
        </div>

        {/* Center: The Grid */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-2 border-2 border-neon-cyan shadow-[0_0_30px_rgba(0,255,255,0.2)]"
          >
            <SnakeGame 
              onScoreChange={setScore} 
              gameColor={currentTrack.color} 
            />
          </motion.div>
        </div>

        {/* Right Column: Audio Subsystem */}
        <div className="lg:col-span-3">
          <div className="border border-neon-green/30 p-4 bg-neon-green/5 mb-4">
            <span className="text-[10px] font-bold tracking-widest uppercase block mb-4 text-neon-green">Audio_Kernel</span>
            <MusicPlayer 
              currentTrackIndex={currentTrackIndex}
              onTrackChange={setCurrentTrackIndex}
              gameColor={currentTrack.color}
            />
          </div>
        </div>
      </main>

      {/* Footer Interface */}
      <footer className="relative z-10 w-full max-w-6xl mt-12 grid grid-cols-4 border-t border-neon-cyan/20 pt-2 font-mono text-[9px] uppercase opacity-40">
        <span>S_TIME: {new Date().toLocaleTimeString()}</span>
        <span className="text-center">ENCRYPTION: AES-256-GCM</span>
        <span className="text-center">VOLTAGE: 1.25V // STABLE</span>
        <span className="text-right">OS_VER: 0.9.1-BETA</span>
      </footer>
    </div>
  );
}
