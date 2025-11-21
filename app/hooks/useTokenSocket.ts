'use client';

import { useState, useEffect } from 'react';

export interface Token {
    id: string;
    name: string;
    symbol: string;
    price: number;
    change24h: number;
    volume24h: number;
    marketCap: number;
    liquidity: number;
    created: number;
    status: 'new' | 'final' | 'migrated';
    progress?: number;
    address: string;
    logo: string;
    verified: boolean;
    description?: string;
    creator?: string;
    social: {
        twitter?: string;
        telegram?: string;
        website?: string;
        pumpfun?: string;
        dexscreener?: string;
        youtube?: string;
    };
    holders: number;
    replies?: number;
    timestamp?: string;
    metrics: {
        priceChange5m?: number;
        priceChange1h?: number;
        priceChange6h?: number;
        priceChangeDS?: number;
        volumeChange?: number;
        holdersChange?: number;
    };
    txCount?: number;
    fees?: number;
    badges?: {
        icon: 'rocket' | 'chef' | 'target' | 'ghost' | 'molecule';
        value: string;
        color: 'red' | 'green' | 'gray';
    }[];
    extraIcons?: {
        icon: 'users' | 'candles' | 'trophy' | 'crown' | 'leaf' | 'hand' | 'search' | 'youtube';
        value: string;
    }[];
    bonding?: {
        value: number;
        color: 'green' | 'red' | 'yellow';
    };
    chain: 'SOL' | 'BNB';
}

// Helper to generate realistic Solana tokens
const createSOLToken = (
    id: string,
    name: string,
    symbol: string,
    logo: string,
    status: 'new' | 'final' | 'migrated',
    ageSeconds: number
): Token => {
    const basePrice = status === 'new' ? Math.random() * 0.0001 :
        status === 'final' ? Math.random() * 0.001 :
            Math.random() * 0.01;

    return {
        id,
        name,
        symbol,
        price: basePrice,
        change24h: (Math.random() - 0.3) * 200,
        volume24h: Math.random() * 50000,
        marketCap: status === 'new' ? Math.random() * 20000 :
            status === 'final' ? 15000 + Math.random() * 50000 :
                50000 + Math.random() * 500000,
        liquidity: Math.random() * 10000,
        created: Date.now() - (ageSeconds * 1000),
        status,
        address: `${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)}`,
        logo,
        verified: Math.random() > 0.6,
        social: {},
        holders: Math.floor(Math.random() * 1000),
        replies: Math.floor(Math.random() * 20),
        timestamp: '', // Will be calculated dynamically
        metrics: {
            priceChange5m: (Math.random() - 0.3) * 30,
            priceChange1h: (Math.random() - 0.3) * 50,
            priceChange6h: (Math.random() - 0.3) * 100,
        },
        txCount: Math.floor(Math.random() * 100),
        bonding: {
            value: status === 'new' ? Math.random() * 20 :
                status === 'final' ? 80 + Math.random() * 19 :
                    100,
            color: status === 'migrated' ? 'green' : Math.random() > 0.5 ? 'green' : 'red'
        },
        extraIcons: [
            { icon: 'users', value: String(Math.floor(Math.random() * 100)) },
            { icon: 'trophy', value: String(Math.floor(Math.random() * 10)) },
        ],
        chain: 'SOL'
    };
};

// Helper to generate BNB tokens with LOWER percentage values
const createBNBToken = (
    id: string,
    name: string,
    symbol: string,
    logo: string,
    status: 'new' | 'final' | 'migrated',
    ageSeconds: number
): Token => {
    const basePrice = status === 'new' ? Math.random() * 0.0001 :
        status === 'final' ? Math.random() * 0.001 :
            Math.random() * 0.01;

    return {
        id,
        name,
        symbol,
        price: basePrice,
        change24h: (Math.random() - 0.5) * 10, // Much lower range: -5% to +5%
        volume24h: Math.random() * 50000,
        marketCap: status === 'new' ? Math.random() * 20000 :
            status === 'final' ? 15000 + Math.random() * 50000 :
                50000 + Math.random() * 500000,
        liquidity: Math.random() * 10000,
        created: Date.now() - (ageSeconds * 1000),
        status,
        address: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}`,
        logo,
        verified: Math.random() > 0.6,
        social: {},
        holders: Math.floor(Math.random() * 1000),
        replies: Math.floor(Math.random() * 20),
        timestamp: '', // Will be calculated dynamically
        metrics: {
            priceChange5m: Math.random() < 0.7 ? 0 : (Math.random() - 0.5) * 5, // Often 0%, max ±2.5%
            priceChange1h: Math.random() < 0.6 ? 0 : (Math.random() - 0.5) * 8, // Often 0%, max ±4%
            priceChange6h: Math.random() < 0.5 ? 0 : (Math.random() - 0.5) * 12, // Often 0%, max ±6%
        },
        txCount: Math.floor(Math.random() * 100),
        bonding: {
            value: status === 'new' ? Math.random() * 20 :
                status === 'final' ? 80 + Math.random() * 19 :
                    100,
            color: status === 'migrated' ? 'green' : Math.random() > 0.5 ? 'green' : 'red'
        },
        extraIcons: [
            { icon: 'users', value: String(Math.floor(Math.random() * 100)) },
            { icon: 'trophy', value: String(Math.floor(Math.random() * 10)) },
        ],
        chain: 'BNB'
    };
};

// Helper to format timestamp
const formatTimestamp = (ageSeconds: number): string => {
    if (ageSeconds < 60) return `${Math.floor(ageSeconds)}s`;
    if (ageSeconds < 3600) return `${Math.floor(ageSeconds / 60)}m`;
    if (ageSeconds < 86400) return `${Math.floor(ageSeconds / 3600)}h`;
    return `${Math.floor(ageSeconds / 86400)}d`;
};

const SOLANA_TOKENS: Token[] = [
    // NEW PAIRS (15 tokens) - Very recent, 0s to 2 minutes (0-120s)
    createSOLToken('sol-new-1', 'BON', 'Built on NOTHING', '🏗️', 'new', 0),
    createSOLToken('sol-new-2', 'PEPE', 'Pepe Classic', '🐸', 'new', 5),
    createSOLToken('sol-new-3', 'MOON', 'To The Moon', '🌙', 'new', 12),
    createSOLToken('sol-new-4', 'DOGE', 'Doge Coin Sol', '🐕', 'new', 18),
    createSOLToken('sol-new-5', 'ROCKET', 'Rocket Fuel', '🚀', 'new', 25),
    createSOLToken('sol-new-6', 'FIRE', 'Burning Hot', '🔥', 'new', 35),
    createSOLToken('sol-new-7', 'DIAMOND', 'Diamond Hands', '💎', 'new', 42),
    createSOLToken('sol-new-8', 'STAR', 'Rising Star', '⭐', 'new', 50),
    createSOLToken('sol-new-9', 'THUNDER', 'Thunder Strike', '⚡', 'new', 65),
    createSOLToken('sol-new-10', 'WAVE', 'Ocean Wave', '🌊', 'new', 75),
    createSOLToken('sol-new-11', 'BULL', 'Bull Market', '🐂', 'new', 85),
    createSOLToken('sol-new-12', 'ALPHA', 'Alpha Dog', '🐺', 'new', 95),
    createSOLToken('sol-new-13', 'GOLD', 'Golden Age', '🏆', 'new', 105),
    createSOLToken('sol-new-14', 'KING', 'King Token', '👑', 'new', 115),
    createSOLToken('sol-new-15', 'ACE', 'Ace in Hole', '🎯', 'new', 120),

    // FINAL STRETCH (12 tokens) - MAXIMUM TIME: 2-24 hours (7200-86400s) - Longer than migrated!
    createSOLToken('sol-final-1', 'ALMOST', 'Almost There', '🎪', 'final', 7200),   // 2h
    createSOLToken('sol-final-2', 'NEAR', 'Nearly Done', '🎭', 'final', 10800),     // 3h
    createSOLToken('sol-final-3', 'CLOSE', 'Close Call', '🎨', 'final', 14400),     // 4h
    createSOLToken('sol-final-4', 'EDGE', 'Edge Token', '🎸', 'final', 21600),      // 6h
    createSOLToken('sol-final-5', 'FINAL', 'Final Boss', '👾', 'final', 28800),     // 8h
    createSOLToken('sol-final-6', 'LAST', 'Last Chance', '🎲', 'final', 36000),     // 10h
    createSOLToken('sol-final-7', 'SPRINT', 'Final Sprint', '🏃', 'final', 43200),  // 12h
    createSOLToken('sol-final-8', 'RUSH', 'Rush Hour', '⏰', 'final', 50400),       // 14h
    createSOLToken('sol-final-9', 'DASH', 'Final Dash', '💨', 'final', 57600),      // 16h
    createSOLToken('sol-final-10', 'MILE', 'Last Mile', '🏁', 'final', 64800),      // 18h
    createSOLToken('sol-final-11', 'PUSH', 'Final Push', '💪', 'final', 72000),     // 20h
    createSOLToken('sol-final-12', 'BOOST', 'Boost Mode', '🚄', 'final', 79200),    // 22h

    // MIGRATED (15 tokens) - 15 minutes to 2 hours (900-7200s) - Less than Final Stretch
    createSOLToken('sol-mig-1', 'SUCCESS', 'Success Story', '🎉', 'migrated', 900),
    createSOLToken('sol-mig-2', 'WINNER', 'Winner Token', '🥇', 'migrated', 1200),
    createSOLToken('sol-mig-3', 'CHAMP', 'Champion', '🏆', 'migrated', 1500),
    createSOLToken('sol-mig-4', 'ELITE', 'Elite Club', '💼', 'migrated', 1800),
    createSOLToken('sol-mig-5', 'PRIME', 'Prime Time', '⭐', 'migrated', 2100),
    createSOLToken('sol-mig-6', 'LEGEND', 'Legendary', '🦸', 'migrated', 2400),
    createSOLToken('sol-mig-7', 'HERO', 'Hero Token', '🦹', 'migrated', 2700),
    createSOLToken('sol-mig-8', 'TITAN', 'Titan Power', '⚔️', 'migrated', 3000),
    createSOLToken('sol-mig-9', 'MASTER', 'Master Class', '🎓', 'migrated', 3300),
    createSOLToken('sol-mig-10', 'PRO', 'Pro League', '🏅', 'migrated', 3600),
    createSOLToken('sol-mig-11', 'TOP', 'Top Tier', '🔝', 'migrated', 4200),
    createSOLToken('sol-mig-12', 'MEGA', 'Mega Win', '💰', 'migrated', 4800),
    createSOLToken('sol-mig-13', 'ULTRA', 'Ultra Rare', '💠', 'migrated', 5400),
    createSOLToken('sol-mig-14', 'SUPER', 'Super Star', '🌟', 'migrated', 6000),
    createSOLToken('sol-mig-15', 'POWER', 'Power House', '⚡', 'migrated', 7200),
];

// BNB tokens with Chinese names
const BNB_TOKENS: Token[] = [
    // NEW PAIRS (15 tokens) - Very recent, 0s to 2 minutes (0-120s)
    createBNBToken('bnb-new-1', '闪电', 'lightning', '⚡', 'new', 0),
    createBNBToken('bnb-new-2', '火箭', 'rocket', '🚀', 'new', 5),
    createBNBToken('bnb-new-3', '月亮', 'moon', '🌙', 'new', 12),
    createBNBToken('bnb-new-4', '金龙', 'golden dragon', '🐉', 'new', 18),
    createBNBToken('bnb-new-5', '财富', 'wealth', '💰', 'new', 25),
    createBNBToken('bnb-new-6', '钻石', 'diamond', '💎', 'new', 35),
    createBNBToken('bnb-new-7', '凤凰', 'phoenix', '🔥', 'new', 42),
    createBNBToken('bnb-new-8', '星辰', 'stars', '⭐', 'new', 50),
    createBNBToken('bnb-new-9', '老虎', 'tiger', '🐅', 'new', 65),
    createBNBToken('bnb-new-10', '熊猫', 'panda', '🐼', 'new', 75),
    createBNBToken('bnb-new-11', '狮子', 'lion', '🦁', 'new', 85),
    createBNBToken('bnb-new-12', '麒麟', 'unicorn', '🦄', 'new', 95),
    createBNBToken('bnb-new-13', '黄金', 'gold', '🏆', 'new', 105),
    createBNBToken('bnb-new-14', '皇冠', 'crown', '👑', 'new', 115),
    createBNBToken('bnb-new-15', '宝石', 'gem', '💠', 'new', 120),

    // FINAL STRETCH (12 tokens) - 2-24 hours (7200-86400s)
    createBNBToken('bnb-final-1', '天使', 'angel', '👼', 'final', 7200),
    createBNBToken('bnb-final-2', '战士', 'warrior', '⚔️', 'final', 10800),
    createBNBToken('bnb-final-3', '巨人', 'giant', '👹', 'final', 14400),
    createBNBToken('bnb-final-4', '魔法', 'magic', '🪄', 'final', 21600),
    createBNBToken('bnb-final-5', '冠军', 'champion', '🎖️', 'final', 28800),
    createBNBToken('bnb-final-6', '幸运', 'lucky', '🍀', 'final', 36000),
    createBNBToken('bnb-final-7', '速度', 'speed', '💨', 'final', 43200),
    createBNBToken('bnb-final-8', '力量', 'power', '💪', 'final', 50400),
    createBNBToken('bnb-final-9', '智慧', 'wisdom', '🦉', 'final', 57600),
    createBNBToken('bnb-final-10', '勇气', 'courage', '🦸', 'final', 64800),
    createBNBToken('bnb-final-11', '光明', 'light', '✨', 'final', 72000),
    createBNBToken('bnb-final-12', '希望', 'hope', '🌈', 'final', 79200),

    // MIGRATED (15 tokens) - 15 minutes to 2 hours (900-7200s)
    createBNBToken('bnb-mig-1', '成功', 'success', '🎉', 'migrated', 900),
    createBNBToken('bnb-mig-2', '胜利', 'victory', '🥇', 'migrated', 1200),
    createBNBToken('bnb-mig-3', '英雄', 'hero', '🦹', 'migrated', 1500),
    createBNBToken('bnb-mig-4', '传奇', 'legend', '⚡', 'migrated', 1800),
    createBNBToken('bnb-mig-5', '帝王', 'emperor', '👑', 'migrated', 2100),
    createBNBToken('bnb-mig-6', '巅峰', 'peak', '⛰️', 'migrated', 2400),
    createBNBToken('bnb-mig-7', '霸主', 'overlord', '🔱', 'migrated', 2700),
    createBNBToken('bnb-mig-8', '神话', 'myth', '🌟', 'migrated', 3000),
    createBNBToken('bnb-mig-9', '王者', 'king', '🏅', 'migrated', 3300),
    createBNBToken('bnb-mig-10', '精英', 'elite', '💼', 'migrated', 3600),
    createBNBToken('bnb-mig-11', '大师', 'master', '🎓', 'migrated', 4200),
    createBNBToken('bnb-mig-12', '至尊', 'supreme', '🔝', 'migrated', 4800),
    createBNBToken('bnb-mig-13', '无敌', 'invincible', '💥', 'migrated', 5400),
    createBNBToken('bnb-mig-14', '极致', 'ultimate', '✨', 'migrated', 6000),
    createBNBToken('bnb-mig-15', '完美', 'perfect', '💯', 'migrated', 7200),
];

const ALL_TOKENS = [...SOLANA_TOKENS, ...BNB_TOKENS];

import { useAppSelector } from "@/app/lib/hooks";

export function useTokenSocket() {
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);
    const [tokens, setTokens] = useState<Token[]>([]);

    // Initialize tokens based on selected chain
    useEffect(() => {
        const chainTokens = ALL_TOKENS.filter(t => t.chain === selectedChain);
        // Calculate initial timestamps
        const tokensWithTimestamps = chainTokens.map(token => ({
            ...token,
            timestamp: formatTimestamp((Date.now() - token.created) / 1000)
        }));
        setTokens(tokensWithTimestamps);
    }, [selectedChain]);

    // Real-time timestamp updates every second
    useEffect(() => {
        const timestampInterval = setInterval(() => {
            setTokens((prevTokens) =>
                prevTokens.map((token) => {
                    const ageSeconds = (Date.now() - token.created) / 1000;
                    return {
                        ...token,
                        timestamp: formatTimestamp(ageSeconds)
                    };
                })
            );
        }, 1000); // Update every second

        return () => clearInterval(timestampInterval);
    }, []);

    // Mock WebSocket - Update prices and metrics every 2 seconds
    useEffect(() => {
        const wsInterval = setInterval(() => {
            setTokens((prevTokens) =>
                prevTokens.map((token) => {
                    // Price fluctuation
                    const priceChange = (Math.random() - 0.5) * 0.02 * token.price;
                    const newPrice = Math.max(0.000001, token.price + priceChange);

                    // Volume changes
                    const volumeChange = (Math.random() - 0.5) * 0.1 * token.volume24h;
                    const newVolume = Math.max(0, token.volume24h + volumeChange);

                    // Holder changes (small increments)
                    const holderChange = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
                    const newHolders = Math.max(0, token.holders + holderChange);

                    // TX count increments occasionally
                    const txIncrement = Math.random() > 0.8 ? 1 : 0;
                    const newTxCount = (token.txCount || 0) + txIncrement;

                    // Update metrics
                    const newChange5m = (newPrice - token.price) / token.price * 100;

                    return {
                        ...token,
                        price: newPrice,
                        volume24h: newVolume,
                        holders: newHolders,
                        txCount: newTxCount,
                        change24h: token.change24h + (Math.random() - 0.5) * 0.5,
                        metrics: {
                            ...token.metrics,
                            priceChange5m: token.metrics.priceChange5m
                                ? token.metrics.priceChange5m * 0.9 + newChange5m * 0.1
                                : newChange5m,
                        },
                        marketCap: newPrice * newHolders * 1000, // Simplified MC calculation
                    };
                })
            );
        }, 2000); // Update every 2 seconds for dynamic feel

        return () => clearInterval(wsInterval);
    }, []);

    // Add new token every 10 seconds - ONLY TO NEW PAIRS COLUMN
    useEffect(() => {
        let counter = 0;
        const addTokenInterval = setInterval(() => {
            counter++;
            const currentChain = (window as Window & { __selectedChain?: 'SOL' | 'BNB' }).__selectedChain || selectedChain;

            if (currentChain === 'SOL') {
                const emojis = ['🚀', '💎', '⚡', '🔥', '🌟', '💰', '🎯', '🦄', '🌊', '⭐'];

                // ALWAYS create 'new' status - only appears in New Pairs column
                const newToken = createSOLToken(
                    `dynamic-sol-${Date.now()}`,
                    `NewToken${counter}`,
                    `TKN${counter}`,
                    emojis[Math.floor(Math.random() * emojis.length)],
                    'new', // Always 'new' status
                    0 // Just created
                );

                // Add timestamp
                newToken.timestamp = formatTimestamp(0);

                setTokens((prevTokens) => [newToken, ...prevTokens]);
            } else if (currentChain === 'BNB') {
                // BNB tokens with Chinese names
                const chineseNames = ['龙虎', '财神', '福星', '吉祥', '繁荣', '辉煌', '荣耀', '飞翔', '奔腾', '冲刺'];
                const englishNames = ['dragon tiger', 'fortune god', 'lucky star', 'auspicious', 'prosperity', 'glory', 'honor', 'soaring', 'galloping', 'sprint'];
                const emojis = ['🐉', '💰', '⭐', '🍀', '📈', '✨', '🏆', '🦅', '🐎', '⚡'];

                const randomIndex = Math.floor(Math.random() * chineseNames.length);

                const newToken = createBNBToken(
                    `dynamic-bnb-${Date.now()}`,
                    chineseNames[randomIndex],
                    englishNames[randomIndex],
                    emojis[randomIndex],
                    'new', // Always 'new' status
                    0 // Just created
                );

                // Add timestamp
                newToken.timestamp = formatTimestamp(0);

                setTokens((prevTokens) => [newToken, ...prevTokens]);
            }
        }, 10000); // Every 10 seconds

        return () => clearInterval(addTokenInterval);
    }, [selectedChain]);

    return tokens;
}
