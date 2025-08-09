import React, { useState } from 'react';
import API from '../../api/api';
import { useAnimation, motion } from 'framer-motion';

export default function Aviator() {
  const [bet, setBet] = useState(500);
  const [autoCash, setAutoCash] = useState(0);
  const [status, setStatus] = useState(null);
  const [balance, setBalance] = useState(0);
  const controls = useAnimation();

  React.useEffect(()=> {
    API.get('/users/me').then(r=>setBalance(r.data.balance)).catch(()=>{});
  },[]);

  const spin = async () => {
    setStatus({ running: true, message: 'Launching...' });
    try {
      const res = await API.post('/games/aviator', { betAmount: bet, cashoutMultiplier: autoCash });
      const crash = res.data.crashMultiplier;
      setStatus({ running: false, crash });
      setBalance(res.data.balance || balance);
      controls.start({
        y: [-20, -200 - Math.min(crash*8, 120)],
        transition: { duration: Math.min(6, Math.log(crash+1)*1.6), ease: 'linear' }
      }).then(()=> controls.set({ y: 0 }));
      if (res.data.payout) {
        setTimeout(()=> { setStatus(s => ({ ...s, popup: `You won ₹${res.data.payout}` })); }, 1200);
      } else if (!res.data.payout && res.data.success === false) {
        setTimeout(()=> setStatus(s=>({...s, popup: 'Crashed — you lost'})), 1200);
      }
    } catch (err) {
      setStatus({ running: false, error: err.response?.data?.message || err.message });
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="bg-gradient-to-b from-black/60 to-palace/40 rounded-2xl p-4 border border-dorado/20">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl text-dorado font-bold">Aviator</h2>
          <div className="text-right"><div className="text-xs text-white/70">Balance</div><div className="text-xl font-extrabold">₹ {balance.toLocaleString()}</div></div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <input type="number" value={bet} onChange={(e)=>setBet(Number(e.target.value))} className="p-3 rounded bg-black/60 border border-dorado/20" />
          <input type="number" value={autoCash} onChange={(e)=>setAutoCash(Number(e.target.value))} className="p-3 rounded bg-black/60 border border-dorado/20" placeholder="Auto cash at x" />
        </div>

        <div className="mt-4 flex items-center">
          <button onClick={spin} className="px-6 py-3 rounded-xl bg-gradient-to-r from-dorado to-white/60 text-black font-bold">Launch</button>
          <div className="ml-4 text-sm text-white/70">{status?.message || ''}</div>
        </div>

        <div className="mt-6 h-40 relative overflow-hidden rounded-lg bg-black/30 border border-dorado/10">
          <motion.div animate={controls} className="absolute left-8 bottom-4 w-28 h-12 flex items-center justify-center">
            <img src="/assets/plane_gold.svg" alt="plane" style={{ width: 120 }} />
          </motion.div>
          <div className="absolute right-6 top-6 text-right">
            <div className="text-sm text-white/60">Crash</div>
            <div className="text-3xl font-bold text-dorado">{status?.crash || '-' }x</div>
          </div>
        </div>

        {status?.popup && <div className="mt-4 p-3 rounded bg-green-900/40 border border-green-500">{status.popup}</div>}
      </div>
    </div>
  );
}
