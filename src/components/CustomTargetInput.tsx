import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Play, Lock } from 'lucide-react';

interface CustomTargetInputProps {
    onSubmit: (data: { name: string; url: string; credentials?: { username?: string; password?: string } }) => void;
}

export default function CustomTargetInput({ onSubmit }: CustomTargetInputProps) {
    const [url, setUrl] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [useCredentials, setUseCredentials] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) return;

        // Extract a readable name from URL (e.g. https://app.netflix.com -> Netflix)
        let extractedName = 'Custom Target';
        try {
            const hostname = new URL(url).hostname;
            const parts = hostname.split('.');
            if (parts.length >= 2) {
                extractedName = parts[parts.length - 2].charAt(0).toUpperCase() + parts[parts.length - 2].slice(1);
            }
        } catch (e) {
            // Ignore invalid URL parsing for the name
        }

        const payload = {
            name: extractedName,
            url: url,
            credentials: useCredentials ? { username, password } : undefined
        };

        onSubmit(payload);
    };

    return (
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm mt-12 mb-8">
            <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Globe className="w-5 h-5" />
                </div>
                <div>
                    <h2 className="text-xl font-medium text-zinc-100">Target a Custom Website</h2>
                    <p className="text-sm text-zinc-400 mt-1">Deploy the TinyFish Agent to any subscription portal</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2 ml-1">Subscription URL (Login or Account Settings Page)</label>
                    <input
                        type="url"
                        required
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all placeholder:text-zinc-600"
                        placeholder="https://app.example.com/billing"
                    />
                </div>

                <div className="pt-2 border-t border-white/5">
                    <button
                        type="button"
                        onClick={() => setUseCredentials(!useCredentials)}
                        className="flex items-center space-x-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                        <Lock className="w-4 h-4" />
                        <span>{useCredentials ? '- Remove Credentials Payload' : '+ Add Credentials Payload (For Auth Gates)'}</span>
                    </button>
                </div>

                <AnimatePresence>
                    {useCredentials && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden"
                        >
                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-2 ml-1">Username / Email</label>
                                <input
                                    type="text"
                                    required={useCredentials}
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all placeholder:text-zinc-600"
                                    placeholder="user@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-2 ml-1">Password</label>
                                <input
                                    type="password"
                                    required={useCredentials}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all placeholder:text-zinc-600"
                                    placeholder="••••••••••••"
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        className="w-full md:w-auto flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 px-8 py-3.5 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] font-semibold"
                    >
                        <span>Launch Agent at Custom Target</span>
                        <Play className="w-4 h-4 fill-current ml-1" />
                    </button>
                </div>
            </form>
        </div>
    );
}
