"use client"

import { Monitor, Wifi, Globe, MessageSquare, X, FileText, Settings, Wallet, Twitter, Activity, LayoutGrid } from "lucide-react";

export function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 right-0 bg-[#0a0b0d] border-t border-[#1f2225] px-4 py-1.5 z-50 flex items-center justify-between text-[11px] font-medium text-gray-400">
            {/* Left Section */}
            <div className="flex items-center gap-4">
                <button className="flex items-center gap-1.5 px-2 py-1 bg-blue-600/20 text-blue-400 rounded border border-blue-600/30 hover:bg-blue-600/30 transition-colors">
                    <span>PRESET 1</span>
                </button>

                <div className="flex items-center gap-1 px-2 py-1 hover:bg-white/5 rounded cursor-pointer">
                    <LayoutGrid size={12} />
                    <span>1 = 0</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </div>

                <div className="h-4 w-px bg-[#27272a]"></div>

                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <Settings size={12} />
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <Wallet size={12} />
                        <span>Wallet</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <Twitter size={12} />
                        <span>Twitter</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <Globe size={12} />
                        <span>Discover</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <Activity size={12} />
                        <span>Pulse</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <span>PnL</span>
                    </button>
                </div>

                <div className="h-4 w-px bg-[#27272a]"></div>

                {/* Financial Stats */}
                <div className="flex items-center gap-3 font-mono">
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                        <span className="text-orange-400">$87.4K</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="text-gray-500">$2885</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="text-green-400">$134.42</span>
                    </div>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                    <span className="text-gray-500">$55.2K</span>
                    <div className="flex items-center gap-1">
                        <span className="text-gray-500">0.0₂4</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-gray-500">0.0203</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                        <span>Connection is stable</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-2 py-0.5 hover:bg-white/5 rounded cursor-pointer">
                        <span>GLOBAL</span>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </div>
                </div>

                <div className="h-4 w-px bg-[#27272a]"></div>

                <div className="flex items-center gap-3">
                    <Monitor size={12} className="hover:text-white cursor-pointer" />
                    <Globe size={12} className="hover:text-white cursor-pointer" />
                    <MessageSquare size={12} className="hover:text-white cursor-pointer" />
                    <X size={12} className="hover:text-white cursor-pointer" />
                    <FileText size={12} className="hover:text-white cursor-pointer" />
                </div>
            </div>
        </footer>
    );
}
