import React, { useState, useEffect } from 'react';
import API from '../api/api';

export default function Wallet() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);

  useEffect(()=>{
    API.get('/users/me').then(r=> {
      setBalance(r.data.balance);
      setTransactions(r.data.transactions || []);
    });
  },[]);

  const claim = async () => {
    const res = await API.post('/users/claim-daily');
    setBalance(res.data.balance);
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="bg-gradient-to-b from-black/60 to-palace/40 rounded-2xl p-4 border border-dorado/20">
        <h2 className="text-xl text-dorado font-bold">Wallet</h2>
        <div className="mt-2">Balance: <strong>₹ {balance}</strong></div>
        <button onClick={claim} className="mt-3 px-4 py-2 rounded bg-dorado text-black">Claim Daily +₹500</button>
        <h3 className="mt-4">Recent</h3>
        <div className="mt-2 max-h-64 overflow-auto">
          {transactions.map((t,i)=>(
            <div key={i} className="p-2 border-b border-white/5">
              <div className="text-sm">{t.type} {t.amount} — ₹{t.balanceAfter}</div>
              <div className="text-xs text-white/60">{new Date(t.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
