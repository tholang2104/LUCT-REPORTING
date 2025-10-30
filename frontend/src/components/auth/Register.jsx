import React, { useState } from 'react';
import axios from 'axios';

export default function Register(){
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'lecturer' });
  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_BASE || 'http://localhost:5000/api'}/auth/register`, form);
      alert('Registered');
      window.location = '/login';
    } catch (err) { alert('Error registering'); }
  }
  return (
    <div className="container mt-5">
      <h3>Register</h3>
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Full name" value={form.full_name} onChange={e=>setForm({...form, full_name: e.target.value})} />
        <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
        <input type="password" className="form-control mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} />
        <select className="form-select mb-2" value={form.role} onChange={e=>setForm({...form, role: e.target.value})}>
          <option value="student">Student</option>
          <option value="lecturer">Lecturer</option>
          <option value="prl">PRL</option>
          <option value="pl">PL</option>
        </select>
        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}
