"use client";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createConfig, WagmiProvider, http } from 'wagmi';
import { foundry, sepolia } from 'wagmi/chains';
import { ReactNode } from 'react';

export const config = createConfig({
    chains: [foundry, sepolia],
    transports: {
        [foundry.id]: http('http://127.0.0.1:8545'),
        [sepolia.id]: http(),
    },
});

const queryClient = new QueryClient();

export function Web3Provider({ children }: { children: ReactNode }) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </WagmiProvider>
    );
}
