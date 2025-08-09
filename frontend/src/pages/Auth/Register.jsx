import React, { useState } from 'react';
import API from '../../api/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const nav = useNavigate();
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', { username, password, phone });
      localStorage.setItem('cd_token', res.data.token);
      nav('/');
    } catch (err) {
      setErr(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen p-6">
      <div className="w-full max-w-md bg-gradient-to-br from-royalred/80 via-black/60 to-palace/80 rounded-2xl p-6 shadow-2xl border border-dorado/30">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-extrabold text-dorado">Register</h1>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input required value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Username"
            className="w-full p-3 rounded-xl bg-black/60 border border-dorado/20 placeholder-white/60" />
          <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone (optional)"
            className="w-full p-3 rounded-xl bg-black/60 border border-dorado/20 placeholder-white/60" />
          <input required value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="Password"
            className="w-full p-3 rounded-xl bg-black/60 border border-dorado/20 placeholder-white/60" />
          <button type="submit" className="w-full p-3 rounded-xl bg-gradient-to-r from-dorado to-white/40 text-black font-bold">Register</button>
          {err && <div className="text-red-300 text-sm">{err}</div>}
        </form>
      </div>
    </div>
  );
}
