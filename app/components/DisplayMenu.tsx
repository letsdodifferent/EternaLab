"use client"

import { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { Menu } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { setMcFontSize, setQuickBuySize } from "@/app/lib/features/ui/uiSlice";

export function DisplayMenu() {
    const dispatch = useAppDispatch();
    const { mcFontSize, quickBuySize } = useAppSelector((state) => state.ui);
    const [theme, setTheme] = useState<'grey' | 'color'>('color');

    // Layout toggles
    const [showSearchBar, setShowSearchBar] = useState(false);
    const [noDecimals, setNoDecimals] = useState(false);
    const [showHiddenTokens, setShowHiddenTokens] = useState(false);
    const [unhideOnMigrated, setUnhideOnMigrated] = useState(false);
    const [circleImages, setCircleImages] = useState(false);
    const [progressBar, setProgressBar] = useState(true);
    const [spacedTables, setSpacedTables] = useState(false);

    // Customize rows options
    const rowOptions = [
        "Image Reuse", "Market Cap", "Volume", "Fees", "TX", "Socials",
        "Holders", "Pro Traders", "KOLs", "Dev Migrations", "Dev Creations",
        "Top 10 Holders"
    ];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 px-4 py-2.5 text-sm text-white bg-[#1e2028] hover:bg-[#262832] rounded-full transition-colors font-medium">
                <Menu size={16} />
                Display
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-[420px] p-3">
                {/* Metrics Section */}
                <div className="mb-4">
                    <div className="text-xs font-semibold text-gray-400 mb-2">Metrics</div>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => dispatch(setMcFontSize('small'))}
                            className={cn(
                                "px-3 py-2 rounded-md text-xs font-medium transition-colors",
                                mcFontSize === 'small'
                                    ? 'bg-[#3a3b3e] text-white'
                                    : 'bg-[#27272a] text-gray-400 hover:bg-[#2f3033]'
                            )}
                        >
                            <div>MC 77K</div>
                            <div className="text-[10px] text-gray-500">Small</div>
                        </button>
                        <button
                            onClick={() => dispatch(setMcFontSize('large'))}
                            className={cn(
                                "px-3 py-2 rounded-md text-xs font-medium transition-colors",
                                mcFontSize === 'large'
                                    ? 'bg-[#3a3b3e] text-white'
                                    : 'bg-[#27272a] text-gray-400 hover:bg-[#2f3033]'
                            )}
                        >
                            <div>MC 77K</div>
                            <div className="text-[10px] text-gray-500">Large</div>
                        </button>
                    </div>
                </div>

                <DropdownMenuSeparator />

                {/* Quick Buy Section */}
                <div className="my-4">
                    <div className="text-xs font-semibold text-gray-400 mb-2">Quick Buy</div>
                    <div className="grid grid-cols-4 gap-2">
                        {[
                            { value: 'small' as const, label: 'Small', sol: '0.1' },
                            { value: 'large' as const, label: 'Large', sol: '0.5' },
                            { value: 'mega' as const, label: 'Mega', sol: '1' },
                            { value: 'ultra' as const, label: 'Ultra', sol: '5' }
                        ].map((option) => (
                            <button
                                key={option.value}
                                onClick={() => dispatch(setQuickBuySize(option.value))}
                                className={cn(
                                    "px-2 py-1.5 rounded-md text-xs font-medium transition-colors flex flex-col items-center gap-0.5",
                                    quickBuySize === option.value
                                        ? 'bg-primary/20 text-primary border border-primary/50'
                                        : 'bg-[#27272a] text-gray-400 hover:bg-[#2f3033] border border-transparent'
                                )}
                            >
                                <div className="text-blue-400 text-[10px]">⚡ {option.sol}</div>
                                <div className="text-[9px]">{option.label}</div>
                            </button>
                        ))}
                    </div>
                </div>

                <DropdownMenuSeparator />

                {/* Theme Toggle */}
                <div className="my-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span>☀️</span>
                        <span>Grey</span>
                    </div>
                    <Switch
                        checked={theme === 'color'}
                        onCheckedChange={(checked) => setTheme(checked ? 'color' : 'grey')}
                    />
                </div>

                <DropdownMenuSeparator />

                {/* Tabs Section */}
                <Tabs defaultValue="layout" className="mt-4">
                    <TabsList className="w-full grid grid-cols-4">
                        <TabsTrigger value="layout" className="text-xs">Layout</TabsTrigger>
                        <TabsTrigger value="metrics" className="text-xs">Metrics</TabsTrigger>
                        <TabsTrigger value="row" className="text-xs">Row</TabsTrigger>
                        <TabsTrigger value="extras" className="text-xs">Extras</TabsTrigger>
                    </TabsList>

                    <TabsContent value="layout" className="space-y-2.5">
                        <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2 text-xs text-white">
                                <span>🔍</span>
                                <span>Show Search Bar</span>
                            </div>
                            <Switch checked={showSearchBar} onCheckedChange={setShowSearchBar} />
                        </div>

                        <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2 text-xs text-white">
                                <span>#</span>
                                <span>No Decimals</span>
                            </div>
                            <Switch checked={noDecimals} onCheckedChange={setNoDecimals} />
                        </div>

                        <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2 text-xs text-white">
                                <span>👁️</span>
                                <span>Show Hidden Tokens</span>
                            </div>
                            <Switch checked={showHiddenTokens} onCheckedChange={setShowHiddenTokens} />
                        </div>

                        <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2 text-xs text-white">
                                <span>⭕</span>
                                <span>Unhide on Migrated</span>
                            </div>
                            <Switch checked={unhideOnMigrated} onCheckedChange={setUnhideOnMigrated} />
                        </div>

                        <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2 text-xs text-white">
                                <span>⭕</span>
                                <span>Circle Images</span>
                            </div>
                            <Switch checked={circleImages} onCheckedChange={setCircleImages} />
                        </div>

                        <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2 text-xs text-white">
                                <span>📊</span>
                                <span>Progress Bar</span>
                            </div>
                            <Switch checked={progressBar} onCheckedChange={setProgressBar} />
                        </div>

                        <div className="flex items-center justify-between py-1.5">
                            <div className="flex items-center gap-2 text-xs text-white">
                                <span>▦</span>
                                <span>Spaced Tables</span>
                            </div>
                            <Switch checked={spacedTables} onCheckedChange={setSpacedTables} />
                        </div>
                    </TabsContent>

                    <TabsContent value="metrics">
                        <div className="text-xs text-gray-400 py-4">Metrics options coming soon...</div>
                    </TabsContent>

                    <TabsContent value="row">
                        <div className="text-xs text-gray-400 py-4">Row options coming soon...</div>
                    </TabsContent>

                    <TabsContent value="extras">
                        <div className="text-xs text-gray-400 py-4">Extras options coming soon...</div>
                    </TabsContent>
                </Tabs>

                <DropdownMenuSeparator className="my-3" />

                {/* Customize rows */}
                <div className="mt-3">
                    <div className="text-xs font-semibold text-gray-400 mb-2">Customize rows</div>
                    <div className="flex flex-wrap gap-1.5">
                        {rowOptions.map((option) => (
                            <button
                                key={option}
                                className="px-2 py-1 rounded text-[10px] bg-[#27272a] text-gray-400 hover:bg-[#3a3b3e] hover:text-white transition-colors border border-[#3a3b3e]"
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
