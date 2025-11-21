"use client";

import { User, Languages, Rocket, LogOut } from "lucide-react";
import { PopoverContent } from "../ui/popover";

interface ProfilePopupProps {
    onClose: () => void;
}

export function ProfilePopup({ onClose }: ProfilePopupProps) {
    return (
        <PopoverContent
            className="w-[240px] p-1 bg-[#14151a] border-[#27272a] rounded-xl shadow-2xl overflow-hidden"
            align="end"
            sideOffset={8}
        >
            <div className="flex flex-col">
                <button className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-white hover:bg-[#27272a] rounded-lg transition-colors text-left">
                    <User size={16} className="text-gray-400" />
                    Account and Security
                </button>
                <button className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-white hover:bg-[#27272a] rounded-lg transition-colors text-left">
                    <Languages size={16} className="text-gray-400" />
                    Auto Translate
                </button>
                <button className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-white hover:bg-[#27272a] rounded-lg transition-colors text-left">
                    <Rocket size={16} className="text-gray-400" />
                    Feature Updates
                </button>
                <div className="h-[1px] bg-[#27272a] my-1 mx-2"></div>
                <button className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-[#ef4444] hover:bg-[#27272a] rounded-lg transition-colors text-left">
                    <LogOut size={16} />
                    Log Out
                </button>
            </div>
        </PopoverContent>
    );
}
