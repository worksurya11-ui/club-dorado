import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="bg-gradient-to-b from-black/60 to-palace/40 rounded-2xl p-4 border border-dorado/20">
        <h1 className="text-2xl font-bold text-dorado">Welcome to Club Dorado</h1>
        <p className="mt-2 text-white/70">Royal games, virtual coins only.</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Link to="/games/color" className="p-3 rounded bg-black/40 text-center">Color Prediction</Link>
          <Link to="/games/aviator" className="p-3 rounded bg-black/40 text-center">Aviator</Link>
          <Link to="/games/slots" className="p-3 rounded bg-black/40 text-center">Royal Slots</Link>
          <Link to="/wallet" className="p-3 rounded bg-black/40 text-center">Wallet</Link>
        </div>
      </div>
    </div>
  );
}
