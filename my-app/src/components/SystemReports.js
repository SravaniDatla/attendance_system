import React, { useState } from 'react';
import './AdminDashboard.css';

const students = [
  { id: 1, name: 'John Doe', email: 'john@student.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@student.com' },
];
const faculty = [
  { id: 1, name: 'Prof. Michael Smith', email: 'michael@faculty.com' },
  { id: 2, name: 'Prof. Emily Brown', email: 'emily@faculty.com' },
];

const attendanceRecords = [
  { type: 'student', id: 1, date: '2025-09-19', period: '1', status: 'Present' },
  { type: 'student', id: 2, date: '2025-09-19', period: '1', status: 'Absent' },
  { type: 'faculty', id: 1, date: '2025-09-19', period: '1', status: 'Present' },
  { type: 'faculty', id: 2, date: '2025-09-19', period: '1', status: 'Present' },
];

const SystemReports = () => {
  const [personType, setPersonType] = useState('student');
  const [personId, setPersonId] = useState('');
  const [date, setDate] = useState('');
  const [period, setPeriod] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const record = attendanceRecords.find(r => r.type === personType && r.id === Number(personId) && r.date === date && r.period === period);
    setResult(record ? record.status : 'No record found');
  };

  return (
    <div className="system-reports-page" style={{padding: '32px'}}>
      <h2>System Reports</h2>
      <form onSubmit={handleSubmit} className="report-form" style={{marginBottom: '24px', display: 'flex', gap: '12px', alignItems: 'center'}}>
        <select value={personType} onChange={e => { setPersonType(e.target.value); setPersonId(''); }}>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
        </select>
        <select value={personId} onChange={e => setPersonId(e.target.value)} required>
          <option value="">Select {personType}</option>
          {(personType === 'student' ? students : faculty).map(p => (
            <option key={p.id} value={p.id}>{p.name} ({p.email})</option>
          ))}
        </select>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
        <input type="text" placeholder="Period" value={period} onChange={e => setPeriod(e.target.value)} required />
        <button type="submit" className="action-buttons">Get Report</button>
      </form>
      {result && (
        <div style={{marginTop: '16px', fontWeight: '500'}}>
          Status: <span style={{color: result === 'Present' ? 'green' : 'red'}}>{result}</span>
        </div>
      )}
    </div>
  );
};

export default SystemReports;
