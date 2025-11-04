import React from 'react';

function MyAppointments({ appointments }) {
  if (!appointments || appointments.length === 0) {
    return <p style={{ textAlign: 'center' }}>No appointments found.</p>;
  }

  const tableStyle = {
    width: '90%',
    margin: '20px auto',
    borderCollapse: 'collapse',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif',
  };

  const headerStyle = {
    backgroundColor: '#2196f3',
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    padding: '10px',
  };

  const cellStyle = {
    border: '1px solid #ddd',
    padding: '10px',
    textAlign: 'center',
  };

  const rowHover = {
    backgroundColor: '#f9f9f9',
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert('Appointment ID copied!');
  };

  return (
    <div style={{ marginTop: '30px' }}>
      <h3 style={{ textAlign: 'center', marginBottom: '15px' }}>📅 My Appointments</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headerStyle}>Appointment ID</th>
            <th style={headerStyle}>Doctor</th>
            <th style={headerStyle}>Specialty</th>
            <th style={headerStyle}>Date</th>
            <th style={headerStyle}>Time</th>
            <th style={headerStyle}>Status</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt, index) => (
            <tr
              key={appt._id}
              style={index % 2 === 0 ? {} : rowHover}
            >
              {/* ✅ Appointment ID with Copy button */}
              <td style={cellStyle}>
                <span style={{ fontFamily: 'monospace' }}>{appt._id}</span>
                <button
                  onClick={() => handleCopy(appt._id)}
                  style={{
                    marginLeft: '8px',
                    padding: '3px 6px',
                    background: '#2196f3',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >
                  Copy
                </button>
              </td>

              <td style={cellStyle}>{appt.doctor_name}</td>
              <td style={cellStyle}>{appt.specialty || '—'}</td>
              <td style={cellStyle}>{appt.appointment_date}</td>
              <td style={cellStyle}>{appt.time_slot}</td>
              <td style={cellStyle}>
                {appt.is_canceled ? (
                  <span style={{ color: 'red' }}>Canceled</span>
                ) : (
                  <span style={{ color: 'green' }}>Active</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyAppointments;
