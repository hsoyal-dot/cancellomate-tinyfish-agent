'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldAlert, CheckCircle2, Loader2, X } from 'lucide-react';

interface Log {
  id: string;
  type: 'info' | 'action' | 'success' | 'warning' | 'error';
  message: string;
  timestamp: string;
}

export default function CancellationTerminal({ serviceName, targetUrl, credentials, onClose }: { serviceName: string, targetUrl: string, credentials?: { username?: string, password?: string }, onClose: () => void }) {
  const [logs, setLogs] = useState<Log[]>([]);
  const [status, setStatus] = useState<'initializing' | 'running' | 'success' | 'error'>('initializing');
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    let isCancelled = false;

    const runAgent = async () => {
      try {
        setLogs([{ id: Math.random().toString(), type: 'info', message: `Initializing TinyFish Agent for target: ${serviceName}`, timestamp: new Date().toLocaleTimeString([], { hour12: false }) }]);
        setStatus('running');

        // Emulate streaming thoughts before the final API completion
        const emulate = setTimeout(() => {
          if (isCancelled) return;
          setLogs(prev => [...prev, { id: Math.random().toString(), type: 'info', message: 'Analyzing DOM tree and navigating security challenges...', timestamp: new Date().toLocaleTimeString([], { hour12: false }) }]);
        }, 3000);

        let goalPrompt = `Log into the user's account for ${serviceName}. `;
        if (credentials && credentials.username) {
          goalPrompt += `Use the username/email: "${credentials.username}" and the password: "${credentials.password}". `;
        }
        goalPrompt += `Find the billing or account settings page. Navigate the cancellation flow. Ignore any discount or pause offers. Click the final 'Cancel Subscription' button.`;

        const response = await fetch('/api/cancel', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            goal: goalPrompt,
            url: targetUrl
          }),
        });

        const data = await response.json();

        if (!isCancelled) {
          if (response.ok) {
            setLogs(prev => [...prev, { id: Math.random().toString(), type: 'success', message: `TinyFish Agent completed successfully: ${JSON.stringify(data.result || 'Done')}`, timestamp: new Date().toLocaleTimeString([], { hour12: false }) }]);
            setStatus('success');
          } else {
            setLogs(prev => [...prev, { id: Math.random().toString(), type: 'error', message: `Execution failed: ${data.error || 'Unknown error'}`, timestamp: new Date().toLocaleTimeString([], { hour12: false }) }]);
            setStatus('error');
          }
        }
        clearTimeout(emulate);
      } catch (e: any) {
        if (!isCancelled) {
          setLogs(prev => [...prev, { id: Math.random().toString(), type: 'error', message: `Network error: ${e.message}`, timestamp: new Date().toLocaleTimeString([], { hour12: false }) }]);
          setStatus('error');
        }
      }
    };

    runAgent();

    return () => {
      isCancelled = true;
    };
  }, [serviceName]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="fixed top-0 right-0 h-full w-[500px] max-w-full bg-[#0a0a0a] border-l border-white/10 shadow-2xl p-6 flex flex-col z-50 font-mono"
    >
      <div className="flex justify-between items-center bg-zinc-900 -mx-6 -mt-6 px-6 py-4 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <Terminal className="w-5 h-5 text-emerald-400" />
          <h2 className="text-zinc-100 font-semibold tracking-wide">TinyFish Execution Log</h2>
        </div>
        <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center space-x-3 py-4 border-b border-white/5 mb-4">
        {status === 'initializing' || status === 'running' ? (
          <Loader2 className="w-5 h-5 text-emerald-400 animate-spin" />
        ) : status === 'success' ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        ) : (
          <ShieldAlert className="w-5 h-5 text-red-500" />
        )}
        <span className="text-sm uppercase tracking-widest text-emerald-400 font-semibold">
          {status === 'running' ? 'Agent Active' : status}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2 pb-4">
        {logs.map((log) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={log.id}
            className="text-sm leading-relaxed"
          >
            <span className="text-zinc-500 mr-3">[{log.timestamp}]</span>
            <span className={
              log.type === 'action' ? 'text-blue-400' :
                log.type === 'success' ? 'text-emerald-400' :
                  log.type === 'warning' ? 'text-amber-400' :
                    log.type === 'error' ? 'text-red-500' :
                      'text-zinc-300'
            }>
              {log.message}
            </span>
          </motion.div>
        ))}
        {status === 'running' && (
          <div className="flex items-center text-zinc-500 mt-2">
            <span className="mr-2">&gt;</span>
            <span className="animate-pulse">_</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
