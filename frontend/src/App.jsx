import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Home from './pages/Home';
import ColorPrediction from './pages/Games/ColorPrediction';
import Aviator from './pages/Games/Aviator';
import Slots from './pages/Games/Slots';
import Wallet from './pages/Wallet';
import Account from './pages/Account';
import Admin from './pages/Admin/Admin';
import BottomNav from './components/BottomNav';

function App() {
  const token = localStorage.getItem('cd_token');
  return (
    <BrowserRouter>
      <div className="min-h-screen text-white">
        <Routes>
          <Route path="/login" element={!token ? <Login/> : <Navigate to="/" />} />
          <Route path="/register" element={!token ? <Register/> : <Navigate to="/" />} />
          <Route path="/" element={token ? <Home/> : <Navigate to="/login" />} />
          <Route path="/games/color" element={token ? <ColorPrediction/> : <Navigate to="/login" />} />
          <Route path="/games/aviator" element={token ? <Aviator/> : <Navigate to="/login" />} />
          <Route path="/games/slots" element={token ? <Slots/> : <Navigate to="/login" />} />
          <Route path="/wallet" element={token ? <Wallet/> : <Navigate to="/login" />} />
          <Route path="/account" element={token ? <Account/> : <Navigate to="/login" />} />
          <Route path="/admin" element={token ? <Admin/> : <Navigate to="/login" />} />
        </Routes>
        {token && <BottomNav />}
      </div>
    </BrowserRouter>
  );
}

export default App;
