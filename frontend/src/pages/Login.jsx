import React, {useState} from 'react';
import api from '../api';
export default function Login({onLogin}){
  const [form,setForm] = useState({email:'',password:''});
  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      if (onLogin) onLogin(res.data.user);
    }catch(err){ alert('Login failed') }
  }
  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-bold mb-2">Login</h3>
      <input className="w-full mb-2 p-2 border" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
      <input type="password" className="w-full mb-2 p-2 border" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
      <button className="bg-green-600 text-white px-4 py-2 rounded">Login</button>
    </form>
  )
}
