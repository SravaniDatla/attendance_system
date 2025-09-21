import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RegisterScreen.css';

const RegisterScreen = () => {
  const [formData, setFormData] = useState({
    role: '',
    fullName: '',
    email: '',
    mobile: '',
    collegeName: ''
  });
  const [photos, setPhotos] = useState([]);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + photos.length > 5) {
      alert('You can only upload up to 5 photos');
      return;
    }
    setPhotos(prev => [...prev, ...files]);
  };

  const removePhoto = (index) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.role || !formData.fullName || !formData.email || !formData.mobile || !formData.collegeName) {
      alert('Please fill in all fields');
      return;
    }

    if (photos.length !== 5) {
      alert('Please upload exactly 5 photos for facial recognition');
      return;
    }

    // Simulate form submission
    alert('Registration submitted for approval! You will be notified once approved.');
    navigate('/');
  };

  const handleBackClick = () => {
    navigate('/');
  };

  return (
    <div className="register-container">
      <div className="register-header">
        <div className="logo">
          <span className="graduation-cap">🎓</span>
          <h1>AttendanceTracker</h1>
        </div>
        <p className="subtitle">Register for Automated Attendance System</p>
      </div>

      <div className="register-form-container">
        <div className="register-form-header">
          <button onClick={handleBackClick} className="back-btn">
            ← 
          </button>
          <div className="header-content">
            <span className="user-icon">👤</span>
            <h2>Create New Account</h2>
            <p>Fill in your details for admin approval</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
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

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="form-input"
              />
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
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number</label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
                placeholder="Enter mobile number"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor="collegeName">College Name</label>
              <input
                type="text"
                id="collegeName"
                name="collegeName"
                value={formData.collegeName}
                onChange={handleInputChange}
                placeholder="Enter college name"
                className="form-input"
              />
            </div>
          </div>

          <div className="photo-upload-section">
            <h3>Upload 5 Photos for Facial Recognition</h3>
            <div className="photo-upload-area">
              <div className="upload-icon">📷</div>
              <p>Upload exactly 5 photos from different angles for accurate facial recognition</p>
              
              <input
                type="file"
                id="photos"
                multiple
                accept="image/*"
                onChange={handlePhotoUpload}
                className="photo-input"
              />
              <label htmlFor="photos" className="photo-upload-btn">
                📤 Select Photos ({photos.length}/5)
              </label>
            </div>

            {photos.length > 0 && (
              <div className="photo-preview">
                {photos.map((photo, index) => (
                  <div key={index} className="photo-item">
                    <img
                      src={URL.createObjectURL(photo)}
                      alt={`Preview ${index + 1}`}
                      className="photo-thumbnail"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="remove-photo-btn"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="submit" className="submit-btn">
            Submit for Approval
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterScreen;
