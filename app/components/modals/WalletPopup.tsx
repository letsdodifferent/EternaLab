"use client";

import { Copy, ArrowRightLeft } from "lucide-react";
import Image from 'next/image';
import { PopoverContent } from "../ui/popover";
import { useAppSelector } from "@/app/lib/hooks";



export function WalletPopup() {
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);

    const chainName = selectedChain === 'BNB' ? 'BNB Chain' : 'Solana';
    const chainLogo = selectedChain === 'BNB' ? '/bnb-logo.png' : '/solana-logo.png';
    const chainTicker = selectedChain === 'BNB' ? 'BNB' : 'SOL';

    return (
        <PopoverContent
            className="w-[320px] p-0 bg-[#14151a] border-[#27272a] rounded-xl shadow-2xl overflow-hidden"
            align="end"
            sideOffset={8}
        >
            {/* Top Section: Total Value */}
            <div className="p-4 border-b border-[#27272a]">
                <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400 border-b border-dotted border-gray-600 cursor-help">Total Value</span>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
                            <Copy size={12} />
                            {chainName}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
                            <Copy size={12} />
                            Perps
                        </button>
                    </div>
                </div>
                <div className="text-2xl font-medium text-white">
                    $0
                </div>
            </div>

            {/* Balances Section */}
            <div className="p-4 bg-[#0a0b0d]">
                <div className="flex items-center justify-between mb-6">
                    {/* Native Token */}
                    <div className="flex items-center gap-2">
                        <Image src={chainLogo} alt={chainTicker} width={20} height={20} className="w-5 h-5 object-contain" />
                        <span className="text-lg font-medium text-white">0</span>
                    </div>

                    {/* Swap Icon */}
                    <ArrowRightLeft size={16} className="text-gray-500" />

                    {/* Stablecoin */}
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <div className="w-5 h-5 rounded-full bg-[#2775ca] flex items-center justify-center">
                                <span className="text-[11px] font-bold text-white">$</span>
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[#00c278] border-[1.5px] border-[#14151a] flex items-center justify-center">
                                <svg width="6" height="6" viewBox="0 0 24 24" fill="currentColor" className="text-black">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                                </svg>
                            </div>
                        </div>
                        <span className="text-lg font-medium text-white">0</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                    <button className="py-2 px-4 bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                            <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                        </svg>
                        Deposit
                    </button>
                    <button className="py-2 bg-[#1a1b1e] hover:bg-[#27272a] border border-[#27272a] text-white text-sm font-medium rounded-lg transition-colors">
                        Withdraw
                    </button>
                </div>
            </div>
        </PopoverContent>
    );
}
