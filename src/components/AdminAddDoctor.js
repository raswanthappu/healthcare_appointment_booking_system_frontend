import React, { useState } from 'react';

const DAYS = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
];

const AdminAddDoctor = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [slotsPerDay, setSlotsPerDay] = useState(8);
  const [availableDays, setAvailableDays] = useState([]);

  const handleDayToggle = (day) => {
    setAvailableDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, specialty, slotsPerDay, availableDays });
    setName('');
    setSpecialty('');
    setSlotsPerDay(8);
    setAvailableDays([]);
  };

  return (
    <form onSubmit={handleSubmit} className="admin-form">
      <h2>+ Add New Doctor (Admin Only)</h2>

      <div>
        <label htmlFor="docName">Doctor Name</label>
        <input
          id="docName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Dr. Smith"
          required
        />
      </div>

      <div>
        <label htmlFor="docSpecialty">Specialty</label>
        <input
          id="docSpecialty"
          type="text"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          placeholder="e.g., Cardiology"
          required
        />
      </div>

      <div>
        <label htmlFor="docSlots">Slots Per Day</label>
        <input
          id="docSlots"
          type="number"
          value={slotsPerDay}
          onChange={(e) =>
            setSlotsPerDay(Math.max(1, parseInt(e.target.value) || 1))
          }
          min="1"
          required
        />
      </div>

      <div>
        <label>Available Days</label>
        <div className="days-checkboxes">
          {DAYS.map((day) => (
            <label key={day} style={{ marginRight: '10px' }}>
              <input
                type="checkbox"
                checked={availableDays.includes(day)}
                onChange={() => handleDayToggle(day)}
              />
              {day}
            </label>
          ))}
        </div>
      </div>

      <button type="submit">Add Doctor</button>
    </form>
  );
};

export default AdminAddDoctor;
