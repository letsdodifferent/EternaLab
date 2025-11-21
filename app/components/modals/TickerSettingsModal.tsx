"use client";

import { X, Zap, ChevronDown, ArrowUpDown } from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Switch } from "../ui/switch";
import { cn } from "@/app/lib/utils";

interface TickerSettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type QuickBuyOption = 'never' | 'always' | 'hover';

export function TickerSettingsModal({ isOpen, onClose }: TickerSettingsModalProps) {
    const [mounted, setMounted] = useState(false);
    const [quickBuy, setQuickBuy] = useState<QuickBuyOption>('never');
    const [showActiveCaps, setShowActiveCaps] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    if (!mounted || !isOpen) return null;

    return createPortal(
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] bg-[#14151a] border border-[#27272a] rounded-xl shadow-2xl z-[9999] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-[#27272a]">
                    <h2 className="text-lg font-medium text-white">Ticker Row Settings</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 space-y-8">
                    {/* Show Quickbuy Section */}
                    <div className="space-y-3">
                        <label className="text-sm text-gray-400">Show Quickbuy</label>
                        <div className="grid grid-cols-3 gap-4">
                            {/* Never Option */}
                            <button
                                onClick={() => setQuickBuy('never')}
                                className="group flex flex-col gap-2"
                            >
                                <div className={cn(
                                    "w-full h-20 bg-[#0a0b0d] rounded-lg border flex items-center justify-center transition-all",
                                    quickBuy === 'never' ? "border-[#3b82f6]" : "border-[#27272a] group-hover:border-gray-600"
                                )}>
                                    <div className="flex items-center gap-2 opacity-50">
                                        <div className="w-3 h-3 bg-gray-600 rounded-sm"></div>
                                        <span className="text-xs text-gray-400 font-medium">Ticker</span>
                                    </div>
                                </div>
                                <span className={cn(
                                    "text-xs text-center transition-colors",
                                    quickBuy === 'never' ? "text-white" : "text-gray-500"
                                )}>Never</span>
                            </button>

                            {/* Always Option */}
                            <button
                                onClick={() => setQuickBuy('always')}
                                className="group flex flex-col gap-2"
                            >
                                <div className={cn(
                                    "w-full h-20 bg-[#0a0b0d] rounded-lg border flex items-center justify-center transition-all",
                                    quickBuy === 'always' ? "border-[#3b82f6]" : "border-[#27272a] group-hover:border-gray-600"
                                )}>
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 bg-gray-600 rounded-sm"></div>
                                        <span className="text-xs text-gray-400 font-medium">Ticker</span>
                                        <div className="flex items-center gap-0.5 text-[#3b82f6]">
                                            <Zap size={10} fill="currentColor" />
                                            <span className="text-[10px] font-bold">1.77</span>
                                        </div>
                                    </div>
                                </div>
                                <span className={cn(
                                    "text-xs text-center transition-colors",
                                    quickBuy === 'always' ? "text-white" : "text-gray-500"
                                )}>Always</span>
                            </button>

                            {/* On Hover Option */}
                            <button
                                onClick={() => setQuickBuy('hover')}
                                className="group flex flex-col gap-2"
                            >
                                <div className={cn(
                                    "w-full h-20 bg-[#0a0b0d] rounded-lg border flex items-center justify-center transition-all",
                                    quickBuy === 'hover' ? "border-[#3b82f6]" : "border-[#27272a] group-hover:border-gray-600"
                                )}>
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 bg-gray-600 rounded-sm"></div>
                                        <span className="text-xs text-gray-400 font-medium">Ticker</span>
                                        <div className="flex items-center gap-0.5 text-[#3b82f6]">
                                            <Zap size={10} fill="currentColor" />
                                            <span className="text-[10px] font-bold">1.77</span>
                                        </div>
                                    </div>
                                </div>
                                <span className={cn(
                                    "text-xs text-center transition-colors",
                                    quickBuy === 'hover' ? "text-white" : "text-gray-500"
                                )}>On Hover</span>
                            </button>
                        </div>
                    </div>

                    {/* Active Positions Toggle */}
                    <div className="flex items-center justify-between">
                        <label className="text-sm text-gray-400">Show Active Positions Market Caps</label>
                        <Switch
                            checked={showActiveCaps}
                            onCheckedChange={setShowActiveCaps}
                        />
                    </div>

                    {/* Sort Watchlist */}
                    <div className="flex items-center justify-between">
                        <label className="text-sm text-gray-400">Sort Watchlist By</label>
                        <div className="flex items-center gap-2">
                            <button className="flex items-center gap-2 px-3 py-2 bg-[#0a0b0d] border border-[#27272a] rounded-lg text-sm text-white min-w-[140px] justify-between hover:border-gray-600 transition-colors">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 border border-white/20 rotate-45 rounded-[1px]"></div>
                                    <span>Price</span>
                                </div>
                                <ChevronDown size={14} className="text-gray-500" />
                            </button>
                            <button className="p-2 bg-[#0a0b0d] border border-[#27272a] rounded-lg text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
                                <ArrowUpDown size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 pt-0">
                    <button
                        onClick={onClose}
                        className="w-full py-3 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-medium rounded-xl transition-colors"
                    >
                        Done
                    </button>
                </div>
            </div>
        </>,
        document.body
    );
}
