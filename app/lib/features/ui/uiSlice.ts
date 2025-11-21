import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type SortField = 'price' | 'change24h' | 'created';
export type SortDirection = 'asc' | 'desc';
export type Chain = 'SOL' | 'BNB';

interface UiState {
    sortField: SortField;
    sortDirection: SortDirection;
    selectedChain: Chain;
    quickBuySize: 'small' | 'large' | 'mega' | 'ultra';
    mcFontSize: 'small' | 'large';
}

const initialState: UiState = {
    sortField: 'created',
    sortDirection: 'desc',
    selectedChain: 'BNB',
    quickBuySize: 'small',
    mcFontSize: 'small',
};

export const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        setSortField: (state, action: PayloadAction<SortField>) => {
            if (state.sortField === action.payload) {
                state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                state.sortField = action.payload;
                state.sortDirection = 'desc';
            }
        },
        setSortDirection: (state, action: PayloadAction<SortDirection>) => {
            state.sortDirection = action.payload;
        },
        setSelectedChain: (state, action: PayloadAction<Chain>) => {
            state.selectedChain = action.payload;
        },
        setQuickBuySize: (state, action: PayloadAction<'small' | 'large' | 'mega' | 'ultra'>) => {
            state.quickBuySize = action.payload;
        },
        setMcFontSize: (state, action: PayloadAction<'small' | 'large'>) => {
            state.mcFontSize = action.payload;
        },
    },
});

export const { setSortField, setSortDirection, setSelectedChain, setQuickBuySize, setMcFontSize } = uiSlice.actions;
export default uiSlice.reducer;
