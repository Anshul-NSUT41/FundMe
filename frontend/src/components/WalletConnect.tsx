"use client";

import { useEffect, useState } from "react";
import { useAccount, useConnect, useDisconnect, useSwitchChain, useChainId } from 'wagmi';
import { foundry, sepolia } from 'wagmi/chains';
import { Wallet, LogOut, AlertCircle } from 'lucide-react';

export function WalletConnect() {
    const [mounted, setMounted] = useState(false);

    // ✅ ALL HOOKS MUST BE ABOVE ANY RETURN
    const { address, isConnected } = useAccount();
    const { connect, connectors } = useConnect();
    const { disconnect } = useDisconnect();
    const chainId = useChainId();
    const { switchChain } = useSwitchChain();

    useEffect(() => {
        setMounted(true);
    }, []);

    // ✅ AFTER hooks
    if (!mounted) return null;

    const isWrongNetwork = isConnected && chainId !== foundry.id && chainId !== sepolia.id;

    if (isConnected) {
        return (
            <div className="flex flex-col sm:flex-row items-center gap-4">
                {isWrongNetwork && switchChain && (
                    <div className="flex items-center gap-2 text-red-500 bg-red-500/10 px-4 py-2 rounded-lg">
                        <AlertCircle size={18} />
                        <span className="text-sm font-medium">Wrong Network</span>
                        <button
                            onClick={() => switchChain({ chainId: foundry.id })}
                            className="ml-2 text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
                        >
                            Switch target
                        </button>
                    </div>
                )}
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm font-mono text-gray-300">
                        {address?.slice(0, 6)}...{address?.slice(-4)}
                    </span>
                    <button
                        onClick={() => disconnect()}
                        className="ml-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex gap-2">
            {connectors.map((connector) => (
                <button
                    key={connector.uid}
                    onClick={() => connect({ connector })}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all active:scale-95"
                >
                    <Wallet size={18} />
                    Connect {connector.name}
                </button>
            ))}
        </div>
    );
}