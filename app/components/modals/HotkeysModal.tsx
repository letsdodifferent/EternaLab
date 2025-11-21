import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Switch } from "@/app/components/ui/switch";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { RotateCcw, Info } from "lucide-react";
import { useState } from "react";
import { cn } from "@/app/lib/utils";

interface HotkeysModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function HotkeysModal({ isOpen, onClose }: HotkeysModalProps) {
    const [hotkeysEnabled, setHotkeysEnabled] = useState(true);
    const [pauseOnHover, setPauseOnHover] = useState(true);

    // Mock state for modifiers
    const [modifiers, setModifiers] = useState({
        newPairs: 'Ctrl',
        finalStretch: 'Ctrl',
        migrated: 'Alt'
    });

    const ModifierButton = ({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) => (
        <button
            onClick={onClick}
            className={cn(
                "px-3 py-1.5 rounded text-xs font-medium border transition-colors",
                active
                    ? "bg-blue-600/20 border-blue-500 text-blue-400"
                    : "bg-[#1a1b1e] border-[#27272a] text-gray-400 hover:border-gray-600"
            )}
        >
            {label}
        </button>
    );

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-[#0d0e11] border-[#27272a] text-white max-w-md p-0 gap-0">
                <DialogHeader className="px-4 py-3 border-b border-[#27272a] flex flex-row items-center justify-between">
                    <DialogTitle className="text-sm font-medium">Pulse Hotkeys</DialogTitle>
                </DialogHeader>

                <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
                    {/* Toggles */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-medium">Hotkeys</div>
                                <div className="text-xs text-gray-500">Quick buy tokens with custom hotkeys</div>
                            </div>
                            <Switch checked={hotkeysEnabled} onCheckedChange={setHotkeysEnabled} />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="text-sm font-medium">Pause live feed on Hover</div>
                            <Switch checked={pauseOnHover} onCheckedChange={setPauseOnHover} />
                        </div>
                    </div>

                    {/* Info Box */}
                    <div className="bg-[#1a1b1e] border border-[#27272a] rounded p-3 flex items-start gap-2 text-xs text-gray-400">
                        <Info size={14} className="mt-0.5 flex-shrink-0" />
                        <span>Combine the Pause + Modifier + Row keys to buy tokens</span>
                    </div>

                    {/* Pause Key */}
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">Pause Key</span>
                        <div className="w-24">
                            <Input
                                value="Space"
                                readOnly
                                className="h-8 bg-[#1a1b1e] border-[#27272a] text-center text-xs"
                            />
                        </div>
                    </div>

                    {/* Table Modifier Keys */}
                    <div className="space-y-3 pt-2">
                        <div className="text-xs font-medium text-gray-300">Table Modifier Keys</div>

                        <div className="grid grid-cols-[1fr,auto] gap-4 items-center">
                            <span className="text-xs text-gray-400">New Pairs</span>
                            <div className="flex gap-2">
                                {['Shift', 'Ctrl', 'Alt', 'Win'].map(key => (
                                    <ModifierButton
                                        key={`new-${key}`}
                                        label={key}
                                        active={modifiers.newPairs === key}
                                        onClick={() => setModifiers({ ...modifiers, newPairs: key })}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-[1fr,auto] gap-4 items-center">
                            <span className="text-xs text-gray-400">Final Stretch</span>
                            <div className="flex gap-2">
                                {['Shift', 'Ctrl', 'Alt', 'Win'].map(key => (
                                    <ModifierButton
                                        key={`final-${key}`}
                                        label={key}
                                        active={modifiers.finalStretch === key}
                                        onClick={() => setModifiers({ ...modifiers, finalStretch: key })}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-[1fr,auto] gap-4 items-center">
                            <span className="text-xs text-gray-400">Migrated</span>
                            <div className="flex gap-2">
                                {['Shift', 'Ctrl', 'Alt', 'Win'].map(key => (
                                    <ModifierButton
                                        key={`migrated-${key}`}
                                        label={key}
                                        active={modifiers.migrated === key}
                                        onClick={() => setModifiers({ ...modifiers, migrated: key })}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Row Keys */}
                    <div className="space-y-3 pt-2 border-t border-[#27272a]">
                        <div className="text-xs font-medium text-gray-300">Row Keys</div>
                        {[1, 2, 3, 4, 5, 6].map(num => (
                            <div key={num} className="flex items-center justify-between">
                                <span className="text-xs text-gray-400">Row {num}</span>
                                <div className="w-24">
                                    <Input
                                        value={num.toString()}
                                        readOnly
                                        className="h-8 bg-[#1a1b1e] border-[#27272a] text-center text-xs"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-4 border-t border-[#27272a] flex items-center justify-between bg-[#0d0e11]">
                    <button className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors">
                        <RotateCcw size={14} />
                        Reset
                    </button>
                    <Button onClick={onClose} className="bg-[#4F83FF] hover:bg-[#3d6be0] text-white h-8 px-6 text-xs font-medium rounded-full">
                        Done
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
