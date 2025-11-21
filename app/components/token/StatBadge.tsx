"use client"

import { LucideIcon } from "lucide-react";
import { cn } from "@/app/lib/utils";

interface StatBadgeProps {
    icon?: LucideIcon;
    label?: string;
    value: string | number;
    change?: number;
    variant?: 'positive' | 'negative' | 'neutral' | 'primary';
    className?: string;
}

export function StatBadge({ icon: Icon, label, value, change, variant = 'neutral', className }: StatBadgeProps) {
    const variantStyles = {
        positive: 'text-success',
        negative: 'text-danger',
        neutral: 'text-muted',
        primary: 'text-primary'
    };

    const formatChange = (val: number) => {
        if (val === 0) return '0%';
        const prefix = val > 0 ? '+' : '';
        return `${prefix}${val}%`;
    };

    return (
        <div className={cn(
            "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-mono",
            "bg-white/5 border border-white/10",
            className
        )}>
            {Icon && <Icon size={10} className={variantStyles[variant]} />}
            {label && <span className="text-gray-400">{label}:</span>}
            <span className={cn("font-semibold", variantStyles[variant])}>
                {typeof value === 'number' ? value.toLocaleString() : value}
            </span>
            {change !== undefined && (
                <span className={cn(
                    "text-[10px]",
                    change >= 0 ? 'text-success' : 'text-danger'
                )}>
                    {formatChange(change)}
                </span>
            )}
        </div>
    );
}
