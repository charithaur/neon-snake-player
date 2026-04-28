/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-hidden flex flex-col relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px]"></div>
      </div>

      <header className="relative z-10 p-6 flex justify-between items-center border-b border-white/10 backdrop-blur-sm bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
          </div>
          <h1 className="text-xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            Synth_Snake v1.0
          </h1>
        </div>
        <div className="flex gap-8 text-xs font-mono tracking-tighter hidden sm:flex">
          <div className="flex flex-col items-end">
            <span className="text-gray-500 uppercase">Connection</span>
            <span className="text-green-400">STABLE_LINK</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-gray-500 uppercase">Latency</span>
            <span className="text-white">12ms</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col lg:flex-row gap-6 p-6 overflow-y-auto">
        <aside className="w-full lg:w-72 flex flex-col gap-4 shrink-0 order-2 lg:order-1">
          <MusicPlayer />
        </aside>

        <div className="flex-1 flex flex-col gap-6 order-1 lg:order-2">
          <SnakeGame />
        </div>
      </main>
    </div>
  );
}
