import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Signup from './pages/Signup';
import Login from './pages/Login';
import AddNote from './pages/AddNote';
import NotesList from './pages/NotesList';
import AdminDashboard from './pages/AdminDashboard';
import api from './api';

export default function App(){
  const [user, setUser] = useState(null);
  useEffect(() => {
    const raw = localStorage.getItem('user');
    if (raw) setUser(JSON.parse(raw));
  }, []);
  return (
    <div>
      <Navbar user={user} setUser={setUser} />
      <div className="container mx-auto p-4">
        {!user && (
          <div className="grid md:grid-cols-2 gap-4">
            <Signup onSignup={(u)=>{setUser(u); localStorage.setItem('user', JSON.stringify(u))}} />
            <Login onLogin={(u)=>{setUser(u); localStorage.setItem('user', JSON.stringify(u))}} />
          </div>
        )}
        {user && (
          <>
            <div className="mb-4">
              <AddNote user={user} />
            </div>
            <NotesList />
            {user.role === 'admin' && <AdminDashboard />}
          </>
        )}
      </div>
    </div>
  )
}
