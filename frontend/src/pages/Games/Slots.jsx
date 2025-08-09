import React, { useState } from 'react';
import API from '../../api/api';

const ICONS = { elephant: '🐘', crown: '👑', rupee: '₹', lotus: '🌸', diamond: '💎' };

export default function Slots() {
  const [bet, setBet] = useState(200);
  const [reels, setReels] = useState(['-', '-', '-']);
  const [spinning, setSpinning] = useState(false);
  const [balance, setBalance] = useState(0);
  const [msg, setMsg] = useState(null);

  React.useEffect(()=> {
    API.get('/users/me').then(r=>setBalance(r.data.balance)).catch(()=>{});
  },[]);

  const spin = async () => {
    setSpinning(true);
    setMsg(null);
    try {
      const res = await API.post('/games/slots', { betAmount: bet });
      const fakeRoll = ['lotus','rupee','crown','elephant','diamond'];
      let i = 0;
      const interval = setInterval(() => {
        setReels([fakeRoll[i%fakeRoll.length], fakeRoll[(i+1)%fakeRoll.length], fakeRoll[(i+2)%fakeRoll.length]]);
        i++;
      }, 80);
      setTimeout(()=> {
        clearInterval(interval);
        setReels(res.data.reels);
        setSpinning(false);
        setBalance(res.data.balance);
        if (res.data.win > 0) {
          setMsg(`You won ₹${res.data.win} (${res.data.winSymbol})`);
        } else {
          setMsg('No win — try again!');
        }
      }, 1400);
    } catch (err) {
      setSpinning(false);
      setMsg(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <div className="bg-gradient-to-b from-black/60 to-palace/40 rounded-2xl p-4 border border-dorado/20">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl text-dorado font-bold">Royal Slots</h2>
          <div className="text-right"><div className="text-xs text-white/70">Balance</div><div className="text-xl font-extrabold">₹ {balance.toLocaleString()}</div></div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 text-5xl justify-items-center">
          {reels.map((r,idx)=>(
            <div key={idx} className="w-28 h-28 flex items-center justify-center rounded bg-black/60 border border-dorado/10 shadow-inner">
              <span>{ICONS[r] || '—'}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <input type="number" value={bet} onChange={e=>setBet(Number(e.target.value))} className="p-2 rounded bg-black/60 border border-dorado/20" />
          <button disabled={spinning} onClick={spin} className="px-5 py-2 rounded-xl bg-gradient-to-r from-dorado to-white/60 text-black font-bold">Spin</button>
          <div className="ml-auto text-sm text-white/60">{msg}</div>
        </div>
      </div>
    </div>
  );
}
