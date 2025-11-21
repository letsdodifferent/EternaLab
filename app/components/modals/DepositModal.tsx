"use client";

import { X, Copy, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/app/lib/utils";
import { useAppSelector } from "@/app/lib/hooks";

interface DepositModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function DepositModal({ isOpen, onClose }: DepositModalProps) {
    const [mounted, setMounted] = useState(false);
    const [activeTab, setActiveTab] = useState<'convert' | 'deposit' | 'buy'>('deposit');
    const [copied, setCopied] = useState(false);

    // Get selected chain from global state
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);

    // Determine chain details based on selection
    const chainName = selectedChain === 'BNB' ? 'BNB Smart Chain' : 'Solana';
    const chainTicker = selectedChain === 'BNB' ? 'BNB' : 'SOL';
    const chainLogo = selectedChain === 'BNB' ? '/bnb-logo.png' : '/solana-logo.png';
    const address = selectedChain === 'BNB'
        ? '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
        : '9Mp4pxqJNYjeraHRRmRcP2ckmKjH1K5VWPRNKeS7joRP';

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

    const handleCopy = () => {
        navigator.clipboard.writeText(address);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!mounted || !isOpen) return null;

    return createPortal(
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] bg-[#14151a] border border-[#27272a] rounded-xl shadow-2xl z-[9999] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#27272a]">
                    <h2 className="text-base font-medium text-white">Exchange</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="p-4 space-y-4">
                    {/* Tabs */}
                    <div className="grid grid-cols-3 bg-[#0a0b0d] rounded-lg p-1 border border-[#27272a]">
                        <button
                            onClick={() => setActiveTab('convert')}
                            className={cn(
                                "py-1.5 text-sm font-medium rounded-md transition-all",
                                activeTab === 'convert' ? "bg-[#27272a] text-white" : "text-gray-500 hover:text-gray-300"
                            )}
                        >
                            Convert
                        </button>
                        <button
                            onClick={() => setActiveTab('deposit')}
                            className={cn(
                                "py-1.5 text-sm font-medium rounded-md transition-all",
                                activeTab === 'deposit' ? "bg-[#27272a] text-white" : "text-gray-500 hover:text-gray-300"
                            )}
                        >
                            Deposit
                        </button>
                        <button
                            onClick={() => setActiveTab('buy')}
                            className={cn(
                                "py-1.5 text-sm font-medium rounded-md transition-all",
                                activeTab === 'buy' ? "bg-[#27272a] text-white" : "text-gray-500 hover:text-gray-300"
                            )}
                        >
                            Buy
                        </button>
                    </div>

                    {/* Chain & Balance */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 bg-[#0a0b0d] border border-[#27272a] rounded-lg px-3 py-2.5">
                            <img src={chainLogo} alt={chainTicker} className="w-4 h-4 object-contain" />
                            <span className="text-sm font-medium text-white">{selectedChain === 'BNB' ? 'BNB Chain' : 'Solana'}</span>
                        </div>
                        <div className="flex items-center justify-between bg-[#0a0b0d] border border-[#27272a] rounded-lg px-3 py-2.5">
                            <span className="text-xs text-gray-500">Balance:</span>
                            <span className="text-sm font-medium text-white">0 {chainTicker}</span>
                        </div>
                    </div>

                    {/* Warning */}
                    <div className="text-[11px] text-gray-400 leading-tight">
                        Only deposit {chainName} through the {chainName} network for this address.
                    </div>

                    {/* QR Code & Address */}
                    <div className="bg-[#0a0b0d] border border-[#27272a] rounded-xl p-4 flex items-center gap-4">
                        {/* QR Code Placeholder */}
                        <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                            <div className="absolute inset-0 p-1">
                                <svg viewBox="0 0 100 100" className="w-full h-full fill-black">
                                    {/* Simple mock QR pattern */}
                                    <rect x="10" y="10" width="30" height="30" />
                                    <rect x="60" y="10" width="30" height="30" />
                                    <rect x="10" y="60" width="30" height="30" />
                                    <rect x="15" y="15" width="20" height="20" fill="white" />
                                    <rect x="65" y="15" width="20" height="20" fill="white" />
                                    <rect x="15" y="65" width="20" height="20" fill="white" />
                                    <rect x="20" y="20" width="10" height="10" />
                                    <rect x="70" y="20" width="10" height="10" />
                                    <rect x="20" y="70" width="10" height="10" />
                                    <rect x="50" y="50" width="10" height="10" />
                                    <rect x="45" y="10" width="10" height="10" />
                                    <rect x="10" y="45" width="10" height="10" />
                                    <rect x="80" y="45" width="10" height="10" />
                                    <rect x="45" y="80" width="10" height="10" />
                                    <rect x="60" y="60" width="10" height="10" />
                                    <rect x="75" y="75" width="10" height="10" />
                                </svg>
                            </div>
                            {/* Center Logo Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-6 h-6 bg-[#14151a] rounded-full flex items-center justify-center border border-[#27272a]">
                                    <img src={chainLogo} alt={chainTicker} className="w-4 h-4 object-contain" />
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="text-[10px] text-gray-500 mb-1">Deposit Address</div>
                            <div className="text-xs text-gray-300 font-mono break-all leading-relaxed">
                                {address}
                            </div>
                            <div className="flex justify-end mt-2">
                                <button
                                    onClick={handleCopy}
                                    className="text-gray-500 hover:text-white transition-colors"
                                >
                                    {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Onramper Link */}
                    <div className="text-[11px] text-gray-400 text-center">
                        Don&apos;t have any {chainName}? <a href="#" className="text-blue-500 hover:underline">Buy through Onramper.</a>
                    </div>

                    {/* Copy Button */}
                    <button
                        onClick={handleCopy}
                        className="w-full py-2.5 bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        {copied ? (
                            <>
                                <Check size={16} />
                                Copied!
                            </>
                        ) : (
                            "Copy Address"
                        )}
                    </button>
                </div>
            </div>
        </>,
        document.body
    );
}
