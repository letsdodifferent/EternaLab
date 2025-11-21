"use client";

import { HelpCircle, Bookmark, Volume2, Link2, ChevronDown } from "lucide-react";
import { DisplayMenu } from "./DisplayMenu";
import { cn } from "@/app/lib/utils";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { setSelectedChain } from "@/app/lib/features/ui/uiSlice";

export function PageControls() {
    const dispatch = useAppDispatch();
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);

    return (
        <div className="flex items-center justify-between mb-4 bg-[#0a0b0d] px-4 py-2.5 rounded-lg border border-[#1f2225]">
            <div className="flex items-center gap-4">
                <h1 className="text-base font-semibold text-white">Pulse</h1>
                <div className="flex items-center gap-2">
                    {/* Solana Selector */}
                    <button
                        onClick={() => dispatch(setSelectedChain('SOL'))}
                        className={cn(
                            "p-1.5 rounded-full transition-all hover:bg-[#1a1b1e]",
                            selectedChain === 'SOL' ? "opacity-100" : "opacity-50 hover:opacity-100"
                        )}
                    >
                        <img src="/solana-logo.png" alt="Solana" className="w-5 h-5 object-contain" />
                    </button>

                    {/* BNB Selector */}
                    <button
                        onClick={() => dispatch(setSelectedChain('BNB'))}
                        className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center transition-all bg-[#1a1b1e] border border-[#27272a]",
                            selectedChain === 'BNB' ? "opacity-100 ring-1 ring-[#F3BA2F]/20" : "opacity-50 hover:opacity-100"
                        )}
                    >
                        <img src="/bnb-logo.png" alt="BNB" className="w-5 h-5 object-contain" />
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2">
                {/* Help Icon */}
                <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1b1e] rounded-md transition-colors">
                    <HelpCircle size={16} />
                </button>

                {/* Display Dropdown - using DisplayMenu component */}
                <DisplayMenu />

                {/* Bookmark */}
                <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1b1e] rounded-md transition-colors">
                    <Bookmark size={16} />
                </button>

                {/* Volume */}
                <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1b1e] rounded-md transition-colors">
                    <Volume2 size={16} />
                </button>

                {/* Link */}
                <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1b1e] rounded-md transition-colors">
                    <Link2 size={16} />
                </button>

                {/* Portfolio Summary */}
                <button className="flex items-center gap-2 px-3 py-2 text-sm text-white hover:bg-[#1a1b1e] rounded-lg transition-colors border border-[#27272a]">
                    <div className="flex items-center gap-1.5">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <path d="M3 9h18M9 21V9" />
                        </svg>
                        <span className="text-blue-400 font-medium">1</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <img
                            src={selectedChain === 'SOL' ? '/solana-logo.png' : '/bnb-logo.png'}
                            alt={selectedChain}
                            className="w-4 h-4 object-contain"
                        />
                        <span className="text-white font-medium">0</span>
                    </div>
                    <ChevronDown size={14} className="text-gray-400" />
                </button>
            </div>
        </div>
    );
}
