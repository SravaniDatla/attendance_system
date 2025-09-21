
import React, { useState, useRef, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { useNavigate } from 'react-router-dom';
import * as faceapi from 'face-api.js'; // Import face-api.js
import './FacultyDashboard.css';

const FacultyDashboard = () => {
  // State for modals in reports
  const [showDailyModal, setShowDailyModal] = useState(false);
  const [showMonthlyGraph, setShowMonthlyGraph] = useState(false);
  const [dailyDate, setDailyDate] = useState('');
  const [reportSubject, setReportSubject] = useState('');
  const [reportClass, setReportClass] = useState('');
  const [reportSection, setReportSection] = useState(''); // Assuming section is a separate input
  const [reportPeriod, setReportPeriod] = useState('');
  const [dailyReportData, setDailyReportData] = useState([]); // To store the generated report data

  // Dropdown state for attendance capture
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [selectedMode, setSelectedMode] = useState('');

  // Example options (replace with your data)
  const classOptions = ['CS 3rd Year A', 'CS 3rd Year B', 'CS 2nd Year A'];
  const subjectOptions = ['Data Structures', 'Database Systems', 'Computer Networks'];
  const periodOptions = ['Period 1', 'Period 2', 'Period 3', 'Period 4'];
  const modeOptions = ['Offline', 'Online'];
  // QR code state
  const [qrCodeValue, setQrCodeValue] = useState('');
  const [qrExpiry, setQrExpiry] = useState(null);
  const [qrTimer, setQrTimer] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedImages, setCapturedImages] = useState([]);
  const [isAttendanceSession, setIsAttendanceSession] = useState(false);
  const [captureIntervalId, setCaptureIntervalId] = useState(null); // New state for interval ID
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const navigate = useNavigate();
  const [labeledFaceDescriptors, setLabeledFaceDescriptors] = useState(null);
  const [recognizedFaces, setRecognizedFaces] = useState([]); // Stores recognized students during session
  const [attendanceRecords, setAttendanceRecords] = useState([]); // Final records for review

  // Load face-api models and labeled descriptors
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = process.env.PUBLIC_URL + '/models';
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
      await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
      await faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL); // For face detection
      console.log('Face-API models loaded!');
      loadLabeledImages();
    };

    const loadLabeledImages = async () => {
      const labels = ['Sravani', 'Bhagya', 'Bindhu', 'Thanu', 'Naziya', 'Nandhini'];
      const descriptors = [];
      for (let i = 0; i < labels.length; i++) {
        // In a real application, you would load actual images for each person
        // and compute their descriptors. For this task, we'll use dummy descriptors.
        // This part needs actual image processing to create real descriptors.
        // For demonstration, we'll create a placeholder.
        // This is a simplification; real face recognition requires actual face images
        // to train the descriptors.
        const descriptor = new Float32Array(128).fill(Math.random()); // Dummy descriptor
        descriptors.push(new faceapi.LabeledFaceDescriptors(labels[i], [descriptor]));
      }
      setLabeledFaceDescriptors(descriptors);
      console.log('Labeled face descriptors loaded (dummy data)!');
    };

    loadModels();
  }, []);

  const scheduleData = [
    {
      period: 1,
      subject: 'CS 3rd Year A - Data Structures',
      time: '9:00-10:00 AM',
      status: 'completed'
    },
    {
      period: 2,
      subject: 'CS 3rd Year B - Database Systems',
      time: '10:00-11:00 AM',
      status: 'completed'
    },
    {
      period: 3,
      subject: 'CS 2nd Year A - Computer Networks',
      time: '11:30-12:30 PM',
      status: 'upcoming'
    },
    {
      period: 4,
      subject: 'CS 3rd Year A - Data Structures Lab',
      time: '2:30-4:30 PM',
      status: 'upcoming'
    }
  ];

  const attendanceData = [
    {
      subject: 'CS 3rd Year A',
      topic: 'Data Structures',
      date: '2024-01-15',
      present: 52,
      total: 60,
      percentage: 87
    },
    {
      subject: 'CS 3rd Year B',
      topic: 'Database Systems',
      date: '2024-01-15',
      present: 50,
      total: 58,
      percentage: 86
    }
  ];

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play(); // Explicitly play the video
      }
      setIsCameraActive(true);
      // Start automatic image capture
      const intervalId = setInterval(captureAndRecognizeFace, 3000); // Capture every 3 seconds
      setCaptureIntervalId(intervalId);
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
    setIsAttendanceSession(false);
    if (captureIntervalId) {
      clearInterval(captureIntervalId); // Clear the interval
      setCaptureIntervalId(null);
    }
  };

  const captureAndRecognizeFace = async () => {
    if (videoRef.current && canvasRef.current && labeledFaceDescriptors) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const context = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const detections = await faceapi.detectAllFaces(canvas, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptors();

      if (detections.length > 0) {
        const faceMatcher = new faceapi.FaceMatcher(labeledFaceDescriptors, 0.6); // 0.6 is a good threshold
        detections.forEach(detection => {
          const bestMatch = faceMatcher.findBestMatch(detection.descriptor);
          if (bestMatch.distance < 0.6) { // If a good match is found
            const recognizedName = bestMatch.label;
            setRecognizedFaces(prev => {
              if (!prev.some(face => face.name === recognizedName)) {
                return [...prev, { name: recognizedName, timestamp: new Date().toLocaleTimeString() }];
              }
              return prev;
            });
          }
        });
      }
    }
  };

  const startAttendanceSession = () => {
    setIsAttendanceSession(true);
    setRecognizedFaces([]); // Clear previous recognized faces
    setAttendanceRecords([]); // Clear previous attendance records
    if (selectedMode === 'Offline') {
      setTimeout(() => {
        startCamera();
        const intervalId = setInterval(captureAndRecognizeFace, 3000); // Capture and recognize every 3 seconds
        setCaptureIntervalId(intervalId);
      }, 100);
    } else if (selectedMode === 'Online') {
      // Generate QR code valid for 2 minutes
      const qrValue = `attendance-${Date.now()}-${Math.random().toString(36).substr(2, 8)}`;
      setQrCodeValue(qrValue);
      const expiry = Date.now() + 2 * 60 * 1000;
      setQrExpiry(expiry);
      // Start timer to clear QR after 2 min
      if (qrTimer) clearTimeout(qrTimer);
      const timer = setTimeout(() => {
        setQrCodeValue('');
        setQrExpiry(null);
      }, 2 * 60 * 1000);
      setQrTimer(timer);
    }
  };

  const endAttendanceSession = () => {
    stopCamera();
    setIsAttendanceSession(false);
    if (selectedMode === 'Offline') {
      // Prepare attendance records for review
      const initialAttendance = [
        { name: 'Sravani', regno: 'CS2021005', status: true },
        { name: 'Bhagya', regno: 'CS2021006', status: true },
        { name: 'Bindhu', regno: 'CS2021007', status: true },
        { name: 'Thanu', regno: 'CS2021008', status: true },
        { name: 'Naziya', regno: 'CS2021009', status: false },
        { name: 'Nandhini', regno: 'CS2021010', status: false },
      ];

      // Merge recognized faces with initial attendance, prioritizing recognized ones
      const finalAttendance = initialAttendance.map(student => {
        const recognized = recognizedFaces.find(face => face.name === student.name);
        return { ...student, status: recognized ? true : student.status };
      });

      // Add any other recognized faces that are not in the initial list
      recognizedFaces.forEach(recognizedFace => {
        if (!finalAttendance.some(student => student.name === recognizedFace.name)) {
          finalAttendance.push({ name: recognizedFace.name, regno: 'UNKNOWN', status: true }); // Default to present
        }
      });

      setAttendanceRecords(finalAttendance);
      setActiveTab('review'); // Switch to review tab
    } else if (selectedMode === 'Online') {
      setQrCodeValue('');
      setQrExpiry(null);
      if (qrTimer) clearTimeout(qrTimer);
      alert('QR code session ended.');
    }
  };

  const handleLogout = () => {
    navigate('/');
  };

  useEffect(() => {
    return () => {
      // Cleanup camera on component unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleAttendanceChange = (index, field, value) => {
    const updatedRecords = [...attendanceRecords];
    updatedRecords[index][field] = value;
    setAttendanceRecords(updatedRecords);
  };

  const handleSubmitAttendance = () => {
    console.log('Submitting attendance:', attendanceRecords);
    alert('Attendance report submitted successfully!');
    // Here you would typically send data to a backend
    setAttendanceRecords([]); // Clear after submission
    setActiveTab('dashboard'); // Go back to dashboard
  };

  const generateDailyReport = () => {
    if (!dailyDate || !reportSubject || !reportClass || !reportPeriod) {
      alert('Please fill all report criteria (Date, Subject, Branch, Period). Section is optional.');
      return;
    }

    console.log('Generating report for:', { dailyDate, reportSubject, reportClass, reportSection, reportPeriod });

    // Dummy data for demonstration
    const dummyStudents = [
      { name: 'Sravani', regno: 'CS2021005' },
      { name: 'Bhagya', regno: 'CS2021006' },
      { name: 'Bindhu', regno: 'CS2021007' },
      { name: 'Thanu', regno: 'CS2021008' },
      { name: 'Naziya', regno: 'CS2021009' },
      { name: 'Nandhini', regno: 'CS2021010' },
      { name: 'Student A', regno: 'CS2021011' },
      { name: 'Student B', regno: 'CS2021012' },
    ];

    const generatedReport = dummyStudents.map(student => ({
      ...student,
      status: Math.random() > 0.3 ? 'Present' : 'Absent', // Randomly assign status
    }));

    setDailyReportData(generatedReport);
  };

  const renderDashboard = () => (

    <div className="dashboard-content">

      <div className="schedule-section">
        <h3>Today's Schedule</h3>
        <p className="schedule-date">Your classes for 19/9/2025</p>
        
        <div className="schedule-list">
          {scheduleData.map((item) => (
            <div key={item.period} className={`schedule-item ${item.status}`}>
              <div className="schedule-info">
                <div className="period-badge">
                  {item.status === 'completed' ? '✓' : '⏰'} Period {item.period}
                  <span className={`status-badge ${item.status}`}>
                    {item.status}
                  </span>
                </div>
                <div className="subject-info">
                  <h4>{item.subject}</h4>
                  <p>{item.time}</p>
                </div>
              </div>
              {/* Removed invalid JSX comment so nothing renders here for upcoming */}
            </div>
          ))}
        </div>
      </div>

      <div className="recent-attendance">
        <h3>Recent Attendance</h3>
        <p>Latest attendance records from your classes</p>
        
        <div className="attendance-list">
          {attendanceData.map((item, index) => (
            <div key={index} className="attendance-item">
              <div className="attendance-info">
                <h4>{item.subject}</h4>
                <p>{item.topic}</p>
                <span className="date">{item.date}</span>
              </div>
              <div className="attendance-stats">
                <div className="stats-number">{item.present}/{item.total}</div>
                <div className={`percentage ${item.percentage >= 85 ? 'good' : 'average'}`}>
                  {item.percentage}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMarkAttendance = () => (
    <div className="attendance-content">
      <div className="attendance-header">
        <h2>Mark Student Attendance</h2>
        <p>
          {selectedMode === 'Offline' ? 'Use facial recognition to mark attendance' : selectedMode === 'Online' ? 'Generate QR code for online attendance' : 'Select mode to proceed'}
        </p>
      </div>

      {/* Student Attendance Capture Section in card format */}
      <div className="attendance-capture-section" style={{marginBottom: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', padding: '24px'}}>
        <div style={{display: 'flex', alignItems: 'center', marginBottom: '8px'}}>
          <span style={{fontSize: '1.3rem', marginRight: '8px'}}>📷</span>
          <span style={{fontWeight: '600'}}>Student Attendance Capture</span>
        </div>
        <div style={{display: 'flex', gap: '18px', flexWrap: 'wrap', marginBottom: '24px'}}>
          <div>
            <div style={{fontWeight: '500', marginBottom: '4px'}}>Select Class</div>
            <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
              <option value="">Choose class</option>
              {classOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <div style={{fontWeight: '500', marginBottom: '4px'}}>Select Subject</div>
            <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}>
              <option value="">Choose subject</option>
              {subjectOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <div style={{fontWeight: '500', marginBottom: '4px'}}>Select Period</div>
            <select value={selectedPeriod} onChange={e => setSelectedPeriod(e.target.value)}>
              <option value="">Choose period</option>
              {periodOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
          <div>
            <div style={{fontWeight: '500', marginBottom: '4px'}}>Class Mode</div>
            <select value={selectedMode} onChange={e => setSelectedMode(e.target.value)}>
              <option value="">Choose mode</option>
              {modeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
        </div>

        {/* Card for starting camera/QR and capture */}
        {!isAttendanceSession && (
          <div style={{border: '2px dashed #e5e7eb', borderRadius: '12px', background: '#fafbfc', padding: '32px 0', textAlign: 'center', marginTop: '8px'}}>
            <div style={{fontSize: '2.5rem', color: '#a3a3a3', marginBottom: '12px'}}>�️</div>
            <div style={{fontWeight: '600', fontSize: '1.2rem', marginBottom: '6px'}}>Ready to Start Attendance Capture</div>
            <div style={{color: '#888', fontSize: '1rem', marginBottom: '18px'}}>
              {selectedMode === 'Offline' ? 'Make sure all students are positioned clearly in front of the camera' : selectedMode === 'Online' ? 'QR code will be valid for 2 minutes' : 'Select mode to proceed'}
            </div>
            <button 
              style={{background: '#18181b', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px 32px', fontWeight: '600', fontSize: '1rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}
              onClick={startAttendanceSession}
              disabled={!selectedMode}
            >
              <span style={{marginRight: '8px', fontSize: '1.1rem'}}>▶</span> {selectedMode === 'Offline' ? 'Start Camera & Begin Capture' : selectedMode === 'Online' ? 'Generate QR Code' : 'Start'}
            </button>
          </div>
        )}
      </div>

      {/* Camera and attendance logic below */}
      {isAttendanceSession && selectedMode === 'Offline' && (
        <div className="camera-section">
          <div className="camera-container">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="camera-video"
            />
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <div className="camera-controls">
              <button
                className="stop-btn"
                onClick={endAttendanceSession}
              >
                Stop Session
              </button>
            </div>
          </div>
          {recognizedFaces.length > 0 && (
            <div className="recognized-faces">
              <h3>Recognized Students ({recognizedFaces.length})</h3>
              <div className="faces-list">
                {recognizedFaces.map((face, index) => (
                  <div key={index} className="recognized-face-item">
                    <span>{face.name}</span>
                    <span className="timestamp">{face.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {isAttendanceSession && selectedMode === 'Online' && (
        <div className="qr-section" style={{textAlign: 'center', marginTop: '32px'}}>
          {qrCodeValue ? (
            <>
              <h3>Scan this QR code to mark attendance</h3>
              <QRCodeCanvas value={qrCodeValue} size={220} />
              <div style={{marginTop: '12px', color: '#e11d48', fontWeight: '600'}}>
                QR code expires in {Math.max(0, Math.floor((qrExpiry - Date.now()) / 1000))} seconds
              </div>
            </>
          ) : (
            <div style={{color: '#e11d48', fontWeight: '600', fontSize: '1.2rem'}}>
              QR code not generated. Please click "Generate QR Code" to start session.
            </div>
          )}
          <button className="stop-btn" style={{marginTop: '18px'}} onClick={endAttendanceSession}>Stop Session</button>
        </div>
      )}
    </div>
  );

  const renderReviewAndSubmit = () => (
    <div className="review-content">
      <h2>Review & Submit Attendance</h2>
      <p>Review attendance records before final submission</p>
      {attendanceRecords.length > 0 ? (
        <>
          <table className="data-table attendance-review-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Reg No</th>
                <th>Present</th>
                <th>Absent</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record, index) => (
                <tr key={index}>
                  <td>{record.name}</td>
                  <td>{record.regno}</td>
                  <td>
                    <input
                      type="checkbox"
                      checked={record.status}
                      onChange={() => handleAttendanceChange(index, 'status', true)}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={!record.status}
                      onChange={() => handleAttendanceChange(index, 'status', false)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="submit-report-btn" onClick={handleSubmitAttendance}>
            Submit Report
          </button>
        </>
      ) : (
        <div className="review-placeholder">
          <p>No attendance records to review. Start an attendance session first.</p>
        </div>
      )}
    </div>
  );

  const renderReports = () => (
    <div className="reports-content">
      <h2>Attendance Reports</h2>
      <p>View and analyze attendance data</p>
      <div className="reports-grid">
        <div className="report-card">
          <h3>Daily Reports</h3>
          <p>View attendance for specific dates</p>
          <button className="report-btn" onClick={() => setShowDailyModal(true)}>Generate Report</button>
        </div>
        <div className="report-card">
          <h3>Monthly Summary</h3>
          <p>Monthly attendance statistics</p>
          <button className="report-btn" onClick={() => setShowMonthlyGraph(true)}>View Summary</button>
        </div>
      </div>

      {/* Daily Report Modal */}
      {showDailyModal && (
        <div style={{position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
          <div style={{background: '#fff', borderRadius: '12px', padding: '32px', minWidth: '350px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
            <h3>Daily Attendance Report</h3>
            <p>Enter details to generate attendance report:</p>
            <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px'}}>
              <div>
                <div style={{fontWeight: '500', marginBottom: '4px'}}>Date</div>
                <input type="date" value={dailyDate} onChange={e => setDailyDate(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e5e7eb'}} />
              </div>
              <div>
                <div style={{fontWeight: '500', marginBottom: '4px'}}>Subject</div>
                <select value={reportSubject} onChange={e => setReportSubject(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e5e7eb'}}>
                  <option value="">Choose subject</option>
                  {subjectOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <div style={{fontWeight: '500', marginBottom: '4px'}}>Branch (Class)</div>
                <select value={reportClass} onChange={e => setReportClass(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e5e7eb'}}>
                  <option value="">Choose class</option>
                  {classOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <div style={{fontWeight: '500', marginBottom: '4px'}}>Section</div>
                <input type="text" value={reportSection} onChange={e => setReportSection(e.target.value)} placeholder="e.g., A, B" style={{width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e5e7eb'}} />
              </div>
              <div>
                <div style={{fontWeight: '500', marginBottom: '4px'}}>Period</div>
                <select value={reportPeriod} onChange={e => setReportPeriod(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e5e7eb'}}>
                  <option value="">Choose period</option>
                  {periodOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <button 
                onClick={() => generateDailyReport()} 
                style={{background: '#18181b', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 24px', fontWeight: '600', fontSize: '1rem', cursor: 'pointer', marginTop: '10px'}}
              >
                Generate Report
              </button>
            </div>

            {dailyReportData.length > 0 && (
              <div style={{marginTop: '20px'}}>
                <h4>Report for {dailyDate} - {reportSubject} ({reportClass} {reportSection}, {reportPeriod})</h4>
                <table className="data-table attendance-review-table" style={{width: '100%', borderCollapse: 'collapse', marginTop: '10px'}}>
                  <thead>
                    <tr>
                      <th style={{border: '1px solid #e5e7eb', padding: '8px', textAlign: 'left'}}>Name</th>
                      <th style={{border: '1px solid #e5e7eb', padding: '8px', textAlign: 'left'}}>Reg No</th>
                      <th style={{border: '1px solid #e5e7eb', padding: '8px', textAlign: 'left'}}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dailyReportData.map((student, index) => (
                      <tr key={index}>
                        <td style={{border: '1px solid #e5e7eb', padding: '8px'}}>{student.name}</td>
                        <td style={{border: '1px solid #e5e7eb', padding: '8px'}}>{student.regno}</td>
                        <td style={{border: '1px solid #e5e7eb', padding: '8px', color: student.status === 'Present' ? '#059669' : '#e11d48'}}>{student.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <button onClick={() => setShowDailyModal(false)} style={{background: '#18181b', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 24px', fontWeight: '600', fontSize: '1rem', cursor: 'pointer', marginTop: '20px'}}>Close</button>
          </div>
        </div>
      )}

      {/* Monthly Graph Modal */}
      {showMonthlyGraph && (
        <div style={{position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
          <div style={{background: '#fff', borderRadius: '12px', padding: '32px', minWidth: '350px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
            <h3>Monthly Attendance Graph</h3>
            <p>Graph of monthly attendance percentage (placeholder)</p>
            <div style={{height: '180px', background: '#f3f4f6', borderRadius: '8px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888'}}>[Graph Here]</div>
            <button onClick={() => setShowMonthlyGraph(false)} style={{background: '#18181b', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 24px', fontWeight: '600', fontSize: '1rem', cursor: 'pointer'}}>Close</button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="faculty-dashboard">
      <div className="dashboard-header">
        <div className="user-info">
          <div className="user-avatar">👨‍🏫</div>
          <div className="user-details">
            <h2>Faculty Dashboard</h2>
            <p>Prof. Michael Smith - Computer Science</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="notification-badge">
            <span className="notification-icon">🔔</span>
            <span className="badge">2</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-nav">
        <button
          className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={`nav-btn ${activeTab === 'attendance' ? 'active' : ''}`}
          onClick={() => setActiveTab('attendance')}
        >
          📹 Mark Attendance
        </button>
        <button
          className={`nav-btn ${activeTab === 'review' ? 'active' : ''}`}
          onClick={() => setActiveTab('review')}
        >
          ✅ Review & Submit
        </button>
        <button
          className={`nav-btn ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          📈 Reports
        </button>
      </div>

      <div className="dashboard-main">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'attendance' && renderMarkAttendance()}
        {activeTab === 'review' && renderReviewAndSubmit()}
        {activeTab === 'reports' && renderReports()}
      </div>
    </div>
  );
};

export default FacultyDashboard;
