"use client";

import { X, Trash2, Info, AtSign } from "lucide-react";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { cn } from "@/app/lib/utils";
import { useState } from "react";

interface BlacklistModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function BlacklistModal({ isOpen, onClose }: BlacklistModalProps) {
    const [activeTab, setActiveTab] = useState<'All' | 'Dev' | 'CA' | 'Keyword' | 'Website' | 'Twitter'>('All');
    const [inputValue, setInputValue] = useState("");

    // Mock data for blacklist items
    const [blacklistItems] = useState([
        { id: '1', value: 'vectordotfun', type: 'Twitter Profile' }
    ]);

    const tabs = [
        { id: 'All', label: 'All', count: 1 },
        { id: 'Dev', label: 'Dev', count: 0 },
        { id: 'CA', label: 'CA', count: 0 },
        { id: 'Keyword', label: 'Keyword', count: 0 },
        { id: 'Website', label: 'Website', count: 0 },
        { id: 'Twitter', label: 'Twitter', count: 0 },
    ];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-[500px] p-0 bg-[#0d0e11] border border-[#1a1b1e] text-white overflow-hidden gap-0">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-[#1a1b1e]">
                    <h2 className="text-sm font-semibold text-white">Blacklist</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X size={16} />
                    </button>
                </div>

                <div className="p-4">
                    {/* Input Section */}
                    <div className="flex gap-2 mb-3">
                        <Input
                            placeholder="Enter twitter profile, dev address or keyword"
                            className="bg-[#14151a] border-[#27272a] text-xs h-9 focus-visible:ring-1 focus-visible:ring-blue-500"
                            value={inputValue}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
                        />
                        <Button className="bg-[#4F83FF] hover:bg-[#3d6be0] text-white h-9 px-4 text-xs font-medium">
                            Blacklist
                        </Button>
                    </div>

                    {/* Info Alert */}
                    <div className="flex items-center gap-2 p-2.5 bg-[#1a1b1e] rounded-md mb-4">
                        <Info size={14} className="text-gray-400" />
                        <span className="text-xs text-gray-400">Blacklist all types of metrics!</span>
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-1 mb-4 overflow-x-auto no-scrollbar pb-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as 'All' | 'Dev' | 'CA' | 'Keyword' | 'Website' | 'Twitter')}
                                className={cn(
                                    "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap",
                                    activeTab === tab.id
                                        ? "bg-[#4F83FF] text-white"
                                        : "text-gray-400 hover:text-white hover:bg-[#1a1b1e]"
                                )}
                            >
                                {tab.label}
                                {tab.id === 'All' && (
                                    <span className={cn(
                                        "flex items-center justify-center w-4 h-4 rounded-full text-[9px]",
                                        activeTab === tab.id ? "bg-white text-[#4F83FF]" : "bg-[#27272a] text-gray-400"
                                    )}>
                                        {blacklistItems.length}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* List Content */}
                    <div className="min-h-[200px]">
                        {blacklistItems.map((item) => (
                            <div key={item.id} className="flex items-start justify-between py-2 group">
                                <div>
                                    <div className="text-sm text-white mb-1">{item.value}</div>
                                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#1a1b1e] w-fit">
                                        <AtSign size={10} className="text-[#4F83FF]" />
                                        <span className="text-[10px] text-[#4F83FF]">{item.type}</span>
                                    </div>
                                </div>
                                <button className="text-gray-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between p-4 border-t border-[#1a1b1e] bg-[#0d0e11]">
                    <span className="text-xs text-gray-400">1 / 1000 blacklists</span>
                    <div className="flex items-center gap-2">
                        <Button variant="destructive" className="h-7 px-3 text-xs bg-[#ff4f4f] hover:bg-[#e03d3d] text-white rounded-full">
                            Delete All
                        </Button>
                        <Button variant="secondary" className="h-7 px-3 text-xs bg-[#27272a] hover:bg-[#3a3b3e] text-white border border-[#3a3b3e] rounded-full">
                            Import
                        </Button>
                        <Button variant="secondary" className="h-7 px-3 text-xs bg-[#27272a] hover:bg-[#3a3b3e] text-white border border-[#3a3b3e] rounded-full">
                            Export
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
