import React, {useState} from 'react';
import api from '../api';
export default function AddNote({user}){
  const [title,setTitle] = useState('');
  const [subject,setSubject] = useState('');
  const [semester,setSemester] = useState('');
  const [file,setFile] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append('title', title);
    form.append('subject', subject);
    form.append('semester', semester);
    form.append('file', file);
    try{
      await api.post('/notes/add', form);
      alert('Uploaded');
    }catch(err){ alert('Upload error') }
  }
  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-4">
      <h3 className="font-bold mb-2">Add Note</h3>
      <input className="w-full mb-2 p-2 border" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="w-full mb-2 p-2 border" placeholder="Subject" value={subject} onChange={e=>setSubject(e.target.value)} />
      <input className="w-full mb-2 p-2 border" placeholder="Semester" value={semester} onChange={e=>setSemester(e.target.value)} />
      <input type="file" onChange={e=>setFile(e.target.files[0])} className="mb-2" />
      <button className="bg-indigo-600 text-white px-4 py-2 rounded">Upload Note</button>
    </form>
  )
}
