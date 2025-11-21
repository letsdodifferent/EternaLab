'use client';

import { useTokenSocket, Token } from "@/app/hooks/useTokenSocket";
import { TokenRow } from "./TokenRow";
import { Skeleton } from "./ui/skeleton";
import { useMemo, useState, useCallback } from "react";
import { useAppSelector } from "@/app/lib/hooks";


export function TokenTable() {
    const tokens = useTokenSocket();
    const sortField = useAppSelector((state) => state.ui.sortField);
    const sortDirection = useAppSelector((state) => state.ui.sortDirection);

    const sortTokens = useCallback((tokens: Token[]) => {
        return [...tokens].sort((a, b) => {
            const aValue = a[sortField];
            const bValue = b[sortField];
            if (sortDirection === 'asc') {
                return aValue > bValue ? 1 : -1;
            }
            return aValue < bValue ? 1 : -1;
        });
    }, [sortField, sortDirection]);

    // Sort handler removed - not currently used in UI

    const newPairs = useMemo(() => sortTokens(tokens.filter(t => t.status === 'new')), [tokens, sortTokens]);
    const finalStretch = useMemo(() => sortTokens(tokens.filter(t => t.status === 'final')), [tokens, sortTokens]);
    const migrated = useMemo(() => sortTokens(tokens.filter(t => t.status === 'migrated')), [tokens, sortTokens]);

    return (
        <div className="w-full h-full">
            {/* Token Columns Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 h-full">
                <TokenColumn
                    title="New Pairs"
                    tokens={newPairs}
                    count={2}
                />
                <TokenColumn
                    title="Final Stretch"
                    tokens={finalStretch}
                    count={2}
                />
                <TokenColumn
                    title="Migrated"
                    tokens={migrated}
                    count={5}
                />
            </div>
        </div>
    );
}

import { Settings2 } from "lucide-react";
import { cn } from "@/app/lib/utils";

function TokenColumn({
    title,
    tokens,
    count
}: {
    title: string;
    tokens: Token[];
    count: number;
}) {
    const [activeFilter, setActiveFilter] = useState<'All' | 'P1' | 'P2' | 'P3'>('All');
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);

    return (
        <div className="bg-[#0d0e11] rounded-lg border border-[#1a1b1e] overflow-hidden flex flex-col h-full">
            {/* Column Header */}
            <div className="px-3 py-2.5 border-b border-[#1a1b1e] bg-[#0d0e11]">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-[14px] text-white">{title}</h3>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-gray-500">
                            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#14151a] border border-[#27272a]">
                                <span className="text-[10px] text-white font-medium">⚡</span>
                                <span className="text-[10px] text-gray-400 font-medium">0</span>
                            </div>
                        </div>

                        {/* Chain Logo - Changes based on selected chain */}
                        {selectedChain === 'SOL' ? (
                            // Solana Logo Image
                            <div className="w-4 h-4 flex items-center justify-center">
                                <img
                                    src="/solana-column-logo.png"
                                    alt="Solana"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        ) : (
                            // BNB Logo Image
                            <div className="w-4 h-4 flex items-center justify-center">
                                <img
                                    src="/bnb-column-logo.png"
                                    alt="BNB"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        )}

                        {/* Filter Pills */}
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setActiveFilter('P1')}
                                className={cn(
                                    "px-1.5 py-0.5 rounded text-[10px] font-medium transition-all",
                                    activeFilter === 'P1'
                                        ? "bg-[#1a1b1e] text-blue-400 border border-blue-500/30"
                                        : "text-gray-500 hover:text-gray-300"
                                )}
                            >
                                P1
                            </button>
                            <button
                                onClick={() => setActiveFilter('P2')}
                                className={cn(
                                    "px-1.5 py-0.5 rounded text-[10px] font-medium transition-all",
                                    activeFilter === 'P2'
                                        ? "bg-[#1a1b1e] text-blue-400 border border-blue-500/30"
                                        : "text-gray-500 hover:text-gray-300"
                                )}
                            >
                                P2
                            </button>
                            <button
                                onClick={() => setActiveFilter('P3')}
                                className={cn(
                                    "px-1.5 py-0.5 rounded text-[10px] font-medium transition-all",
                                    activeFilter === 'P3'
                                        ? "bg-[#1a1b1e] text-blue-400 border border-blue-500/30"
                                        : "text-gray-500 hover:text-gray-300"
                                )}
                            >
                                P3
                            </button>
                        </div>

                        <Settings2 size={12} className="text-gray-500 hover:text-white cursor-pointer transition-colors ml-1" />
                    </div>
                </div>
            </div>

            {/* Scrollable Token List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="p-2 space-y-2">
                    {tokens.length === 0 ? (
                        // Loading skeletons
                        Array.from({ length: count }).map((_, i) => (
                            <Skeleton key={i} className="h-32 bg-[#1a1b1e]" />
                        ))
                    ) : (
                        tokens.map((token) => (
                            <TokenRow key={token.id} token={token} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
