import React, { useState } from 'react';
import './AdminDashboard.css';

const initialStudents = [
  { id: 1, name: 'John Doe', email: 'john@student.com', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@student.com', status: 'Inactive' },
];

const initialFaculty = [
  { id: 1, name: 'Prof. Michael Smith', email: 'michael@faculty.com', status: 'Active' },
  { id: 2, name: 'Prof. Emily Brown', email: 'emily@faculty.com', status: 'Active' },
];

const ManageUsers = () => {
  const [students, setStudents] = useState(initialStudents);
  const [faculty, setFaculty] = useState(initialFaculty);
  const [newStudent, setNewStudent] = useState({ name: '', email: '', status: '' });
  const [newFaculty, setNewFaculty] = useState({ name: '', email: '', status: '' });
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [editingFacultyId, setEditingFacultyId] = useState(null);
  const [editStudentData, setEditStudentData] = useState({ name: '', email: '', status: '' });
  const [editFacultyData, setEditFacultyData] = useState({ name: '', email: '', status: '' });

  const handleEditStudent = (student) => {
    setEditingStudentId(student.id);
    setEditStudentData({ name: student.name, email: student.email, status: student.status });
  };
  const handleEditFaculty = (fac) => {
    setEditingFacultyId(fac.id);
    setEditFacultyData({ name: fac.name, email: fac.email, status: fac.status });
  };

  const handleSaveStudent = (id) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...editStudentData } : s));
    setEditingStudentId(null);
  };
  const handleSaveFaculty = (id) => {
    setFaculty(faculty.map(f => f.id === id ? { ...f, ...editFacultyData } : f));
    setEditingFacultyId(null);
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };
  const handleDeleteFaculty = (id) => {
    setFaculty(faculty.filter(fac => fac.id !== id));
  };

  return (
    <div className="manage-users-page" style={{padding: '32px'}}>
      <h2>Manage Users</h2>
      <div style={{marginBottom: '32px'}}>
        <h3>Students</h3>
        <form
          style={{marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'center'}}
          onSubmit={e => {
            e.preventDefault();
            if (newStudent.name && newStudent.email && newStudent.status) {
              setStudents([
                ...students,
                { id: Date.now(), ...newStudent }
              ]);
              setNewStudent({ name: '', email: '', status: '' });
            }
          }}
        >
          <input
            type="text"
            placeholder="Name"
            value={newStudent.name}
            onChange={e => setNewStudent({ ...newStudent, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newStudent.email}
            onChange={e => setNewStudent({ ...newStudent, email: e.target.value })}
            required
          />
          <select
            value={newStudent.status}
            onChange={e => setNewStudent({ ...newStudent, status: e.target.value })}
            required
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button type="submit">Add Student</button>
        </form>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                {editingStudentId === student.id ? (
                  <>
                    <td><input value={editStudentData.name} onChange={e => setEditStudentData({ ...editStudentData, name: e.target.value })} /></td>
                    <td><input value={editStudentData.email} onChange={e => setEditStudentData({ ...editStudentData, email: e.target.value })} /></td>
                    <td><input value={editStudentData.status} onChange={e => setEditStudentData({ ...editStudentData, status: e.target.value })} /></td>
                    <td className="action-buttons">
                      <button onClick={() => handleSaveStudent(student.id)}>Save</button>
                      <button className="deny-button" onClick={() => setEditingStudentId(null)}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.status}</td>
                    <td className="action-buttons">
                      <button onClick={() => alert(`Viewing details for ${student.name}`)}>View</button>
                      <button onClick={() => handleEditStudent(student)}>Edit</button>
                      <button className="deny-button" onClick={() => handleDeleteStudent(student.id)}>Disable</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <h3>Faculty</h3>
        <form
          style={{marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'center'}}
          onSubmit={e => {
            e.preventDefault();
            if (newFaculty.name && newFaculty.email && newFaculty.status) {
              setFaculty([
                ...faculty,
                { id: Date.now(), ...newFaculty }
              ]);
              setNewFaculty({ name: '', email: '', status: '' });
            }
          }}
        >
          <input
            type="text"
            placeholder="Name"
            value={newFaculty.name}
            onChange={e => setNewFaculty({ ...newFaculty, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newFaculty.email}
            onChange={e => setNewFaculty({ ...newFaculty, email: e.target.value })}
            required
          />
          <select
            value={newFaculty.status}
            onChange={e => setNewFaculty({ ...newFaculty, status: e.target.value })}
            required
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button type="submit">Add Faculty</button>
        </form>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map(fac => (
              <tr key={fac.id}>
                {editingFacultyId === fac.id ? (
                  <>
                    <td><input value={editFacultyData.name} onChange={e => setEditFacultyData({ ...editFacultyData, name: e.target.value })} /></td>
                    <td><input value={editFacultyData.email} onChange={e => setEditFacultyData({ ...editFacultyData, email: e.target.value })} /></td>
                    <td><input value={editFacultyData.status} onChange={e => setEditFacultyData({ ...editFacultyData, status: e.target.value })} /></td>
                    <td className="action-buttons">
                      <button onClick={() => handleSaveFaculty(fac.id)}>Save</button>
                      <button className="deny-button" onClick={() => setEditingFacultyId(null)}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{fac.name}</td>
                    <td>{fac.email}</td>
                    <td>{fac.status}</td>
                    <td className="action-buttons">
                      <button onClick={() => alert(`Viewing details for ${fac.name}`)}>View</button>
                      <button onClick={() => handleEditFaculty(fac)}>Edit</button>
                      <button className="deny-button" onClick={() => handleDeleteFaculty(fac.id)}>Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
