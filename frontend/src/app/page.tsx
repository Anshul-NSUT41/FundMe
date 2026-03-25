import { WalletConnect } from '@/components/WalletConnect';
import { ContractInfo } from '@/components/ContractInfo';
import { FundForm } from '@/components/FundForm';
import {  Code } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-blue-500/30">
      {/* Background gradients */}
      <div className="fixed inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="border-b border-white/10 bg-black/20 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-auto py-4 sm:py-0 sm:h-20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Code className="text-white" size={20} />
              </div>
              <h1 className="text-xl font-bold tracking-tight">FundMe</h1>
            </div>
            <WalletConnect />
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-12 md:py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 leading-tight pb-2">
              Decentralized Crowdfunding
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              Make secure, fast, and easy crypto payments.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="px-4 pb-24 flex-grow">
          <div className="max-w-6xl mx-auto">
            <ContractInfo />
            <FundForm />
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8 text-center text-gray-500 px-4">
          <p className="flex items-center justify-center gap-2">
            Contract Integration with Foundry 
          </p>
        </footer>
      </div>
    </main>
  );
}
