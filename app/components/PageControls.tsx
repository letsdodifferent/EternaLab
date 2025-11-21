"use client";

import { Bookmark, Volume2, ChevronDown, Keyboard, Settings, Wallet } from "lucide-react";
import { DisplayMenu } from "./DisplayMenu";
import { cn } from "@/app/lib/utils";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { setSelectedChain } from "@/app/lib/features/ui/uiSlice";
import { useState } from "react";
import { BlacklistModal } from "./modals/BlacklistModal";
import { HotkeysModal } from "./modals/HotkeysModal";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "./ui/tooltip";

export function PageControls() {
    const dispatch = useAppDispatch();
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);
    const [isBlacklistModalOpen, setIsBlacklistModalOpen] = useState(false);
    const [isHotkeysModalOpen, setIsHotkeysModalOpen] = useState(false);

    return (
        <div className="flex items-center justify-between mb-4 bg-[#0d0e11] px-4 py-2.5 rounded-lg border border-[#1a1b1e]">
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
                {/* Display Dropdown */}
                <DisplayMenu />

                {/* Bookmark / Blacklist Icon */}
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button
                                onClick={() => setIsBlacklistModalOpen(true)}
                                className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1b1e] rounded-md transition-colors"
                            >
                                <Bookmark size={16} />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="bg-[#1a1b1e] border-gray-800 text-gray-300 text-xs">
                            <p>Blacklist dev, handle, keywords</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>

                <BlacklistModal
                    isOpen={isBlacklistModalOpen}
                    onClose={() => setIsBlacklistModalOpen(false)}
                />

                {/* Keyboard / Hotkeys Icon */}
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button
                                onClick={() => setIsHotkeysModalOpen(true)}
                                className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1b1e] rounded-md transition-colors"
                            >
                                <Keyboard size={16} />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="bg-[#1a1b1e] border-gray-800 text-gray-300 text-xs">
                            <p>Pulse Hotkeys</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>

                <HotkeysModal
                    isOpen={isHotkeysModalOpen}
                    onClose={() => setIsHotkeysModalOpen(false)}
                />

                {/* Volume */}
                <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1b1e] rounded-md transition-colors">
                    <Volume2 size={16} />
                </button>

                {/* Settings */}
                <button className="p-2 text-gray-400 hover:text-white hover:bg-[#1a1b1e] rounded-md transition-colors">
                    <Settings size={16} />
                </button>

                {/* Wallet Pill */}
                <button className="flex items-center gap-2 px-3 py-2 text-sm text-white hover:bg-[#1a1b1e] rounded-lg transition-colors border border-[#27272a] ml-2">
                    <div className="flex items-center gap-1.5">
                        <Wallet size={16} className="text-gray-400" />
                        <span className="text-white font-medium">1</span>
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
