"use client"

import { Token } from "@/app/hooks/useTokenSocket";
import { useEffect, useRef, memo } from "react";
import { cn } from "@/app/lib/utils";
import {
    Users, Copy, CheckCircle2,
    ChefHat, Target, Ghost, Box,
    User, Pill, Search, BarChart2, Trophy, Crown
} from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "./ui/tooltip";
import { useAppSelector } from "@/app/lib/hooks";

interface TokenRowProps {
    token: Token;
}

export const TokenRow = memo(function TokenRow({ token }: TokenRowProps) {
    const prevPrice = useRef(token.price);
    const mcFontSize = useAppSelector((state) => state.ui.mcFontSize);
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);

    useEffect(() => {
        prevPrice.current = token.price;
    }, [token.price]);

    const handleCopyAddress = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(token.address);
    };

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="group relative bg-[#0d0e11] border border-[#1a1b1e] rounded hover:bg-[#14151a] hover:border-[#27272a] transition-all duration-200 cursor-pointer p-2">
                        <div className="flex gap-3">
                            {/* Left: Large Logo with Hover Preview */}
                            <TooltipProvider>
                                <Tooltip delayDuration={200}>
                                    <TooltipTrigger asChild>
                                        <div className="relative flex-shrink-0 cursor-pointer">
                                            <div className="w-16 h-16 rounded bg-[#1a1b1e] flex items-center justify-center text-4xl border border-[#27272a] overflow-hidden">
                                                {token.logo}
                                            </div>
                                            {token.verified && (
                                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-[#0d0e11]">
                                                    <CheckCircle2 size={12} className="text-white" />
                                                </div>
                                            )}
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent
                                        side="left"
                                        className="bg-[#14151a] border-[#27272a] p-0 overflow-hidden"
                                        sideOffset={10}
                                    >
                                        <div className="w-[240px]">
                                            {/* Large Token Image */}
                                            <div className="w-full h-[240px] bg-[#1a1b1e] flex items-center justify-center border-b border-[#27272a]">
                                                <div className="text-[120px]">{token.logo}</div>
                                            </div>
                                            {/* Similar Tokens Label */}
                                            <div className="px-3 py-2 text-xs text-gray-400 text-center">
                                                Similar Tokens
                                            </div>
                                        </div>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            {/* Middle: Token Info */}
                            <div className="flex-1 min-w-0">
                                {/* Top Row: Name, Symbol & Time */}
                                <div className="flex items-start justify-between mb-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-white text-base font-bold">
                                            {token.symbol}
                                        </span>
                                        <span className="text-gray-400 text-xs truncate max-w-[150px]">
                                            {token.name}
                                        </span>
                                        <button onClick={handleCopyAddress} className="text-gray-500 hover:text-white">
                                            <Copy size={12} />
                                        </button>
                                    </div>
                                </div>

                                {/* Second Row: Time & Icons */}
                                <div className="flex items-center gap-2 text-xs mb-2">
                                    <span className="text-green-400 font-medium">{token.timestamp}</span>

                                    <User size={14} className="text-gray-500" />
                                    <Pill size={14} className="text-gray-500" />
                                    <Search size={14} className="text-gray-500" />

                                    <div className="flex items-center gap-0.5 text-gray-400">
                                        <Users size={14} />
                                        <span>1</span>
                                    </div>

                                    <div className="flex items-center gap-0.5 text-gray-400">
                                        <BarChart2 size={14} />
                                        <span>0</span>
                                    </div>

                                    <div className="flex items-center gap-0.5 text-gray-400">
                                        <Trophy size={14} />
                                        <span>0</span>
                                    </div>

                                    <div className="flex items-center gap-0.5 text-gray-400">
                                        <Crown size={14} />
                                        <span>0/110</span>
                                    </div>
                                </div>

                                {/* Third Row: Percentage Metrics - Single Row */}
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                    {/* User Badge - 5m Change */}
                                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#1a1b1e] border border-[#27272a]">
                                        <User size={10} className={cn((token.metrics?.priceChange5m || 0) >= 4 ? "text-green-500" : "text-red-500")} />
                                        <span className={cn("font-medium", (token.metrics?.priceChange5m || 0) >= 4 ? "text-green-500" : "text-red-500")}>
                                            {Math.abs(token.metrics?.priceChange5m || 0).toFixed(0)}%
                                        </span>
                                    </div>

                                    {/* Chef Badge - 1h Change */}
                                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#1a1b1e] border border-[#27272a]">
                                        <ChefHat size={10} className={cn((token.metrics?.priceChange1h || 0) >= 4 ? "text-green-500" : "text-red-500")} />
                                        <span className={cn("font-medium", (token.metrics?.priceChange1h || 0) >= 4 ? "text-green-500" : "text-red-500")}>
                                            {Math.abs(token.metrics?.priceChange1h || 0).toFixed(0)}%
                                        </span>
                                        <span className="text-gray-500 text-[10px]">11d</span>
                                    </div>

                                    {/* Target Badge - 6h Change */}
                                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#1a1b1e] border border-[#27272a]">
                                        <Target size={10} className={cn((token.metrics?.priceChange6h || 0) >= 4 ? "text-green-500" : "text-red-500")} />
                                        <span className={cn("font-medium", (token.metrics?.priceChange6h || 0) >= 4 ? "text-green-500" : "text-red-500")}>
                                            {Math.abs(token.metrics?.priceChange6h || 0).toFixed(0)}%
                                        </span>
                                    </div>

                                    {/* Ghost Badge - 24h/2 Change */}
                                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#1a1b1e] border border-[#27272a]">
                                        <Ghost size={10} className={cn(((token.change24h || 0) / 2) >= 4 ? "text-green-500" : "text-red-500")} />
                                        <span className={cn("font-medium", ((token.change24h || 0) / 2) >= 4 ? "text-green-500" : "text-red-500")}>
                                            {Math.abs((token.change24h || 0) / 2).toFixed(0)}%
                                        </span>
                                    </div>

                                    {/* Cube Badge - 24h Change */}
                                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#1a1b1e] border border-[#27272a]">
                                        <Box size={10} className={cn((token.change24h || 0) >= 4 ? "text-green-500" : "text-red-500")} />
                                        <span className={cn("font-medium", (token.change24h || 0) >= 4 ? "text-green-500" : "text-red-500")}>
                                            {Math.abs(token.change24h || 0).toFixed(0)}%
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Market Data & Quick Buy */}
                            <div className="flex flex-col items-end justify-between flex-shrink-0">
                                {/* Top: Market Cap & Volume */}
                                <div className="text-right mb-2">
                                    <div className="flex items-center justify-end gap-1 mb-0.5">
                                        <span className="text-[9px] text-gray-500">MC</span>
                                        <span className={cn(
                                            "text-blue-400 font-bold",
                                            mcFontSize === 'small' ? "text-xs" : "text-base"
                                        )}>
                                            ${token.marketCap >= 1000000
                                                ? `${(token.marketCap / 1000000).toFixed(2)}M`
                                                : `${(token.marketCap / 1000).toFixed(1)}K`}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-end gap-1 mb-0.5">
                                        <span className="text-[9px] text-gray-500">V</span>
                                        <span className="text-white text-xs">
                                            ${token.volume24h >= 1000
                                                ? `${(token.volume24h / 1000).toFixed(0)}K`
                                                : token.volume24h.toFixed(0)}
                                        </span>
                                    </div>
                                </div>

                                {/* Middle: Fees & TX */}
                                <div className="text-right text-[10px] text-gray-400 mb-2">
                                    <div className="flex items-center justify-end gap-1 mb-0.5">
                                        <span className="text-gray-500">F</span>
                                        <div className="w-3 h-3 rounded-sm bg-blue-500"></div>
                                        <span>{(token.fees || Math.random() * 0.01).toFixed(3)}</span>
                                    </div>
                                    <div className="flex items-center justify-end gap-1">
                                        <span className="text-gray-500">TX</span>
                                        <span>{token.txCount || 0}</span>
                                    </div>
                                </div>

                                {/* Bottom: Quick Buy Button */}
                                <button className="bg-blue-600 hover:bg-blue-500 text-white rounded px-2 py-1 text-[10px] font-medium flex items-center gap-1 transition-colors">
                                    <span>⚡</span>
                                    <span>0 {selectedChain}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </TooltipTrigger>
                <TooltipContent className="bg-[#14151a] border-[#27272a]">
                    <div className="text-xs font-medium">
                        Bonding: <span className={cn(
                            token.bonding?.value === 100 ? "text-green-400" :
                                (token.bonding?.value || 0) >= 80 ? "text-yellow-400" :
                                    "text-red-400"
                        )}>
                            {token.bonding?.value.toFixed(2)}%
                        </span>
                    </div>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}, (prevProps, nextProps) => {
    return (
        prevProps.token.id === nextProps.token.id &&
        prevProps.token.price === nextProps.token.price &&
        prevProps.token.volume24h === nextProps.token.volume24h &&
        prevProps.token.holders === nextProps.token.holders &&
        prevProps.token.txCount === nextProps.token.txCount
    );
});
