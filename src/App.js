import React, { useState, useEffect, useCallback } from 'react';
import {
  getAvailableDoctors,
  bookAppointment,
  cancelAppointment,
  loginUser,
  addDoctor,
  signupUser,
  getMyAppointments, // 👈 Added import
} from './api/api';
import DoctorList from './components/DoctorList';
import BookingForm from './components/BookingForm';
import CancelForm from './components/CancelForm';
import LoginForm from './components/LoginForm';
import AdminAddDoctor from './components/AdminAddDoctor';
import MyAppointments from './components/MyAppointments'; // 👈 Added import
import { Snackbar, Alert, CircularProgress } from '@mui/material';
import './index.css';

function App() {
  // --- Authentication State ---
  const [user, setUser] = useState(null);
  const isAuthenticated = !!user;

  // --- App State ---
  const [doctors, setDoctors] = useState([]);
  const [selectedDay, setSelectedDay] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [myAppointments, setMyAppointments] = useState([]); // 👈 Added

  // --- Snackbar State ---
  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: 'info',
    message: '',
  });

  const showSnackbar = (severity, message) => {
    setSnackbar({ open: true, severity, message });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // --- Fetch Available Doctors ---
  const fetchAvailableDoctors = useCallback(async (day = null) => {
    try {
      setIsLoading(true);
      const data = await getAvailableDoctors(day);
      setDoctors(data);
    } catch (error) {
      console.error('Error fetching available doctors:', error);
      showSnackbar('error', `Error fetching doctors: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleDayChange = (e) => {
    const selected = e.target.value;
    setSelectedDay(selected);
    fetchAvailableDoctors(selected);
  };

  useEffect(() => {
    fetchAvailableDoctors();
  }, [fetchAvailableDoctors]);

  // --- Fetch My Appointments ---
  const fetchMyAppointments = async () => {
    if (!user) return;
    try {
      const data = await getMyAppointments(user.token);
      setMyAppointments(data);
      showSnackbar('success', '📋 Your appointments loaded successfully!');
    } catch (error) {
      console.error('Error fetching appointments:', error);
      showSnackbar('error', '❌ Failed to load your appointments.');
    }
  };

  // --- AUTH HANDLERS ---
  const handleLogin = async (username, password) => {
    try {
      const authData = await loginUser(username, password);
      setUser({
        username,
        role: authData.role,
        token: authData.access_token,
      });
      showSnackbar('success', `✅ Welcome, ${username}! Logged in as ${authData.role}.`);
      fetchAvailableDoctors(selectedDay);
      fetchMyAppointments(); // 👈 Fetch appointments on login
    } catch (error) {
      console.error('Login Error:', error);
      showSnackbar('error', `❌ Login Failed: ${error.message}`);
    }
  };

  const handleSignup = async (username, password) => {
    try {
      await signupUser(username, password);
      showSnackbar('success', '✅ Registration successful! Please log in now.');
    } catch (error) {
      console.error('Signup Error:', error);
      showSnackbar('error', `❌ Sign Up Failed: ${error.message}`);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setMyAppointments([]); // 👈 Clear appointments
    showSnackbar('info', 'You have been logged out.');
  };

  // --- ADMIN: Add Doctor ---
  const handleAddDoctor = async (doctorData) => {
    try {
      if (!user || user.role !== 'admin') {
        throw new Error('Authorization error: Only admins can add doctors.');
      }

      const data = await addDoctor(
        user.token,
        doctorData.name,
        doctorData.specialty,
        doctorData.slotsPerDay,
        doctorData.availableDays
      );

      showSnackbar('success', `✅ Doctor ${data.name} added successfully.`);
      fetchAvailableDoctors(selectedDay);
    } catch (error) {
      console.error('Add Doctor Error:', error);
      showSnackbar('error', `❌ Failed to add doctor: ${error.message}`);
    }
  };

  // --- USER: Book Appointment ---
  const handleBooking = async (bookingData) => {
    if (!isAuthenticated) {
      showSnackbar('warning', '❌ Please log in to book an appointment.');
      return;
    }

    try {
      const data = await bookAppointment(
        user.token,
        bookingData.doctorId,
        bookingData.patientName,
        bookingData.date,
        bookingData.time
      );

      if (data && !data.error) {
        showSnackbar(
          'success',
          `✅ Appointment booked with Dr. ${data.doctor_name} at ${data.time_slot} on ${data.appointment_date}.`
        );
        fetchAvailableDoctors(selectedDay);
        fetchMyAppointments(); // 👈 Refresh appointments
      }
    } catch (error) {
      console.error('Booking Error:', error);
      if (error.response?.status === 409 || error.message.includes('already booked')) {
        showSnackbar('warning', '⚠️ This slot is already booked. Please choose another.');
      } else if (error.message.includes('fully booked')) {
        showSnackbar('warning', '⚠️ This doctor is fully booked for that day.');
      } else if (error.message.includes('Doctor not available')) {
        showSnackbar('info', '⚠️ Doctor is not available on that day.');
      } else {
        showSnackbar('error', `❌ Booking Failed: ${error.message}`);
      }
    }
  };

  // --- USER: Cancel Appointment ---
  const handleCancellation = async (appointmentId) => {
    if (!isAuthenticated) {
      showSnackbar('warning', '❌ Please log in to cancel an appointment.');
      return;
    }

    try {
      const data = await cancelAppointment(user.token, appointmentId);
      showSnackbar('success', `✅ ${data.message}`);
      fetchAvailableDoctors(selectedDay);
      fetchMyAppointments(); // 👈 Refresh appointments
    } catch (error) {
      console.error('Cancel Error:', error);
      showSnackbar('error', `❌ Cancellation Failed: ${error.message}`);
    }
  };

  // --- UNAUTHENTICATED VIEW ---
  if (!isAuthenticated) {
    return (
      <div className="App">
        <LoginForm onLogin={handleLogin} onSignup={handleSignup} />

        <Snackbar
          open={snackbar.open}
          autoHideDuration={5000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </div>
    );
  }

  // --- AUTHENTICATED VIEW ---
  return (
    <div className="App">
      <div className="header-bar">
        <h1>🏥 Appointment Booking Dashboard</h1>
        <div className="user-info">
          <span>
            Logged in as <strong>{user.username}</strong> ({user.role})
          </span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>

      {/* 🗓️ Day Selector */}
      <div className="day-selector" style={{ margin: '20px auto', textAlign: 'center' }}>
        <h3>🗓️ Check Doctor Availability</h3>
        <select
          value={selectedDay}
          onChange={handleDayChange}
          style={{ padding: '8px', borderRadius: '5px', marginRight: '10px' }}
        >
          <option value="">Select Day</option>
          <option value="Monday">Monday</option>
          <option value="Tuesday">Tuesday</option>
          <option value="Wednesday">Wednesday</option>
          <option value="Thursday">Thursday</option>
          <option value="Friday">Friday</option>
          <option value="Saturday">Saturday</option>
          <option value="Sunday">Sunday</option>
        </select>
        {isLoading && <CircularProgress size={24} style={{ marginLeft: 15 }} />}
      </div>

      {/* ADMIN SECTION */}
      {user.role === 'admin' && (
        <div className="admin-section">
          <h2>🩺 Available Doctors</h2>
          <DoctorList doctors={doctors} />
          <hr style={{ margin: '30px 0' }} />
          <h2>➕ Add New Doctor</h2>
          <AdminAddDoctor onSubmit={handleAddDoctor} />
        </div>
      )}

      {/* USER SECTION */}
      {user.role === 'user' && (
        <div className="user-section">
          <DoctorList doctors={doctors} />

          <div style={{ textAlign: 'center', margin: '20px' }}>
            <button onClick={fetchMyAppointments}>📋 View My Appointments</button>
          </div>

          <MyAppointments appointments={myAppointments} /> {/* 👈 Display user's appointments */}

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              gap: '20px',
              flexWrap: 'wrap',
              marginTop: '20px',
            }}
          >
            <BookingForm doctors={doctors} onSubmit={handleBooking} />
            <CancelForm onSubmit={handleCancellation} />
          </div>
        </div>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default App;
