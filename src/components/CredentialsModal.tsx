import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, AlertCircle, X, KeySquare } from 'lucide-react';

interface CredentialsModalProps {
    serviceName: string;
    onClose: () => void;
    onSubmit: (credentials: { username?: string; password?: string }) => void;
}

export default function CredentialsModal({ serviceName, onClose, onSubmit }: CredentialsModalProps) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ username, password });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden font-sans"
            >
                <div className="flex justify-between items-center bg-zinc-900 border-b border-white/5 px-6 py-4">
                    <div className="flex items-center space-x-3 text-emerald-400">
                        <KeySquare className="w-5 h-5" />
                        <h2 className="text-zinc-100 font-semibold tracking-wide">Provide Credentials</h2>
                    </div>
                    <button onClick={onClose} className="text-zinc-500 hover:text-zinc-300 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6">
                    <div className="flex items-start space-x-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 p-4 rounded-xl mb-6">
                        <Lock className="w-5 h-5 shrink-0 mt-0.5" />
                        <div className="text-sm">
                            <p className="font-semibold mb-1 text-blue-300">Security Guarantee</p>
                            <p className="leading-relaxed opacity-90">
                                Your secrets are safe. Credentials are encrypted and sent directly to the agent runtime for {serviceName}. They are <strong>never stored</strong> in our databases.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-1.5 ml-1">Account Email / Username</label>
                            <input
                                type="text"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all placeholder:text-zinc-600"
                                placeholder="name@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-1.5 ml-1">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all placeholder:text-zinc-600"
                                placeholder="••••••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-6 flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.3)]"
                        >
                            <span>Secure Connect & Auto-Cancel</span>
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
}
