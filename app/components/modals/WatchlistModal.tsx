"use client";

import { X, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

interface WatchlistModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function WatchlistModal({ isOpen, onClose }: WatchlistModalProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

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

    return createPortal(
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] bg-[#14151a] border border-[#27272a] rounded-xl shadow-2xl z-[9999] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#27272a]">
                    <h2 className="text-base font-medium text-white">Watchlist</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Table Headers */}
                <div className="grid grid-cols-5 px-4 py-2 border-b border-[#27272a] bg-[#1a1b1e]/50">
                    <div className="text-xs font-medium text-gray-500 col-span-2">Token</div>
                    <div className="text-xs font-medium text-gray-500 text-right">Market Cap</div>
                    <div className="text-xs font-medium text-gray-500 text-right flex items-center justify-end gap-1">
                        1h Volume
                        <span className="text-[10px]">↓</span>
                    </div>
                    <div className="text-xs font-medium text-gray-500 text-right">Liquidity</div>
                    {/* Actions column implicit in grid but header not needed or empty in ref image? Ref image shows 'Actions' */}
                    {/* Wait, ref image has 5 columns: Token, Market Cap, 1h Volume, Liquidity, Actions */}
                    {/* Let's adjust grid to match visual spacing roughly */}
                </div>

                {/* Re-doing headers to match image exactly */}
                <div className="flex items-center px-4 py-2 border-b border-[#27272a] bg-[#1a1b1e]/50 text-xs font-medium text-gray-500">
                    <div className="w-[30%]">Token</div>
                    <div className="w-[20%] text-right">Market Cap</div>
                    <div className="w-[20%] text-right flex items-center justify-end gap-1">1h Volume <span>↓</span></div>
                    <div className="w-[15%] text-right">Liquidity</div>
                    <div className="w-[15%] text-right">Actions</div>
                </div>

                {/* Content / Empty State */}
                <div className="h-[400px] flex flex-col items-center justify-center p-8 text-center">
                    <div className="mb-4 text-gray-600">
                        <Star size={48} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-sm font-medium text-gray-300 mb-2">Your watchlist is empty</h3>
                    <p className="text-xs text-gray-500 max-w-[280px]">
                        Add tokens to your watchlist by clicking the star icon on any token page
                    </p>
                </div>
            </div>
        </>,
        document.body
    );
}
