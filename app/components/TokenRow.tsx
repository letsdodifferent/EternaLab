"use client"

import { Token } from "@/app/hooks/useTokenSocket";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useEffect, useRef, useState, memo } from "react";
import { cn } from "@/app/lib/utils";
import {
    ArrowUp, ArrowDown, MessageCircle, Users, Camera, Copy,
    Rocket, ChefHat, Target, Ghost, Atom, Globe, Search, Trophy, Crown, BarChart3,
    Leaf, Hand, Youtube
} from "lucide-react";
import { TokenLogo } from "./token/TokenLogo";
import { SocialLinks } from "./token/SocialLinks";
import { TokenImageModal } from "./modals/TokenImageModal";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "./ui/tooltip";

interface TokenRowProps {
    token: Token;
    variant: 'new' | 'final' | 'migrated';
}

export const TokenRow = memo(function TokenRow({ token, variant }: TokenRowProps) {
    const prevPrice = useRef(token.price);
    const [priceColor, setPriceColor] = useState<"text-success" | "text-danger" | "text-white">("text-white");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showCopyTooltip, setShowCopyTooltip] = useState(false);
    const [isBuying, setIsBuying] = useState(false);

    useEffect(() => {
        if (token.price > prevPrice.current) {
            setPriceColor("text-success");
        } else if (token.price < prevPrice.current) {
            setPriceColor("text-danger");
        }

        const timer = setTimeout(() => {
            setPriceColor("text-white");
        }, 1000);

        prevPrice.current = token.price;
        return () => clearTimeout(timer);
    }, [token.price]);

    const formatMC = (mc: number) => {
        if (mc >= 1000000000) return `$${(mc / 1000000000).toFixed(1)}B`;
        if (mc >= 1000000) return `$${(mc / 1000000).toFixed(1)}M`;
        if (mc >= 1000) return `$${(mc / 1000).toFixed(1)}K`;
        return `$${mc.toFixed(0)}`;
    };

    const formatVolume = (vol: number) => {
        if (vol >= 1000000) return `$${(vol / 1000000).toFixed(1)}M`;
        if (vol >= 1000) return `$${(vol / 1000).toFixed(0)}K`;
        return `$${vol.toFixed(0)}`;
    };

    const handleCopyAddress = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(token.address);
        setShowCopyTooltip(true);
        setTimeout(() => setShowCopyTooltip(false), 2000);
    };

    const handleBuy = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsBuying(true);
        setTimeout(() => setIsBuying(false), 2000);
    };

    const getIcon = (name: string) => {
        switch (name) {
            case 'rocket': return <Rocket size={10} />;
            case 'chef': return <ChefHat size={10} />;
            case 'target': return <Target size={10} />;
            case 'ghost': return <Ghost size={10} />;
            case 'molecule': return <Atom size={10} />;
            case 'users': return <Users size={12} />;
            case 'candles': return <BarChart3 size={12} />;
            case 'trophy': return <Trophy size={12} />;
            case 'crown': return <Crown size={12} />;
            case 'leaf': return <Leaf size={12} className="text-green-500" />;
            case 'hand': return <Hand size={12} className="text-yellow-500" />;
            case 'search': return <Search size={12} className="text-gray-500" />;
            case 'youtube': return <Youtube size={12} className="text-red-500" />;
            default: return null;
        }
    };

    return (
        <TooltipProvider>
            <div className="group relative bg-[#0f1013] border border-[#1f2225] rounded-md p-2 hover:bg-[#14151a] hover:border-[#2a2d32] transition-all duration-200">
                <div className="flex gap-3">
                    {/* Left: Logo */}
                    <div
                        onClick={() => setIsModalOpen(true)}
                        className="relative flex-shrink-0 w-[52px] h-[52px] rounded-md bg-[#27272a] flex items-center justify-center text-3xl cursor-pointer hover:bg-[#3a3b3e] transition-colors group/logo overflow-hidden border border-[#27272a]"
                    >
                        <span>{token.logo}</span>
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/logo:opacity-100 transition-opacity flex items-center justify-center">
                            <Camera size={20} className="text-white" />
                        </div>
                        {token.verified && (
                            <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#1f1f1f] rounded-tl-md flex items-center justify-center">
                                <div className="w-3 h-3 bg-red-500 rounded-full flex items-center justify-center text-[8px] text-white">
                                    🚀
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Middle & Right Content */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                        {/* Top Row: Name & MC */}
                        <div className="flex justify-between items-start leading-none">
                            <div className="flex items-center gap-1.5">
                                <h3 className="font-bold text-[13px] text-white truncate">{token.name}</h3>
                                <span className="font-bold text-[13px] text-blue-500 truncate">{token.symbol}</span>
                                <Copy
                                    size={10}
                                    className="text-gray-500 cursor-pointer hover:text-white transition-colors"
                                    onClick={handleCopyAddress}
                                />
                            </div>
                            <div className="text-right">
                                <div className="text-[11px] font-bold text-[#eab308]">MC {formatMC(token.marketCap)}</div>
                            </div>
                        </div>

                        {/* Second Row: Icons & Volume */}
                        <div className="flex justify-between items-center mt-1">
                            <div className="flex items-center gap-2 text-gray-400">
                                <span className="text-[11px] text-green-400 font-mono">{token.timestamp || '12s'}</span>

                                {token.extraIcons ? (
                                    token.extraIcons.map((icon, i) => (
                                        <div key={i} className="flex items-center gap-0.5 text-[10px]">
                                            <span className="text-gray-500">{getIcon(icon.icon)}</span>
                                            {icon.value && <span className="text-gray-300 font-medium">{icon.value}</span>}
                                        </div>
                                    ))
                                ) : (
                                    // Default icons if not provided
                                    <>
                                        <Users size={12} className="text-blue-400" />
                                        <Globe size={12} className="text-gray-500 hover:text-white cursor-pointer" />
                                        <Search size={12} className="text-gray-500 hover:text-white cursor-pointer" />
                                        <div className="flex items-center gap-0.5 text-[10px]">
                                            <Users size={12} className="text-gray-500" />
                                            <span className="text-gray-300 font-medium">16</span>
                                        </div>
                                        <div className="flex items-center gap-0.5 text-[10px]">
                                            <BarChart3 size={12} className="text-gray-500" />
                                            <span className="text-gray-300 font-medium">0</span>
                                        </div>
                                    </>
                                )}
                            </div>
                            <div className="text-right">
                                <div className="text-[11px] font-bold text-white">V {formatVolume(token.volume24h)}</div>
                            </div>
                        </div>

                        {/* Third Row: Badges & F/TX */}
                        <div className="flex justify-between items-end mt-1.5">
                            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-[65%]">
                                {token.bonding ? (
                                    <div className={cn(
                                        "flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] text-[9px] font-medium border whitespace-nowrap",
                                        token.bonding.color === 'green' ? "bg-green-500/10 border-green-500/20 text-green-400" :
                                            token.bonding.color === 'red' ? "bg-red-500/10 border-red-500/20 text-red-400" :
                                                "bg-yellow-500/10 border-yellow-500/20 text-yellow-400"
                                    )}>
                                        Bonding: {token.bonding.value}%
                                    </div>
                                ) : token.badges ? (
                                    token.badges.map((badge, i) => (
                                        <div key={i} className={cn(
                                            "flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] text-[9px] font-medium border whitespace-nowrap",
                                            badge.color === 'red' ? "bg-red-500/10 border-red-500/20 text-red-400" :
                                                badge.color === 'green' ? "bg-green-500/10 border-green-500/20 text-green-400" :
                                                    "bg-gray-500/10 border-gray-500/20 text-gray-400"
                                        )}>
                                            {getIcon(badge.icon)}
                                            <span>{badge.value}</span>
                                        </div>
                                    ))
                                ) : (
                                    // Default badges
                                    <>
                                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] text-[9px] font-medium bg-red-500/10 border border-red-500/20 text-red-400">
                                            <Rocket size={10} /> 74%
                                        </div>
                                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] text-[9px] font-medium bg-green-500/10 border border-green-500/20 text-green-400">
                                            <Ghost size={10} /> 0%
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="flex flex-col items-end gap-1">
                                <div className="flex items-center gap-1.5 text-[10px] font-mono">
                                    <span className="text-gray-500">TX</span>
                                    <span className="text-white font-bold">{token.txCount || 5}</span>
                                    <div className="w-6 h-1 bg-gray-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-pink-500 w-1/2"></div>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    onClick={handleBuy}
                                    className={cn(
                                        "bg-[#3b82f6] hover:bg-[#2563eb] text-white h-6 text-[10px] font-bold px-3 rounded transition-all w-fit",
                                        isBuying && "opacity-80 scale-95"
                                    )}
                                >
                                    {isBuying ? "..." : `⚡ 0 ${token.chain || 'BNB'}`}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Token Description (Optional, if space permits or on hover) */}
                <div className="mt-2 text-[10px] text-gray-500 truncate font-mono">
                    {token.address.substring(0, 4)}...{token.address.substring(token.address.length - 4)}
                </div>
            </div>

            {/* Token Image Modal */}
            <TokenImageModal
                token={token}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </TooltipProvider>
    );
}, (prevProps, nextProps) => {
    return (
        prevProps.token.price === nextProps.token.price &&
        prevProps.token.change24h === nextProps.token.change24h &&
        prevProps.token.status === nextProps.token.status &&
        prevProps.variant === nextProps.variant
    );
});
