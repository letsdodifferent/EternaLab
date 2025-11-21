"use client"

import { X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { Token } from "@/app/hooks/useTokenSocket";
import { cn } from "@/app/lib/utils";

interface TokenImageModalProps {
    token: Token;
    isOpen: boolean;
    onClose: () => void;
}

// Mock similar tokens data
const SIMILAR_TOKENS = [
    { symbol: "DOOMER", time: "5mo", mc: "11.9K" },
    { symbol: "LDOOMER", time: "1y", mc: "4.09K" }
];

export function TokenImageModal({ token, isOpen, onClose }: TokenImageModalProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-[#1a1b1e] border border-[#27272a] p-0 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-[#27272a]">
                    <DialogTitle className="text-lg font-bold">{token.symbol}</DialogTitle>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-white/10 rounded transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Main Image */}
                <div className="relative bg-[#0f1013] p-8 flex items-center justify-center">
                    <div className="text-[120px] leading-none">{token.logo}</div>
                </div>

                {/* Metadata */}
                <div className="px-4 py-3 bg-[#14151a] border-t border-[#27272a]">
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                        <div className="flex items-center gap-1">
                            <span>📊</span>
                            <span>TX: {token.metrics.volumeChange || 0}%</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span>⏰</span>
                            <span>{token.timestamp}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span>💰</span>
                            <span>MC: {(token.marketCap / 1000000).toFixed(2)}M</span>
                        </div>
                    </div>
                </div>

                {/* Similar Tokens */}
                <div className="p-4">
                    <div className="text-sm font-semibold text-gray-400 mb-3">Similar Tokens</div>
                    <div className="space-y-2">
                        {SIMILAR_TOKENS.map((similarToken, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 p-2.5 bg-[#0f1013] rounded-md border border-[#1f2225] hover:border-[#2a2d32] transition-colors cursor-pointer"
                            >
                                <div className="w-10 h-10 bg-[#27272a] rounded flex items-center justify-center text-xl">
                                    {token.logo}
                                </div>
                                <div className="flex-1">
                                    <div className="font-semibold text-sm text-white">{similarToken.symbol}</div>
                                    <div className="text-xs text-gray-500">TX: {similarToken.time}</div>
                                </div>
                                <div className="text-xs text-gray-400">{similarToken.mc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
