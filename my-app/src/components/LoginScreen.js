import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginScreen.css';

const LoginScreen = () => {
  const [formData, setFormData] = useState({
    role: '',
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.role || !formData.email || !formData.password) {
      alert('Please fill in all fields');
      return;
    }

    // Navigate based on role
    switch (formData.role) {
      case 'faculty':
        navigate('/faculty-dashboard');
        break;
      case 'student':
        navigate('/student-dashboard');
        break;
      case 'admin':
        navigate('/admin-dashboard');
        break;
      default:
        alert('Please select a role');
    }
  };

  const handleRegisterClick = () => {
    navigate('/register');
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <div className="logo">
          <span className="graduation-cap">🎓</span>
          <h1>AttendanceTracker</h1>
        </div>
        <p className="subtitle">Automated Student Attendance Monitoring</p>
      </div>

      <div className="login-form-container">
        <div className="login-form-header">
          <span className="login-icon">🔐</span>
          <h2>Login to Your Account</h2>
          <p>Enter your college credentials to access the system</p>
        </div>

        <form onSubmit={handleSignIn} className="login-form">
          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="form-select"
            >
              <option value="">Select your role</option>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="email">College Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your.email@university.edu"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              className="form-input"
            />
          </div>

          <button type="submit" className="sign-in-btn">
            Sign In
          </button>
        </form>

        <div className="register-link">
          <span>Don't have an account? </span>
          <button onClick={handleRegisterClick} className="register-btn">
            Register here
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
