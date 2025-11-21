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

    // NEW FIELDS from screenshot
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
        priceChangeDS?: number; // Dexscreener
        volumeChange?: number;
        holdersChange?: number;
    };
    // New fields for detailed card layout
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

const MOCK_TOKENS: Token[] = [
    // --- BNB TOKENS (Existing) ---
    {
        id: '1',
        name: '长鹏一郎 长鹏一郎',
        symbol: 'Nagao Hoichiro',
        price: 0.00000376,
        change24h: 4,
        volume24h: 606,
        marketCap: 5100,
        liquidity: 1200,
        created: Date.now() - 27000, // 27s ago
        status: 'new',
        address: '0x51...4444',
        logo: '👮',
        verified: true,
        description: 'Nagao Hoichiro Nagao Hoichiro',
        social: {},
        holders: 15,
        replies: 6,
        timestamp: '27s',
        metrics: {
            priceChange5m: 4,
            priceChange1h: 0,
            priceChange6h: 0,
            volumeChange: 0,
            holdersChange: 3
        },
        txCount: 5,
        bonding: { value: 9.00, color: 'green' },
        extraIcons: [
            { icon: 'leaf', value: '4%' },
            { icon: 'hand', value: '3%' },
            { icon: 'crown', value: '5mo' }
        ],
        chain: 'BNB'
    },
    {
        id: '2',
        name: 'dip dog in pain',
        symbol: 'dip',
        price: 0.00000382,
        change24h: 7,
        volume24h: 499,
        marketCap: 5470,
        liquidity: 1000,
        created: Date.now() - 53000, // 53s ago
        status: 'new',
        address: '0x2b...4444',
        logo: '🐕',
        verified: false,
        description: 'dog in pain',
        social: {},
        holders: 2,
        replies: 0,
        timestamp: '53s',
        metrics: {
            priceChange5m: 7,
            priceChange1h: 0,
            priceChange6h: 0,
            volumeChange: 0,
            holdersChange: 3
        },
        txCount: 7,
        bonding: { value: 1, color: 'green' },
        extraIcons: [
            { icon: 'users', value: '2' },
            { icon: 'trophy', value: '0' },
            { icon: 'crown', value: '0/28' }
        ],
        chain: 'BNB'
    },
    {
        id: '3',
        name: '小鬼4朗 小鬼4朗',
        symbol: 'Little Ghost 4 Lang',
        price: 0.00000564,
        change24h: 9,
        volume24h: 2000,
        marketCap: 5640,
        liquidity: 1500,
        created: Date.now() - 60000, // 1m ago
        status: 'new',
        address: '0x4d...4444',
        logo: '👹',
        verified: true,
        description: 'Little Ghost 4 Lang',
        social: {},
        holders: 2,
        replies: 1,
        timestamp: '1m',
        metrics: {
            priceChange5m: 9,
            priceChange1h: 0,
            priceChange6h: 0,
            volumeChange: 0,
            holdersChange: 9
        },
        txCount: 4,
        bonding: { value: 18, color: 'red' },
        extraIcons: [
            { icon: 'leaf', value: '9%' },
            { icon: 'hand', value: '9%' },
            { icon: 'crown', value: '11mo' }
        ],
        chain: 'BNB'
    },
    {
        id: '4',
        name: '龟田长鹏 龟田长鹏',
        symbol: 'Kameda Nagaho',
        price: 0.00000506,
        change24h: 3,
        volume24h: 580,
        marketCap: 5060,
        liquidity: 1200,
        created: Date.now() - 60000, // 1m ago
        status: 'new',
        address: '0x50...4444',
        logo: '👨‍🦲',
        verified: true,
        description: 'Kameda Nagaho Kameda Nagaho',
        social: {},
        holders: 1,
        replies: 3,
        timestamp: '1m',
        metrics: {
            priceChange5m: 3,
            priceChange1h: 0,
            priceChange6h: 0,
            volumeChange: 0,
            holdersChange: 3
        },
        txCount: 5,
        bonding: { value: 6, color: 'red' },
        extraIcons: [
            { icon: 'leaf', value: '3%' },
            { icon: 'hand', value: '3%' },
            { icon: 'crown', value: '3mo' }
        ],
        chain: 'BNB'
    },
    {
        id: '5',
        name: 'Paype Paypay的吉祥物',
        symbol: 'Paype',
        price: 0.00000523,
        change24h: 5,
        volume24h: 378,
        marketCap: 5230,
        liquidity: 1000,
        created: Date.now() - 60000, // 1m ago
        status: 'new',
        address: '0xa0...4444',
        logo: '🤡',
        verified: true,
        description: "Paypay's mascot",
        social: {
            youtube: 'https://youtube.com'
        },
        holders: 0,
        replies: 0,
        timestamp: '1m',
        metrics: {
            priceChange5m: 5,
            priceChange1h: 0,
            priceChange6h: 0,
            volumeChange: 0,
            holdersChange: 5
        },
        txCount: 5,
        bonding: { value: 5, color: 'green' },
        extraIcons: [
            { icon: 'youtube', value: '' },
            { icon: 'leaf', value: '5%' },
            { icon: 'hand', value: '5%' },
            { icon: 'crown', value: '5%' }
        ],
        chain: 'BNB'
    },

    // --- SOLANA TOKENS (New from Image) ---
    {
        id: 'sol-1',
        name: 'DDWB 大道无边',
        symbol: 'The Great Way is Boundless',
        price: 0.00000126,
        change24h: 20,
        volume24h: 26000,
        marketCap: 1260000,
        liquidity: 50000,
        created: Date.now() - 6000, // 6s ago
        status: 'new',
        address: '2osB...2Pwc',
        logo: '🌊',
        verified: false,
        description: 'The Great Way is Boundless',
        social: {},
        holders: 328,
        replies: 0,
        timestamp: '6s',
        metrics: {
            priceChange5m: 20,
            priceChange1h: 0,
            priceChange6h: 0,
            volumeChange: 0,
            holdersChange: 0
        },
        txCount: 14,
        bonding: { value: 0.048, color: 'green' }, // Using bonding value field for progress
        extraIcons: [
            { icon: 'users', value: '9' },
            { icon: 'trophy', value: '0' },
            { icon: 'crown', value: '328/330' }
        ],
        chain: 'SOL'
    },
    {
        id: 'sol-2',
        name: 'BTC Bottom Bitcoin pls go to moon',
        symbol: 'BTC Bottom',
        price: 0.000104,
        change24h: 96,
        volume24h: 4000,
        marketCap: 104000,
        liquidity: 20000,
        created: Date.now() - 60000, // 1m ago
        status: 'final',
        address: 'BcEH...XExS',
        logo: '₿',
        verified: true,
        description: 'Bitcoin pls go to moon',
        social: {},
        holders: 29,
        replies: 0,
        timestamp: '1m',
        metrics: {
            priceChange5m: 96,
            priceChange1h: 96,
            priceChange6h: 0,
            volumeChange: 0,
            holdersChange: 0
        },
        txCount: 36,
        bonding: { value: 0.035, color: 'red' },
        extraIcons: [
            { icon: 'users', value: '29' },
            { icon: 'trophy', value: '0' },
            { icon: 'crown', value: '0/1' }
        ],
        chain: 'SOL'
    },
    {
        id: 'sol-3',
        name: 'DANKDOGE Dank Doge',
        symbol: 'DANKDOGE',
        price: 0.0000225,
        change24h: 7,
        volume24h: 11000,
        marketCap: 22500,
        liquidity: 5000,
        created: Date.now() - 9000, // 9s ago
        status: 'migrated',
        address: 'B2go...moon',
        logo: '😎',
        verified: true,
        description: 'Dank Doge',
        social: {},
        holders: 140,
        replies: 0,
        timestamp: '9s',
        metrics: {
            priceChange5m: 7,
            priceChange1h: 0,
            priceChange6h: 0,
            volumeChange: 0,
            holdersChange: 0
        },
        txCount: 15,
        bonding: { value: 0.049, color: 'green' },
        extraIcons: [
            { icon: 'users', value: '140' },
            { icon: 'trophy', value: '0' },
            { icon: 'crown', value: '38/159' }
        ],
        chain: 'SOL'
    }
];

import { useAppSelector } from "@/app/lib/hooks";

export function useTokenSocket() {
    const selectedChain = useAppSelector((state) => state.ui.selectedChain);
    const [tokens, setTokens] = useState<Token[]>([]);

    useEffect(() => {
        // Filter tokens based on selected chain
        const chainTokens = MOCK_TOKENS.filter(t => t.chain === selectedChain);
        setTokens(chainTokens);
    }, [selectedChain]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTokens((prevTokens) =>
                prevTokens.map((token) => {
                    const change = (Math.random() - 0.5) * 0.01 * token.price; // Random change within 1%
                    return {
                        ...token,
                        price: Math.max(0, token.price + change),
                        change24h: token.change24h + (Math.random() - 0.5) * 0.1,
                    };
                })
            );
        }, 2000); // Update every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return tokens;
}
