"use client"

import { Search, Star, Bell, Wallet, ChevronDown } from "lucide-react";
import { DisplayMenu } from "./DisplayMenu";

import { DepositModal } from "./modals/DepositModal";
import { WatchlistModal } from "./modals/WatchlistModal";
import { NotificationsPopup } from "./modals/NotificationsModal";
import { ProfilePopup } from "./modals/ProfilePopup";
import { WalletPopup } from "./modals/WalletPopup";
import { Popover, PopoverTrigger } from "./ui/popover";
import { SearchPopup } from "./SearchPopup";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { setSelectedChain } from "@/app/lib/features/ui/uiSlice";
import { useState } from "react";

export function Header() {
    const dispatch = useAppDispatch();
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);
    const [isChainOpen, setIsChainOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isDepositOpen, setIsDepositOpen] = useState(false);
    const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [isWalletOpen, setIsWalletOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleChainSelect = (chain: 'SOL' | 'BNB') => {
        dispatch(setSelectedChain(chain));
        setIsChainOpen(false);
    };

    return (
        <header className="border-b border-[#1f2225] backdrop-blur-sm bg-[#0a0b0d]/95 sticky top-0 z-50">
            <div className="max-w-[1920px] mx-auto px-6 py-3">
                <div className="flex items-center justify-between">
                    {/* Left Side: Logo + Navigation */}
                    <div className="flex items-center gap-8">
                        {/* Logo */}
                        <div className="flex items-center gap-1.5">
                            <div className="w-6 h-6 flex items-center justify-center">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2L22 20H2L12 2Z" fill="white" />
                                    <path d="M6 13H18" stroke="black" strokeWidth="2" />
                                </svg>
                            </div>
                            <div className="text-xl font-bold text-white">
                                AXIOM
                            </div>
                            <span className="text-sm text-gray-400 font-normal">Pro</span>
                        </div>

                        {/* Navigation Menu */}
                        <nav className="hidden lg:flex items-center gap-6">
                            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                                Discover
                            </a>
                            <a href="#" className="text-sm text-white font-medium relative">
                                Pulse
                                <div className="absolute -bottom-3 left-0 right-0 h-0.5 bg-primary"></div>
                            </a>
                            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                                Trackers
                            </a>
                            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                                Perpetuals
                            </a>
                            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                                Yield
                            </a>
                            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                                Vision
                            </a>
                            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                                Portfolio
                            </a>
                            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                                Rewards
                            </a>
                        </nav>
                    </div>

                    {/* Right Side: Search + Controls */}
                    <div className="flex items-center gap-3">
                        {/* Search Bar */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                            <input
                                type="text"
                                placeholder="Search by token or CA..."
                                className="w-[280px] pl-10 pr-10 py-2 bg-[#14151a] border border-[#27272a] rounded-lg text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary/50 transition-colors cursor-text"
                                onClick={() => setIsSearchOpen(true)}
                                readOnly
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-gray-600 font-mono border border-gray-700 px-1.5 py-0.5 rounded pointer-events-none">
                                /
                            </div>
                        </div>
                        <SearchPopup isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

                        {/* Chain Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setIsChainOpen(!isChainOpen)}
                                className="flex items-center gap-2 px-3 py-1.5 bg-[#14151a] border border-[#27272a] rounded-full text-sm text-white hover:border-primary/50 transition-colors"
                            >
                                {selectedChain === 'BNB' ? (
                                    <div className="w-4 h-4 flex items-center justify-center">
                                        <img src="/bnb-logo.png" alt="BNB" className="w-full h-full object-contain" />
                                    </div>
                                ) : (
                                    <div className="w-4 h-4 rounded-full flex items-center justify-center">
                                        <img src="/solana-logo.png" alt="Solana" className="w-full h-full object-contain" />
                                    </div>
                                )}
                                <span className="text-xs font-medium">{selectedChain === 'BNB' ? 'BNB' : 'SOL'}</span>
                                <ChevronDown size={12} className="text-gray-400" />
                            </button>

                            {isChainOpen && (
                                <div className="absolute top-full mt-1 left-0 w-[120px] bg-[#14151a] border border-[#27272a] rounded-lg shadow-xl overflow-hidden z-50">
                                    <button
                                        onClick={() => handleChainSelect('SOL')}
                                        className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[#27272a] transition-colors text-left"
                                    >
                                        <div className="w-4 h-4 rounded-full flex items-center justify-center">
                                            <img src="/solana-logo.png" alt="Solana" className="w-full h-full object-contain" />
                                        </div>
                                        <span className="text-xs font-medium text-white">Solana</span>
                                    </button>
                                    <button
                                        onClick={() => handleChainSelect('BNB')}
                                        className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[#27272a] transition-colors text-left"
                                    >
                                        <div className="w-4 h-4 flex items-center justify-center">
                                            <img src="/bnb-logo.png" alt="BNB" className="w-full h-full object-contain" />
                                        </div>
                                        <span className="text-xs font-medium text-white">BNB</span>
                                    </button>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => setIsDepositOpen(true)}
                            className="px-4 py-1.5 bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-medium rounded-full transition-colors"
                        >
                            Deposit
                        </button>
                        <DepositModal isOpen={isDepositOpen} onClose={() => setIsDepositOpen(false)} />

                        {/* Right Side Controls */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setIsWatchlistOpen(true)}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <Star size={20} />
                            </button>
                            <WatchlistModal isOpen={isWatchlistOpen} onClose={() => setIsWatchlistOpen(false)} />

                            <Popover open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
                                <PopoverTrigger asChild>
                                    <button
                                        className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
                                    >
                                        <Bell size={20} />
                                    </button>
                                </PopoverTrigger>
                                <NotificationsPopup onClose={() => setIsNotificationsOpen(false)} />
                            </Popover>

                            {/* Wallet Pill */}
                            <Popover open={isWalletOpen} onOpenChange={setIsWalletOpen}>
                                <PopoverTrigger asChild>
                                    <div className="flex items-center gap-3 px-3 py-1.5 bg-[#14151a] border border-[#27272a] rounded-full cursor-pointer hover:border-primary/50 transition-colors">
                                        <Wallet size={16} className="text-gray-400" />
                                        <div className="flex items-center gap-1.5">
                                            <img
                                                src={selectedChain === 'BNB' ? "/bnb-logo.png" : "/solana-logo.png"}
                                                alt={selectedChain}
                                                className="w-4 h-4 object-contain"
                                            />
                                            <span className="text-sm font-medium text-white">0</span>
                                        </div>
                                        <div className="w-[1px] h-4 bg-[#27272a]"></div>
                                        <div className="flex items-center gap-1.5">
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
                                            <span className="text-sm font-medium text-white">0</span>
                                        </div>
                                        <ChevronDown size={14} className="text-gray-400 ml-1" />
                                    </div>
                                </PopoverTrigger>
                                <WalletPopup onClose={() => setIsWalletOpen(false)} />
                            </Popover>

                            {/* Settings */}
                            <Popover open={isProfileOpen} onOpenChange={setIsProfileOpen}>
                                <PopoverTrigger asChild>
                                    <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                            <circle cx="12" cy="7" r="4"></circle>
                                            <circle cx="20" cy="21" r="2"></circle>
                                        </svg>
                                    </button>
                                </PopoverTrigger>
                                <ProfilePopup onClose={() => setIsProfileOpen(false)} />
                            </Popover>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
