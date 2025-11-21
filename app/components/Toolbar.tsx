"use client";

import { Settings, Star, LineChart } from "lucide-react";
import { useState } from "react";
import { TickerSettingsModal } from "./modals/TickerSettingsModal";

export function Toolbar() {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [activeButton, setActiveButton] = useState<string | null>(null);

    return (
        <div className="border-b border-[#1a1b1e] bg-[#0a0b0d]">
            <div className="max-w-[1920px] mx-auto px-6">
                <div className="flex items-center h-10">
                    {/* Settings */}
                    <button
                        onClick={() => {
                            setIsSettingsOpen(true);
                            setActiveButton('settings');
                        }}
                        className={`h-full px-3.5 flex items-center justify-center transition-colors border-r border-[#1a1b1e] relative group ${activeButton === 'settings' || isSettingsOpen
                                ? 'bg-[#1a1b1e] text-white'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <Settings size={18} strokeWidth={1.5} />
                        <span className="absolute left-full ml-2 px-3 py-1.5 bg-[#14151a] border border-[#27272a] rounded-md text-sm text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                            Settings
                        </span>
                    </button>
                    <TickerSettingsModal
                        isOpen={isSettingsOpen}
                        onClose={() => {
                            setIsSettingsOpen(false);
                            setActiveButton(null);
                        }}
                    />

                    {/* Watchlist */}
                    <button
                        onClick={() => setActiveButton(activeButton === 'watchlist' ? null : 'watchlist')}
                        className={`h-full px-3.5 flex items-center justify-center transition-colors border-r border-[#1a1b1e] relative group ${activeButton === 'watchlist'
                                ? 'bg-[#1a1b1e] text-white'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <Star size={18} strokeWidth={1.5} />
                        <span className="absolute left-full ml-2 px-3 py-1.5 bg-[#14151a] border border-[#27272a] rounded-md text-sm text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                            Watchlist
                        </span>
                    </button>

                    {/* Active Platform */}
                    <button
                        onClick={() => setActiveButton(activeButton === 'platform' ? null : 'platform')}
                        className={`h-full px-3.5 flex items-center justify-center transition-colors border-r border-[#1a1b1e] relative group ${activeButton === 'platform'
                                ? 'bg-[#1a1b1e] text-white'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <LineChart size={18} strokeWidth={1.5} />
                        <span className="absolute left-full ml-2 px-3 py-1.5 bg-[#14151a] border border-[#27272a] rounded-md text-sm text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                            Active Platform
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
