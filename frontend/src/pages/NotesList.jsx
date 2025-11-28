import React, {useEffect, useState} from 'react';
import api from '../api';
export default function NotesList(){
  const [notes,setNotes] = useState([]);
  const [q,setQ] = useState('');
  useEffect(()=>{ load(); }, []);
  const load = async () => {
    const res = await api.get('/notes');
    setNotes(res.data);
  }
  const search = async () => {
    const res = await api.get('/notes', { params: { q }});
    setNotes(res.data);
  }
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex mb-4">
        <input className="border p-2 flex-1" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="ml-2 bg-gray-700 text-white px-3" onClick={search}>Search</button>
        <button className="ml-2 bg-blue-600 text-white px-3" onClick={load}>Clear</button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {notes.map(n=>(
          <div key={n.id} className="border rounded p-2 bg-gray-50">
            <h4 className="font-bold">{n.title}</h4>
            <p className="text-sm">{n.subject} - {n.semester}</p>
            {n.file && <a className="text-blue-600" href={`http://localhost:5000/${n.file}`} target="_blank" rel="noreferrer">View / Download</a>}
            <p className="text-xs text-gray-500 mt-2">Uploaded by: {n.uploader || 'Unknown'}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
