import React, { useState } from 'react';
import API from '../../api/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { usernameOrPhone: username, password });
      localStorage.setItem('cd_token', res.data.token);
      nav('/');
    } catch (err) {
      setErr(err.response?.data?.message || err.message);
    }
  };

  const demo = async () => {
    try {
      const res = await API.post('/auth/login', { usernameOrPhone: 'demo', password: 'demopass' });
      localStorage.setItem('cd_token', res.data.token);
      nav('/');
    } catch (err) {
      setErr('Demo login failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="flex items-center justify-center h-screen p-6">
      <div className="w-full max-w-md bg-gradient-to-br from-royalred/80 via-black/60 to-palace/80 rounded-2xl p-6 shadow-2xl border border-dorado/30">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-extrabold text-dorado">Club Dorado</h1>
          <p className="text-sm text-white/70">Royal virtual casino — demo-only ₹30,000</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input required value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Username or Phone"
            className="w-full p-3 rounded-xl bg-black/60 border border-dorado/20 placeholder-white/60" />
          <input required value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="Password"
            className="w-full p-3 rounded-xl bg-black/60 border border-dorado/20 placeholder-white/60" />
          <button type="submit" className="w-full p-3 rounded-xl bg-gradient-to-r from-dorado to-white/40 text-black font-bold">Login</button>
          <button type="button" onClick={demo} className="w-full p-3 rounded-xl border border-white/20">Demo account</button>
          {err && <div className="text-red-300 text-sm">{err}</div>}
        </form>
        <div className="mt-4 text-center text-sm text-white/60">
          <a href="/register" className="underline">Register</a>
        </div>
      </div>
    </div>
  );
}
