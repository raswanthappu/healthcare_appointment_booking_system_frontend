import React, { useState } from 'react';

const CancelForm = ({ onSubmit }) => {
  const [appointmentId, setAppointmentId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(appointmentId);
    setAppointmentId('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cancel Appointment</h2>
      <p>Enter the full ID from a successful booking confirmation.</p>
      <div>
        <label htmlFor="appointmentId">Appointment ID</label>
        <input 
          id="appointmentId"
          type="text" 
          value={appointmentId} 
          onChange={(e) => setAppointmentId(e.target.value)} 
          placeholder="e.g., 60a7e6b0c3d9f2a4b8e2d4c7"
          required
          minLength="24"
        />
      </div>
      <button type="submit" disabled={appointmentId.length < 24}>
        Cancel Appointment
      </button>
    </form>
  );
};

export default CancelForm;