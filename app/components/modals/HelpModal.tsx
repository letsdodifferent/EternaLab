"use client";

import { X, RotateCw, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";
import { useState } from "react";

interface HelpModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
    const [activeTab, setActiveTab] = useState<'New Pairs' | 'Final Stretch' | 'Migrated'>('New Pairs');
    const [selectedProtocols, setSelectedProtocols] = useState<string[]>(['Pump', 'Bonk', 'Bags', 'Moonshot', 'Candle', 'Believe']);

    const protocols = [
        { id: 'Pump', label: 'Pump', color: 'bg-green-500/20 text-green-500 border-green-500/30' },
        { id: 'Bonk', label: 'Bonk', color: 'bg-orange-500/20 text-orange-500 border-orange-500/30' },
        { id: 'Bags', label: 'Bags', color: 'bg-green-500/20 text-green-500 border-green-500/30' },
        { id: 'Moonshot', label: 'Moonshot', color: 'bg-purple-500/20 text-purple-500 border-purple-500/30' },
        { id: 'Heaven', label: 'Heaven', color: 'bg-gray-800 text-gray-400 border-gray-700' },
        { id: 'Daos.fun', label: 'Daos.fun', color: 'bg-gray-800 text-gray-400 border-gray-700' },
        { id: 'Candle', label: 'Candle', color: 'bg-orange-500/20 text-orange-500 border-orange-500/30' },
        { id: 'Sugar', label: 'Sugar', color: 'bg-gray-800 text-gray-400 border-gray-700' },
        { id: 'Believe', label: 'Believe', color: 'bg-green-500/20 text-green-500 border-green-500/30' },
    ];

    const toggleProtocol = (id: string) => {
        if (selectedProtocols.includes(id)) {
            setSelectedProtocols(selectedProtocols.filter(p => p !== id));
        } else {
            setSelectedProtocols([...selectedProtocols, id]);
        }
    };

    const handleSelectAll = () => {
        if (selectedProtocols.length === protocols.length) {
            setSelectedProtocols([]);
        } else {
            setSelectedProtocols(protocols.map(p => p.id));
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-[500px] p-0 bg-[#0d0e11] border border-[#1a1b1e] text-white overflow-hidden gap-0">
                {/* Header Section with Blue Background */}
                <div className="bg-[#4F83FF] p-6 relative">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-white">Filters</h2>
                        <div className="flex items-center gap-2">
                            <button className="text-white/80 hover:text-white transition-colors">
                                <RotateCw size={16} />
                            </button>
                            <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
                                <X size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-4 text-sm font-medium text-white/80 mb-6">
                        <button
                            className={cn("pb-1 border-b-2 transition-colors", activeTab === 'New Pairs' ? "text-white border-white" : "border-transparent hover:text-white")}
                            onClick={() => setActiveTab('New Pairs')}
                        >
                            New Pairs <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">2</span>
                        </button>
                        <button
                            className={cn("pb-1 border-b-2 transition-colors", activeTab === 'Final Stretch' ? "text-white border-white" : "border-transparent hover:text-white")}
                            onClick={() => setActiveTab('Final Stretch')}
                        >
                            Final Stretch <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">4</span>
                        </button>
                        <button
                            className={cn("pb-1 border-b-2 transition-colors", activeTab === 'Migrated' ? "text-white border-white" : "border-transparent hover:text-white")}
                            onClick={() => setActiveTab('Migrated')}
                        >
                            Migrated <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">4</span>
                        </button>
                    </div>

                    {/* Protocols Grid */}
                    <div className="bg-[#1a1b1e]/90 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-gray-300">Protocols</span>
                            <button onClick={handleSelectAll} className="text-xs text-gray-400 hover:text-white transition-colors">
                                Select All
                            </button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {protocols.map((protocol) => (
                                <button
                                    key={protocol.id}
                                    onClick={() => toggleProtocol(protocol.id)}
                                    className={cn(
                                        "flex items-center gap-2 px-2 py-1.5 rounded border text-xs font-medium transition-all",
                                        selectedProtocols.includes(protocol.id)
                                            ? protocol.color
                                            : "bg-[#14151a] border-[#27272a] text-gray-500 opacity-60 hover:opacity-100"
                                    )}
                                >
                                    <div className={cn("w-2 h-2 rounded-full", selectedProtocols.includes(protocol.id) ? "bg-current" : "bg-gray-600")} />
                                    {protocol.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                    <p className="text-gray-400 text-sm mb-4">
                        Apply our recommended Pulse filters and Display Settings to help you get started. These hide risky tokens and show only what you need to get started.
                    </p>

                    <div className="bg-[#14151a] border border-[#27272a] rounded-lg p-4 mb-6">
                        <h3 className="text-sm font-medium text-white mb-3">Recommended Settings</h3>
                        <div className="space-y-2">
                            <div className="flex items-start gap-2">
                                <CheckCircle2 size={16} className="text-[#4F83FF] mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-400">Focus on popular launch platforms (Pump, Bonk, etc.)</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle2 size={16} className="text-[#4F83FF] mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-400">Filter out new tokens with a low market cap</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <CheckCircle2 size={16} className="text-[#4F83FF] mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-400">Optimized display to show essential info on Pulse</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <Button variant="ghost" onClick={onClose} className="text-gray-400 hover:text-white hover:bg-[#1a1b1e]">
                            Cancel
                        </Button>
                        <Button onClick={onClose} className="bg-[#4F83FF] hover:bg-[#3d6be0] text-white">
                            Apply Settings
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
