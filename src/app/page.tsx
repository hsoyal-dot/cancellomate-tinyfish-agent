'use client';

import { useState } from 'react';
import { ShieldCheck, Activity, CreditCard, Play } from 'lucide-react';
import CancellationTerminal from '@/components/CancellationTerminal';
import CredentialsModal from '@/components/CredentialsModal';
import CustomTargetInput from '@/components/CustomTargetInput';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_SUBSCRIPTIONS = [
  { id: '1', name: 'The New York Times', url: 'https://myaccount.nytimes.com/seg', price: '$17.00/mo', status: 'Active', difficulty: 'Medium', logo: 'bg-zinc-100/10 text-white' },
  { id: '2', name: 'Adobe Creative Cloud', url: 'https://account.adobe.com/plans', price: '$54.99/mo', status: 'Active', difficulty: 'Extreme', logo: 'bg-red-500/10 text-red-500' },
  { id: '3', name: 'Planet Fitness (Black Card)', url: 'https://www.planetfitness.com/my-account/subscription', price: '$24.99/mo', status: 'Active', difficulty: 'High', logo: 'bg-purple-500/10 text-purple-500' },
  { id: '4', name: 'Spotify Premium', url: 'https://www.spotify.com/account/overview', price: '$10.99/mo', status: 'Active', difficulty: 'Low', logo: 'bg-emerald-500/10 text-emerald-500' },
];

export default function Home() {
  const [activeTarget, setActiveTarget] = useState<{ name: string, url: string, credentials?: any } | null>(null);
  const [showCredentialsModal, setShowCredentialsModal] = useState<{ name: string, url: string } | null>(null);

  const handleCancelClick = async (sub: { name: string, url: string }) => {
    setActiveTarget({ name: sub.name, url: sub.url });
  };

  const handleProvideCredentials = (sub: typeof MOCK_SUBSCRIPTIONS[0]) => {
    setShowCredentialsModal({ name: sub.name, url: sub.url });
  };

  const handleCustomTargetSubmit = (data: { name: string; url: string; credentials?: { username?: string; password?: string } }) => {
    setActiveTarget({
      name: data.name,
      url: data.url,
      credentials: data.credentials
    });
  };

  const handleCredentialsSubmit = (credentials: any) => {
    if (showCredentialsModal) {
      setActiveTarget({
        name: showCredentialsModal.name,
        url: showCredentialsModal.url,
        credentials
      });
      setShowCredentialsModal(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500/30 font-sans pb-20">
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-[#050505] to-[#050505]" />
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-24">
        <header className="mb-16 flex justify-between items-end border-b border-white/5 pb-8">
          <div>
            <div className="flex items-center space-x-3 text-emerald-400 mb-3">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-sm font-semibold tracking-widest uppercase">TinyFish Web Agent</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
              Subscription Manager
            </h1>
            <p className="text-zinc-400 mt-4 max-w-xl leading-relaxed">
              Our autonomous web agent navigates complex "dark patterns" and intentional friction to cancel your unwanted subscriptions.
            </p>
          </div>
          <div className="hidden md:flex items-center space-x-2 text-sm text-zinc-500 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Agent Status: Ready</span>
          </div>
        </header>

        <CustomTargetInput onSubmit={handleCustomTargetSubmit} />

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-medium text-zinc-100">Popular Targets</h2>
          <div className="h-px flex-1 bg-white/5 mx-6"></div>
        </div>

        <div className="grid gap-6">
          {MOCK_SUBSCRIPTIONS.map((sub, i) => (
            <motion.div
              key={sub.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="flex items-center space-x-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${sub.logo}`}>
                  {sub.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-medium text-zinc-100">{sub.name}</h3>
                  <div className="flex items-center text-sm mt-1 space-x-3 text-zinc-500">
                    <span className="flex items-center">
                      <CreditCard className="w-3.5 h-3.5 mr-1.5" />
                      {sub.price}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-zinc-700" />
                    <span className="text-emerald-400/80">{sub.status}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 md:mt-0 flex items-center space-x-6 w-full md:w-auto">
                <div className="hidden md:flex flex-col items-end mr-4">
                  <span className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Cancellation Difficulty</span>
                  <span className={`text-sm font-medium ${sub.difficulty === 'Extreme' ? 'text-red-400' :
                    sub.difficulty === 'High' ? 'text-orange-400' : 'text-zinc-300'
                    }`}>
                    {sub.difficulty}
                  </span>
                </div>
                <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-3 w-full md:w-auto">
                  <button
                    onClick={() => handleProvideCredentials(sub)}
                    className="w-full md:w-auto flex items-center justify-center space-x-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 px-5 py-3 rounded-xl transition-all duration-300 border border-emerald-500/20 hover:border-emerald-500/30 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] font-medium text-sm"
                  >
                    <span>Provide Credentials</span>
                  </button>
                  <button
                    onClick={() => handleCancelClick(sub)}
                    className="w-full md:w-auto flex items-center justify-center space-x-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 px-5 py-3 rounded-xl transition-all duration-300 border border-red-500/20 hover:border-red-500/30 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.15)] font-medium text-sm"
                  >
                    <span>Auto-Cancel</span>
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeTarget && (
          <CancellationTerminal
            serviceName={activeTarget.name}
            targetUrl={activeTarget.url}
            credentials={activeTarget.credentials}
            onClose={() => setActiveTarget(null)}
          />
        )}

        {showCredentialsModal && (
          <CredentialsModal
            serviceName={showCredentialsModal.name}
            onClose={() => setShowCredentialsModal(null)}
            onSubmit={handleCredentialsSubmit}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
