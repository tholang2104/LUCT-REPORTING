import React, { useEffect, useState } from 'react';
import LecturerForm from '../components/reporting/LecturerForm';
import ReportList from '../components/reporting/ReportList';
import axios from 'axios';

export default function LecturerDashboard(){
  const [classes, setClasses] = useState([]);
  useEffect(()=>{
    async function fetch() {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${process.env.REACT_APP_API_BASE || 'http://localhost:5000/api'}/courses`, { headers: { Authorization: `Bearer ${token}` } });
        setClasses(res.data.map(c => ({ id: c.id, class_name: c.name + ' - default', course_code: c.code })));
      } catch (err) {
        console.error(err);
      }
    }
    fetch();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Lecturer Dashboard</h2>
      <div className="row">
        <div className="col-md-6">
          <LecturerForm classes={classes} />
        </div>
        <div className="col-md-6">
          <ReportList />
        </div>
      </div>
    </div>
  );
}
