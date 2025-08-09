import React, { useState } from 'react';
import API from '../../api/api';

const ADMIN_KEY = localStorage.getItem('cd_admin_key') || '';

export default function Admin() {
  const [promos, setPromos] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ code:'', amount:1000, description:'', usageLimit:1 });

  const headers = { 'x-admin-key': ADMIN_KEY };

  const fetchPromos = async () => {
    const res = await API.get('/admin/promos', { headers });
    setPromos(res.data);
  };
  const fetchUsers = async () => {
    const res = await API.get('/admin/users', { headers });
    setUsers(res.data);
  };

  const createPromo = async () => {
    await API.post('/admin/promo', form, { headers });
    setForm({ code:'', amount:1000, description:'', usageLimit:1 });
    fetchPromos();
  };

  React.useEffect(()=>{ if (ADMIN_KEY) { fetchPromos(); fetchUsers(); } },[]);

  if (!ADMIN_KEY) return <div className="p-6">Admin key missing. Set localStorage 'cd_admin_key' to your ADMIN_KEY.</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-dorado">Admin Dashboard</h1>
      <div className="mt-4 grid grid-cols-2 gap-6">
        <div className="bg-black/40 p-4 rounded">
          <h2 className="text-lg">Create Promo</h2>
          <input className="w-full p-2 mt-2 rounded" placeholder="code" value={form.code} onChange={e=>setForm({...form,code:e.target.value})} />
          <input className="w-full p-2 mt-2 rounded" placeholder="amount" value={form.amount} onChange={e=>setForm({...form,amount:Number(e.target.value)})} />
          <textarea className="w-full p-2 mt-2 rounded" placeholder="description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
          <button className="mt-2 px-4 py-2 rounded bg-dorado text-black font-bold" onClick={createPromo}>Create</button>
        </div>

        <div className="bg-black/40 p-4 rounded">
          <h2 className="text-lg">Users</h2>
          <button className="px-3 py-2 rounded bg-white/10" onClick={fetchUsers}>Refresh</button>
          <div className="mt-2 max-h-72 overflow-auto">
            {users.map(u=>(
              <div key={u._id} className="flex items-center justify-between p-2 border-b border-white/5">
                <div>
                  <div className="font-bold">{u.username}</div>
                  <div className="text-sm text-white/60">₹ {u.balance}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>API.post(`/admin/users/${u._id}/mod`, { action:'adjust_balance', amount:1000 }, { headers }).then(fetchUsers)} className="px-2 py-1 rounded bg-green-700">+₹1k</button>
                  <button onClick={()=>API.post(`/admin/users/${u._id}/mod`, { action:'ban' }, { headers }).then(fetchUsers)} className="px-2 py-1 rounded bg-red-700">Ban</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg">Promos</h2>
        <button className="px-3 py-2 rounded bg-white/10" onClick={fetchPromos}>Refresh</button>
        <div className="mt-2">
          {promos.map(p=>(
            <div key={p._id} className="p-3 border-b border-white/5">
              <div className="flex justify-between">
                <div>
                  <div className="font-bold">{p.code} — ₹{p.amount}</div>
                  <div className="text-sm text-white/60">{p.description}</div>
                </div>
                <div>{p.active ? 'Active' : 'Inactive'}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
