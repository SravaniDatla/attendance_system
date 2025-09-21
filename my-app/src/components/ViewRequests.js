import React, { useState } from 'react';
import './AdminDashboard.css';

const initialRequests = [
  { id: 1, name: 'Alice Johnson', email: 'alice@student.com', status: 'Pending' },
  { id: 2, name: 'Bob Lee', email: 'bob@student.com', status: 'Pending' },
];

const ViewRequests = () => {
  const [requests, setRequests] = useState(initialRequests);

  const handleApprove = (id) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
  };

  const handleDeny = (id) => {
    setRequests(requests.filter(r => r.id !== id));
  };

  return (
    <div className="view-requests-page" style={{padding: '32px'}}>
      <h2>New Registration Requests</h2>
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
          {requests.length === 0 ? (
            <tr><td colSpan={4} style={{textAlign: 'center'}}>No pending requests</td></tr>
          ) : (
            requests.map(request => (
              <tr key={request.id}>
                <td>{request.name}</td>
                <td>{request.email}</td>
                <td>{request.status}</td>
                <td className="action-buttons">
                  {request.status === 'Pending' ? (
                    <>
                      <button onClick={() => handleApprove(request.id)}>Approve</button>
                      <button className="deny-button" onClick={() => handleDeny(request.id)}>Deny</button>
                    </>
                  ) : (
                    <span style={{color: 'green'}}>Approved</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ViewRequests;
