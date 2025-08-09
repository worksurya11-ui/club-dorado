import React, { useState, useEffect } from 'react';
import API from '../../api/api';

export default function ColorPrediction() {
  const [bet, setBet] = useState(100);
  const [choice, setChoice] = useState('red');
  const [timer, setTimer] = useState(60);
  const [result, setResult] = useState(null);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    API.get('/users/me').then(r => setBalance(r.data.balance)).catch(console.log);
  }, []);

  const play = async () => {
    try {
      const res = await API.post('/games/color', { betAmount: bet, color: choice, timer });
      setResult(res.data);
      setBalance(res.data.balance);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="bg-gradient-to-b from-black/60 to-palace/40 rounded-2xl p-4 border border-dorado/20">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-dorado">Color Prediction</h2>
          <div className="text-right">₹ {balance}</div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <button onClick={()=>setChoice('red')} className="p-3 rounded bg-red-700">🔴 Red</button>
          <button onClick={()=>setChoice('green')} className="p-3 rounded bg-green-700">🟢 Green</button>
          <button onClick={()=>setChoice('platinum')} className="p-3 rounded bg-white/10">💎 Platinum</button>
        </div>
        <div className="mt-3 flex gap-2">
          <input type="number" value={bet} onChange={e=>setBet(Number(e.target.value))} className="p-2 rounded bg-black/60" />
          <select value={timer} onChange={e=>setTimer(Number(e.target.value))} className="p-2 rounded bg-black/60">
            <option value={60}>1m</option>
            <option value={120}>2m</option>
            <option value={180}>3m</option>
            <option value={300}>5m</option>
            <option value={600}>10m</option>
          </select>
          <button onClick={play} className="ml-auto px-4 py-2 rounded bg-dorado text-black">Play</button>
        </div>
        {result && <div className="mt-3 p-2 bg-black/30 rounded">Outcome: {result.outcome} — Balance: ₹{result.balance}</div>}
      </div>
    </div>
  );
}
