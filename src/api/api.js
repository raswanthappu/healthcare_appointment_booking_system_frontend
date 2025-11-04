const API_URL = "http://localhost:8000"; // ✅ no trailing slash

// 🔒 Helper to include headers (with or without token)
const getHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
});

// --- AUTH ---
export const loginUser = async (username, password) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();
  if (!response.ok) {
    const errorDetail = data.detail || "Login failed. Check credentials or server.";
    throw new Error(errorDetail);
  }
  return data; // { access_token, token_type, role }
};

export const signupUser = async (username, password) => {
  const response = await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({
      username,
      password,
      role: "user",
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    const errorDetail = data.detail || "Sign up failed. Username may already exist.";
    throw new Error(errorDetail);
  }
  return data;
};

// --- DOCTORS ---
export const getDoctors = async () => {
  const response = await fetch(`${API_URL}/doctors`);
  if (!response.ok) throw new Error("Failed to fetch doctors.");
  return response.json();
};

// ✅ Admin: Add doctor with available days
export const addDoctor = async (token, name, specialty, slotsPerDay, availableDays) => {
  const response = await fetch(`${API_URL}/doctors`, {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify({
      name,
      specialty,
      slots_per_day: slotsPerDay,
      available_days: availableDays, // e.g. ["Monday", "Wednesday"]
    }),
  });

  const data = await response.json();
  if (!response.ok)
    throw new Error(data.detail || "Failed to add doctor. Check admin role or data.");
  return data;
};

// ✅ Handles "today", "tomorrow", or custom day
export const getAvailableDoctors = async (day = null) => {
  const query = day ? `?day=${encodeURIComponent(day)}` : "";
  const url = `${API_URL}/doctors/available${query}`; // ✅ correct endpoint

  const response = await fetch(url);
  const data = await response.json();
  console.log(data)

  if (!response.ok) throw new Error(data.detail || "Failed to fetch available doctors.");
  return data;
};

// --- APPOINTMENTS ---
export const bookAppointment = async (token, doctorId, patientName, date, time) => {
  const response = await fetch(`${API_URL}/doctors/${doctorId}/appointments`, {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify({
      patient_name: patientName,
      appointment_date: date,
      time_slot: time,
    }),
  });

  const data = await response.json();
  if (!response.ok)
    throw new Error(data.detail || "Booking failed. Are you logged in?");
  return data;
};

export const cancelAppointment = async (token, appointmentId) => {
  const response = await fetch(`${API_URL}/doctors/appointments/${appointmentId}`, {
    method: "DELETE",
    headers: getHeaders(token),
  });

  const data = await response.json();
  if (!response.ok)
    throw new Error(data.detail || "Cancellation failed. Are you logged in?");
  return data;
};

// ✅ NEW: Fetch user's appointments by patient name
export const getMyAppointments = async (token) => {
  const response = await fetch(`${API_URL}/doctors/appointments/my`, {
    method: "GET",
    headers: getHeaders(token),
  });

  const data = await response.json();
  if (!response.ok)
    throw new Error(data.detail || "Failed to fetch your appointments.");
  return data;
};

export const getBookedSlots = async (doctorId, date) => {
  const res = await fetch(`http://localhost:8000/doctors/${doctorId}/booked_slots?date=${date}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Backend error ${res.status}: ${text}`);
  }
  const data = await res.json();
  return data.booked_slots || [];
};

