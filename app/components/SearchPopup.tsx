"use client";

import { Search, Clock, TrendingUp, BarChart2, Droplet, GraduationCap, Hand } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/app/lib/utils";

interface SearchPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SearchPopup({ isOpen, onClose }: SearchPopupProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen && inputRef.current) {
            // Small timeout to ensure element is mounted and focused
            setTimeout(() => inputRef.current?.focus(), 10);
        }
    }, [isOpen]);

    // Close on escape key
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

    // Use React Portal to render at the root level to avoid z-index issues
    return createPortal(
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998]"
                onClick={onClose}
            />

            {/* Popup */}
            <div className="fixed top-[15%] left-1/2 -translate-x-1/2 w-[600px] bg-[#14151a] border border-[#27272a] rounded-xl shadow-2xl z-[9999] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Header: Filters & Sort */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#27272a]">
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-1.5 px-2 py-1 bg-[#1a1b1e] hover:bg-[#27272a] border border-[#27272a] rounded text-xs font-medium text-gray-300 transition-colors">
                            <Hand size={12} className="text-green-500" />
                            Four.meme
                        </button>
                        <button className="flex items-center gap-1.5 px-2 py-1 bg-[#1a1b1e] hover:bg-[#27272a] border border-[#27272a] rounded text-xs font-medium text-gray-300 transition-colors">
                            <div className="text-yellow-500">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 22.312L3.64 13.952L6.028 11.564L12 17.536L17.972 11.564L20.36 13.952L12 22.312ZM12 1.688L20.36 10.048L17.972 12.436L12 6.464L6.028 12.436L3.64 10.048L12 1.688ZM22.312 12L19.924 9.612L17.536 12L19.924 14.388L22.312 12ZM1.688 12L4.076 14.388L6.464 12L4.076 9.612L1.688 12ZM12 9.612L14.388 12L12 14.388L9.612 12L12 9.612Z" />
                                </svg>
                            </div>
                            Binance
                        </button>
                        <button className="flex items-center gap-1.5 px-2 py-1 bg-[#1a1b1e] hover:bg-[#27272a] border border-[#27272a] rounded text-xs font-medium text-gray-300 transition-colors">
                            <GraduationCap size={12} className="text-gray-400" />
                            Graduated
                        </button>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>Sort by</span>
                        <div className="flex items-center gap-2">
                            <button className="hover:text-white transition-colors"><Clock size={14} /></button>
                            <button className="hover:text-white transition-colors"><TrendingUp size={14} /></button>
                            <button className="text-blue-500 bg-blue-500/10 p-1 rounded"><BarChart2 size={14} /></button>
                            <button className="hover:text-white transition-colors"><Droplet size={14} /></button>
                        </div>
                    </div>
                </div>

                {/* Search Input */}
                <div className="relative border-b border-[#27272a]">
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search by name, ticker, or CA..."
                        className="w-full bg-transparent px-4 py-4 text-lg text-white placeholder:text-gray-500 focus:outline-none"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 px-1.5 py-0.5 bg-[#27272a] rounded text-[10px] font-mono text-gray-400 border border-gray-700">
                        Esc
                    </div>
                </div>

                {/* Content Area */}
                <div className="h-[300px] overflow-y-auto p-4">
                    <div className="text-xs font-medium text-gray-500 mb-2">History</div>
                    {/* Empty state or history items would go here */}
                </div>
            </div>
        </>,
        document.body
    );
}
