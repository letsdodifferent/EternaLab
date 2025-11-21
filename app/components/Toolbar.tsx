"use client";

import { Settings, Star, LineChart } from "lucide-react";
import { useState } from "react";
import { TickerSettingsModal } from "./modals/TickerSettingsModal";

export function Toolbar() {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    return (
        <div className="border-b border-[#1f2225] bg-[#0a0b0d]">
            <div className="max-w-[1920px] mx-auto px-6">
                <div className="flex items-center h-12">
                    {/* Settings */}
                    <button
                        onClick={() => setIsSettingsOpen(true)}
                        className="h-full px-4 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors border-r border-[#1f2225]"
                    >
                        <Settings size={18} />
                    </button>
                    <TickerSettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

                    {/* Watchlist */}
                    <button className="h-full px-4 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors border-r border-[#1f2225]">
                        <Star size={18} />
                    </button>

                    {/* Active Platform */}
                    <button className="h-full px-4 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors border-r border-[#1f2225]">
                        <LineChart size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
