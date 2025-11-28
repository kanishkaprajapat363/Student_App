import React, {useEffect, useState} from 'react';
import api from '../api';
export default function AdminDashboard(){
  const [notes,setNotes] = useState([]);
  useEffect(()=>{ api.get('/notes').then(r=>setNotes(r.data)); }, []);
  const del = async (id) => {
    try{ await api.delete('/notes/' + id); alert('Deleted'); setNotes(notes.filter(n=>n.id!==id)); }
    catch(e){ alert('Delete failed') }
  }
  return (
    <div className="mt-4 bg-white p-4 rounded shadow">
      <h3 className="font-bold mb-2">Admin Dashboard</h3>
      <div className="grid gap-2">
        {notes.map(n=>(
          <div key={n.id} className="flex justify-between items-center border p-2">
            <div>
              <div className="font-bold">{n.title}</div>
              <div className="text-sm">{n.subject} - {n.semester}</div>
            </div>
            <div>
              <button onClick={()=>del(n.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
