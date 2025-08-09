import React from 'react';
import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  const items = [
    { to: '/', icon: '🏠' },
    { to: '/games/color', icon: '🎮' },
    { to: '/wallet', icon: '💰' },
    { to: '/account', icon: '👑' }
  ];
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black/50 px-6 py-3 rounded-full shadow-2xl border border-dorado/20">
      <div className="flex gap-8">
        {items.map(i => (
          <NavLink key={i.to} to={i.to} className={({isActive})=>`text-xl ${isActive?'text-dorado':''}`}>{i.icon}</NavLink>
        ))}
      </div>
    </div>
  );
}
