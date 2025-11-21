'use client';

import { useTokenSocket, Token } from "@/app/hooks/useTokenSocket";
import { TokenRow } from "./TokenRow";
import { Skeleton } from "./ui/skeleton";
import { useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { setSortField, SortField } from "@/app/lib/features/ui/uiSlice";


export function TokenTable() {
    const tokens = useTokenSocket();
    const dispatch = useAppDispatch();
    const sortField = useAppSelector((state) => state.ui.sortField);
    const sortDirection = useAppSelector((state) => state.ui.sortDirection);

    const sortTokens = (tokens: Token[]) => {
        return [...tokens].sort((a, b) => {
            const aValue = a[sortField];
            const bValue = b[sortField];
            if (sortDirection === 'asc') {
                return aValue > bValue ? 1 : -1;
            }
            return aValue < bValue ? 1 : -1;
        });
    };

    const handleSort = (field: SortField) => {
        dispatch(setSortField(field));
    };

    const newPairs = useMemo(() => sortTokens(tokens.filter(t => t.status === 'new')), [tokens, sortField, sortDirection]);
    const finalStretch = useMemo(() => sortTokens(tokens.filter(t => t.status === 'final')), [tokens, sortField, sortDirection]);
    const migrated = useMemo(() => sortTokens(tokens.filter(t => t.status === 'migrated')), [tokens, sortField, sortDirection]);

    return (
        <div className="w-full h-full">
            {/* Token Columns Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 h-full">
                <TokenColumn
                    title="New Pairs"
                    tokens={newPairs}
                    variant="new"
                    bondingBadge={{ text: "100%", color: "text-green-400" }}
                    count={2}
                />
                <TokenColumn
                    title="Final Stretch"
                    tokens={finalStretch}
                    variant="final"
                    bondingBadge={{ text: "80-99%", color: "text-yellow-400" }}
                    count={2}
                />
                <TokenColumn
                    title="Migrated"
                    tokens={migrated}
                    variant="migrated"
                    bondingBadge={{ text: "Raydium", color: "text-blue-400" }}
                    count={5}
                />
            </div>
        </div>
    );
}

import { ArrowUpDown, Settings2, Plus } from "lucide-react";
import { cn } from "@/app/lib/utils";

function TokenColumn({
    title,
    tokens,
    variant,
    bondingBadge,
    count
}: {
    title: string;
    tokens: Token[];
    variant: 'new' | 'final' | 'migrated';
    bondingBadge: { text: string; color: string };
    count: number;
}) {
    const [activeFilter, setActiveFilter] = useState<'All' | 'P1' | 'P2' | 'P3'>('All');

    return (
        <div className="bg-[#0a0b0d] rounded-lg border border-[#1f2225] overflow-hidden flex flex-col h-full">
            {/* Column Header */}
            <div className="px-3 py-2 border-b border-[#1f2225] bg-[#0a0b0d]">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-[14px] text-white">{title}</h3>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-gray-500">
                            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#14151a] border border-[#27272a]">
                                <span className="text-[10px] text-white font-medium">⚡</span>
                                <span className="text-[10px] text-gray-400 font-medium">0</span>
                            </div>
                        </div>

                        {/* Yellow Cube Icon */}
                        <div className="text-yellow-500">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2l10 6v8l-10 6-10-6V8z" />
                                <path d="M12 22V12" stroke="black" strokeWidth="2" />
                                <path d="M12 12L2 8" stroke="black" strokeWidth="2" />
                                <path d="M12 12l10-4" stroke="black" strokeWidth="2" />
                            </svg>
                        </div>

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

                {/* Filter Pills */}
                <div className="flex items-center gap-1.5">
                    <button
                        onClick={() => setActiveFilter('All')}
                        className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-medium transition-all",
                            activeFilter === 'All'
                                ? "bg-[#27272a] text-white border border-[#3a3b3e]"
                                : "bg-transparent text-gray-500 border border-transparent hover:border-[#3a3b3e]"
                        )}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setActiveFilter('P1')}
                        className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-medium transition-all",
                            activeFilter === 'P1'
                                ? "bg-[#27272a] text-green-400 border border-[#3a3b3e]"
                                : "bg-transparent text-green-400/50 border border-transparent hover:border-[#3a3b3e]"
                        )}
                    >
                        P1
                    </button>
                    <button
                        onClick={() => setActiveFilter('P2')}
                        className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-medium transition-all",
                            activeFilter === 'P2'
                                ? "bg-[#27272a] text-yellow-400 border border-[#3a3b3e]"
                                : "bg-transparent text-yellow-400/50 border border-transparent hover:border-[#3a3b3e]"
                        )}
                    >
                        P2
                    </button>
                    <button
                        onClick={() => setActiveFilter('P3')}
                        className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-medium transition-all",
                            activeFilter === 'P3'
                                ? "bg-[#27272a] text-red-400 border border-[#3a3b3e]"
                                : "bg-transparent text-red-400/50 border border-transparent hover:border-[#3a3b3e]"
                        )}
                    >
                        P3
                    </button>
                </div>
            </div>

            {/* Token List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2.5 space-y-2.5">
                {tokens.length === 0 ? (
                    <div className="space-y-2.5">
                        {[...Array(3)].map((_, i) => (
                            <Skeleton key={i} className="h-[200px] w-full shimmer bg-[#27272a]" />
                        ))}
                    </div>
                ) : (
                    tokens.map((token) => (
                        <TokenRow key={token.id} token={token} variant={variant} />
                    ))
                )}
            </div>
        </div>
    );
}
