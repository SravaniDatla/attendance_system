
import React, { useState, useEffect } from 'react';
import './StudentDashboard.css';
import { useNavigate } from 'react-router-dom';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [showPresentMessage, setShowPresentMessage] = useState(false);

  // Handler for notifications
  const handleNotifications = () => {
    alert('You have 2 new notifications.');
  };

  // Handler for logout
  const handleLogout = () => {
    navigate('/'); // Go to login page
  };

  // Handler for QR scan
  const handleScanQR = () => {
    setIsScanning(prev => !prev);
  };

  useEffect(() => {
    let html5QrcodeScanner;

    if (isScanning) {
      html5QrcodeScanner = new Html5QrcodeScanner(
        "qr-code-reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false
      );

      const onScanSuccess = (decodedText, decodedResult) => {
        // handle the scanned code as you like, for example:
        console.log(`Code matched = ${decodedText}`, decodedResult);
        setScanResult(decodedText);
        setIsScanning(false); // Stop scanning after a successful scan
        html5QrcodeScanner.clear(); // Clear the scanner
        setShowPresentMessage(true); // Show "Your Present!" message
        setTimeout(() => {
          setShowPresentMessage(false); // Hide message after 3 seconds
        }, 3000);
      };

      const onScanError = (errorMessage) => {
        // handle scan error as you like, for example:
        console.warn(`QR Code scanning error = ${errorMessage}`);
      };

      html5QrcodeScanner.render(onScanSuccess, onScanError);
    } else {
      // If scanning is stopped, clear the scanner if it exists
      if (html5QrcodeScanner && html5QrcodeScanner.clear) {
        html5QrcodeScanner.clear().catch(error => {
          console.error("Failed to clear html5QrcodeScanner. ", error);
        });
      }
    }

    return () => {
      if (html5QrcodeScanner && html5QrcodeScanner.clear) {
        html5QrcodeScanner.clear().catch(error => {
          console.error("Failed to clear html5QrcodeScanner on unmount. ", error);
        });
      }
    };
  }, [isScanning]);

  return (
    <div className="student-dashboard">
      <header className="dashboard-header">
        <div>
          <h2>Student Dashboard</h2>
          <span className="student-info">Bhagya Sri · CS2021001</span>
        </div>
        <div className="dashboard-actions">
          <button className="notification-btn" onClick={handleNotifications}>
            <span className="notification-icon">🔔</span>
            <span className="notification-count">2</span>
          </button>
          <button className="scan-btn" onClick={handleScanQR}>{isScanning ? 'Stop Scan' : 'Scan QR'}</button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {isScanning && (
        <div className="qr-scanner-container">
          <div id="qr-code-reader" style={{ width: '100%' }}></div>
          <p>Scanning for QR code...</p>
        </div>
      )}

      {scanResult && (
        <div className="scan-result">
          <p>Scanned QR Code: {scanResult}</p>
        </div>
      )}

      {showPresentMessage && (
        <div className="present-message" style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: '#4CAF50',
          color: 'white',
          padding: '20px 40px',
          borderRadius: '10px',
          fontSize: '2em',
          fontWeight: 'bold',
          zIndex: 1000,
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
        }}>
          Your Present!
        </div>
      )}

      <section className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-icon">📚</span>
          <span className="stat-label">Overall Attendance</span>
          <span className="stat-value">80.2%</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📅</span>
          <span className="stat-label">Classes Today</span>
          <span className="stat-value">7/8</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⚠️</span>
          <span className="stat-label">Low Attendance</span>
          <span className="stat-value">2</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📆</span>
          <span className="stat-label">Upcoming Exams</span>
          <span className="stat-value">3</span>
        </div>
      </section>

      <section className="attendance-section">
        <h3>Today's Attendance - 19/9/2025</h3>
        <span className="attendance-subtitle">Period-wise attendance status</span>
        <div className="periods-grid">
          <div className="period-card present">
            <div>Period 1</div>
            <div>Data Structures</div>
            <div>9:00-10:00 AM</div>
            <span className="status">Present</span>
          </div>
          <div className="period-card present">
            <div>Period 2</div>
            <div>Database Systems</div>
            <div>10:00-11:00 AM</div>
            <span className="status">Present</span>
          </div>
          <div className="period-card absent">
            <div>Period 3</div>
            <div>Computer Networks</div>
            <div>11:30-12:30 PM</div>
            <span className="status">Absent</span>
          </div>
          <div className="period-card present">
            <div>Period 4</div>
            <div>Software Engineering</div>
            <div>12:30-1:30 PM</div>
            <span className="status">Present</span>
          </div>
          <div className="period-card present">
            <div>Period 5</div>
            <div>Web Technologies</div>
            <div>2:30-3:30 PM</div>
            <span className="status">Present</span>
          </div>
          <div className="period-card present">
            <div>Period 6</div>
            <div>Machine Learning</div>
            <div>3:30-4:30 PM</div>
            <span className="status">Present</span>
          </div>
          <div className="period-card present">
            <div>Period 7</div>
            <div>Project Work</div>
            <div>4:30-5:30 PM</div>
            <span className="status">Present</span>
          </div>
          <div className="period-card present">
            <div>Period 8</div>
            <div>Lab Session</div>
            <div>5:30-6:30 PM</div>
            <span className="status">Present</span>
          </div>
        </div>
      </section>

      <section className="bottom-section">
        <div className="subject-attendance">
          <h4>Subject-wise Attendance</h4>
          <span className="attendance-subtitle">Your attendance percentage by subject</span>
          <div className="subject-list">
            <div className="subject-item">
              <span>Data Structures</span>
              <span className="subject-bar">
                <span className="subject-bar-fill yellow" style={{width: '68%'}}></span>
              </span>
              <span className="subject-count">34/50</span>
              <span className="subject-percent yellow">68%</span>
            </div>
            <div className="subject-item">
              <span>Database Systems</span>
              <span className="subject-bar">
                <span className="subject-bar-fill blue" style={{width: '82%'}}></span>
              </span>
              <span className="subject-count">41/50</span>
              <span className="subject-percent blue">82%</span>
            </div>
            <div className="subject-item">
              <span>Computer Networks</span>
              <span className="subject-bar">
                <span className="subject-bar-fill blue" style={{width: '76%'}}></span>
              </span>
              <span className="subject-count">38/50</span>
              <span className="subject-percent blue">76%</span>
            </div>
            <div className="subject-item">
              <span>Software Engineering</span>
              <span className="subject-bar">
                <span className="subject-bar-fill green" style={{width: '88%'}}></span>
              </span>
              <span className="subject-count">44/50</span>
              <span className="subject-percent green">88%</span>
            </div>
            <div className="subject-item">
              <span>Web Technologies</span>
              <span className="subject-bar">
                <span className="subject-bar-fill yellow" style={{width: '74%'}}></span>
              </span>
              <span className="subject-count">37/50</span>
              <span className="subject-percent yellow">74%</span>
            </div>
            <div className="subject-item">
              <span>Machine Learning</span>
              <span className="subject-bar">
                <span className="subject-bar-fill green" style={{width: '92%'}}></span>
              </span>
              <span className="subject-count">46/50</span>
              <span className="subject-percent green">92%</span>
            </div>
          </div>
        </div>
        <div className="upcoming-exams">
          <h4>Upcoming Exams</h4>
          <span className="attendance-subtitle">Your exam schedule and hall allocation</span>
          <div className="exam-list">
            <div className="exam-item">
              <span className="exam-title">Database Systems</span>
              <span className="exam-type">Mid Term</span>
              <span className="exam-date">15/2/2024 at 10:00 AM</span>
              <span className="exam-hall">Hall A-101</span>
            </div>
            <div className="exam-item">
              <span className="exam-title">Data Structures</span>
              <span className="exam-type">Mid Term</span>
              <span className="exam-date">18/2/2024 at 2:00 PM</span>
              <span className="exam-hall">Hall B-203</span>
            </div>
            <div className="exam-item">
              <span className="exam-title">Computer Networks</span>
              <span className="exam-type">Mid Term</span>
              <span className="exam-date">20/2/2024 at 9:00 AM</span>
              <span className="exam-hall">Hall A-102</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
