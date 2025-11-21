"use client"

import { Twitter, Send, Globe, TrendingUp, BarChart3, Copy } from "lucide-react";
import { cn } from "@/app/lib/utils";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "../ui/tooltip";
import { useState } from "react";

interface SocialLinksProps {
    social: {
        twitter?: string;
        telegram?: string;
        website?: string;
        pumpfun?: string;
        dexscreener?: string;
    };
    address: string;
}

export function SocialLinks({ social, address }: SocialLinksProps) {
    const [showCopied, setShowCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(address);
        setShowCopied(true);
        setTimeout(() => setShowCopied(false), 2000);
    };

    const iconClass = "w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors";
    const buttonClass = "group p-1.5 hover:bg-white/10 rounded transition-colors";

    return (
        <TooltipProvider>
            <div className="flex items-center gap-1">
                {/* Twitter */}
                {social.twitter && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <a
                                href={social.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonClass}
                            >
                                <Twitter className={iconClass} />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Twitter</p>
                        </TooltipContent>
                    </Tooltip>
                )}

                {/* Telegram */}
                {social.telegram && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <a
                                href={social.telegram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonClass}
                            >
                                <Send className={iconClass} />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Telegram</p>
                        </TooltipContent>
                    </Tooltip>
                )}

                {/* Website */}
                {social.website && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <a
                                href={social.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonClass}
                            >
                                <Globe className={iconClass} />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Website</p>
                        </TooltipContent>
                    </Tooltip>
                )}

                {/* Pumpfun */}
                {social.pumpfun && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <a
                                href={social.pumpfun}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonClass}
                            >
                                <TrendingUp className={iconClass} />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Pump.fun</p>
                        </TooltipContent>
                    </Tooltip>
                )}

                {/* Dexscreener */}
                {social.dexscreener && (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <a
                                href={social.dexscreener}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonClass}
                            >
                                <BarChart3 className={iconClass} />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Dexscreener</p>
                        </TooltipContent>
                    </Tooltip>
                )}

                {/* Copy Address */}
                <Tooltip open={showCopied}>
                    <TooltipTrigger asChild>
                        <button
                            onClick={handleCopy}
                            className={buttonClass}
                        >
                            <Copy className={iconClass} />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{showCopied ? "Copied!" : "Copy address"}</p>
                    </TooltipContent>
                </Tooltip>
            </div>
        </TooltipProvider>
    );
}
