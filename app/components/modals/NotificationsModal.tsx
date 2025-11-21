"use client";

import { X } from "lucide-react";
import { PopoverContent } from "../ui/popover";

interface NotificationsPopupProps {
    onClose: () => void;
}

export function NotificationsPopup({ onClose }: NotificationsPopupProps) {
    return (
        <PopoverContent
            className="w-[400px] p-0 bg-[#14151a] border-[#27272a] rounded-xl shadow-2xl overflow-hidden"
            align="end"
            sideOffset={8}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#27272a]">
                <h2 className="text-base font-medium text-white">Notifications</h2>
                <div className="flex items-center gap-3">
                    <button className="text-xs font-medium text-gray-500 hover:text-white transition-colors">
                        Clear All
                    </button>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>

            {/* Content / Empty State */}
            <div className="h-[400px] flex flex-col items-center justify-center p-8 text-center bg-[#0a0b0d]">
                {/* Empty state matching the dark void in the reference image */}
            </div>
        </PopoverContent>
    );
}
