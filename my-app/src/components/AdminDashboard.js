import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ManageUsers from './ManageUsers';
import ViewRequests from './ViewRequests';
import SystemReports from './SystemReports';
import './AdminDashboard.css';

const renderExamSchedules = () => (
    <div className="exam-schedules-content" style={{background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', padding: '32px', maxWidth: '700px', margin: '32px auto'}}>
      <h2 style={{marginBottom: '8px'}}>Add Exam Schedules</h2>
      <p style={{color: '#888', marginBottom: '24px'}}>Add and manage exam schedules for your classes below.</p>
      <form style={{display: 'flex', flexDirection: 'column', gap: '18px'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr', gap: '16px', alignItems: 'center'}}>
          <div>
            <label style={{fontWeight: '500'}}>Exam Type</label><br/>
            <select><option>Mid 1</option><option>Mid 2</option><option>Sem 1</option><option>Sem 2</option></select>
          </div>
          <div>
            <label style={{fontWeight: '500'}}>Subject</label><br/>
            <select><option>Data Structures</option><option>Database Systems</option><option>Computer Networks</option></select>
          </div>
          <div>
            <label style={{fontWeight: '500'}}>Date</label><br/>
            <input type="date" />
          </div>
          <div>
            <label style={{fontWeight: '500'}}>Time</label><br/>
            <input type="time" />
          </div>
          <div>
            <label style={{fontWeight: '500'}}>Exam Place</label><br/>
            <input type="text" placeholder="Block/Class" />
          </div>
        </div>
        <button type="submit" style={{background: '#18181b', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px 32px', fontWeight: '600', fontSize: '1rem', cursor: 'pointer', alignSelf: 'flex-end'}}>Add Schedule</button>
      </form>
    </div>
);

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Effect to update activeTab based on URL search params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab) {
      setActiveTab(tab);
    } else {
      setActiveTab('dashboard');
    }
  }, [location.search]);

  const handleTabChange = (tabName) => {
    navigate(`?tab=${tabName}`);
  };

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="user-info">
          <div className="user-avatar">👨‍💼</div>
          <div className="user-details">
            <h2>Admin Dashboard</h2>
            <p>System Administrator</p>
          </div>
        </div>
        
        <div className="header-actions">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-main">
        {activeTab === 'dashboard' && (
          <>
            <div className="welcome-section">
              <h1>Welcome to Admin Dashboard</h1>
              <p>Manage users, approve registrations, and system settings</p>
            </div>
            <div className="dashboard-cards">
              <div className="dashboard-card">
                <div className="card-icon">👥</div>
                <div className="card-content">
                  <h3>User Management</h3>
                  <p>Manage faculty and student accounts</p>
                  <button className="action-btn" onClick={() => handleTabChange('users')}>Manage Users</button>
                </div>
              </div>

              <div className="dashboard-card">
                <div className="card-icon">✅</div>
                <div className="card-content">
                  <h3>Approve Registrations</h3>
                  <p>Review and approve new registrations</p>
                  <button className="action-btn" onClick={() => handleTabChange('requests')}>View Requests</button>
                </div>
              </div>

              <div className="dashboard-card">
                <div className="card-icon">📊</div>
                <div className="card-content">
                  <h3>System Reports</h3>
                  <p>View system-wide attendance reports</p>
                  <button className="action-btn" onClick={() => handleTabChange('reports')}>View Reports</button>
                </div>
              </div>

              <div className="dashboard-card"> {/* New card for Exam Schedules */}
                <div className="card-icon">📝</div>
                <div className="card-content">
                  <h3>Exam Schedules</h3>
                  <p>Add and manage exam schedules</p>
                  <button className="action-btn" onClick={() => handleTabChange('exam')}>Add Schedules</button>
                </div>
              </div>
            </div>

            <div className="placeholder-content">
              <p>Admin dashboard functionality will be implemented here</p>
            </div>
          </>
        )}
        {activeTab === 'users' && (
          <>
            <button className="back-to-dashboard-btn" onClick={() => handleTabChange('dashboard')}>Back to Dashboard</button>
            <ManageUsers />
          </>
        )}
        {activeTab === 'requests' && (
          <>
            <button className="back-to-dashboard-btn" onClick={() => handleTabChange('dashboard')}>Back to Dashboard</button>
            <ViewRequests />
          </>
        )}
        {activeTab === 'reports' && (
          <>
            <button className="back-to-dashboard-btn" onClick={() => handleTabChange('dashboard')}>Back to Dashboard</button>
            <SystemReports />
          </>
        )}
        {activeTab === 'exam' && renderExamSchedules()} {/* Render Exam Schedules */}
      </div>
    </div>
  );
};


export default AdminDashboard;
