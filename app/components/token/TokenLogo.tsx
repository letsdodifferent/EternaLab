"use client"

import { Check } from "lucide-react";
import { cn } from "@/app/lib/utils";

interface TokenLogoProps {
    logo: string;
    symbol: string;
    verified: boolean;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function TokenLogo({ logo, symbol, verified, size = 'md', className }: TokenLogoProps) {
    const sizes = {
        sm: 'w-8 h-8 text-base',
        md: 'w-11 h-11 text-xl',
        lg: 'w-14 h-14 text-3xl'
    };

    return (
        <div className={cn("relative inline-block", className)}>
            <div className={cn(
                "rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 flex items-center justify-center shadow-md",
                sizes[size]
            )}>
                <span className="select-none leading-none">{logo}</span>
            </div>
            {verified && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-primary rounded-full border-2 border-background flex items-center justify-center shadow-md">
                    <Check size={9} className="text-white" strokeWidth={3} />
                </div>
            )}
        </div>
    );
}
