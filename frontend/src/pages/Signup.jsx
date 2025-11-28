import React, {useState} from 'react';
import api from '../api';
export default function Signup({onSignup}){
  const [form,setForm] = useState({name:'',email:'',password:'', role:'student'});
  const submit = async (e) => {
    e.preventDefault();
    try{
      await api.post('/auth/signup', form);
      // auto login
      const res = await api.post('/auth/login', {email: form.email, password: form.password});
      localStorage.setItem('token', res.data.token);
      onSignup(res.data.user);
    }catch(err){ alert('Signup error') }
  }
  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-bold mb-2">Signup</h3>
      <input className="w-full mb-2 p-2 border" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
      <input className="w-full mb-2 p-2 border" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
      <input type="password" className="w-full mb-2 p-2 border" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Signup</button>
    </form>
  )
}
