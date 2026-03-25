"use client";

import { useAccount } from 'wagmi';
import { useFundMeReads } from '@/hooks/useFundMeReads';
import { formatEther } from 'viem';
import { Database, User, Code2 } from 'lucide-react';

export function ContractInfo() {
    const { address } = useAccount();
    const {
        version,
        owner,
        amountFunded,
        contractBalance,
    } = useFundMeReads(address);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-start gap-4">
                <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                    <Database size={24} />
                </div>
                <div>
                    <p className="text-sm text-gray-400 font-medium">Contract Balance</p>
                    <p className="text-xl font-bold text-white mt-1">
                        {contractBalance ? formatEther(contractBalance.value) : '0.0'} ETH
                    </p>
                </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-start gap-4">
                <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
                    <User size={24} />
                </div>
                <div>
                    <p className="text-sm text-gray-400 font-medium">Your Contribution</p>
                    <p className="text-xl font-bold text-white mt-1">
                        {amountFunded !== undefined ? formatEther(amountFunded as bigint) : '0.0'} ETH
                    </p>
                </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-start gap-4">
                <div className="p-3 bg-green-500/20 text-green-400 rounded-xl">
                    <Code2 size={24} />
                </div>
                <div>
                    <p className="text-sm text-gray-400 font-medium">Contract Info</p>
                    <div className="mt-1 space-y-1">
                        <p className="text-xs text-gray-300 font-mono">
                            Owner: {owner ? `${(owner as string).slice(0, 6)}...${(owner as string).slice(-4)}` : 'Loading...'}
                        </p>
                        <p className="text-xs text-gray-300">
                            Version: {version !== undefined ? Number(version) : '...'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
