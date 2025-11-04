import React from 'react';

const DoctorList = ({ doctors }) => {
  return (
    <div className="doctor-list">
      <h2>Available Doctors</h2>
      {doctors.length === 0 ? (
        <p>No doctors found in the system.</p>
      ) : (
        <table className="doctor-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialty</th>
              <th>Slots/Day</th>
              <th>Available Slots</th>
              <th>Available Timings</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor) => (
              <tr
                key={doctor._id || doctor.id}
                className={doctor.available_slots === 0 ? 'fully-booked' : ''}
              >
                <td>{doctor.name}</td>
                <td>{doctor.specialty}</td>
                <td>{doctor.slots_per_day}</td>
                <td>
                  <strong>{doctor.available_slots}</strong>
                  {doctor.available_slots === 0 && (
                    <span className="disabled-text"> (Fully Booked)</span>
                  )}
                </td>
                <td>
                  {doctor.available_timings && doctor.available_timings.length > 0 ? (
                    <div className="time-slot-grid">
                      {doctor.available_timings.map((time, index) => (
                        <span key={index} className="time-slot">
                          {time}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="no-times">No available times</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DoctorList;
