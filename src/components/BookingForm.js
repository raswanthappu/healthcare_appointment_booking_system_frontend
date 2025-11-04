import React, { useState, useEffect } from "react";
import { getBookedSlots } from "../api/api";

const getCurrentDate = () => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const ALL_TIME_SLOTS = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

const normalize = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":");
  return `${String(h).padStart(2, "0")}:${String(m || "00").padStart(2, "0")}`;
};

const BookingForm = ({ doctors = [], onSubmit }) => {
  const [patientName, setPatientName] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState(getCurrentDate());
  const [time, setTime] = useState("");
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const selectedDoctor = doctors.find(
    (d) => String(d._id?.$oid || d._id) === String(doctorId)
  );

  useEffect(() => {
    let mounted = true;

    const fetchBooked = async () => {
      if (!doctorId || !date) {
        setBookedSlots([]);
        setTime("");
        return;
      }

      try {
        setLoadingSlots(true);
        const booked = await getBookedSlots(doctorId, date);
        const normBooked = (booked || []).map(normalize);
        if (!mounted) return;
        setBookedSlots(normBooked);

        const filtered = ALL_TIME_SLOTS.filter((s) => !normBooked.includes(normalize(s)));
        const normCurrent = normalize(time);

        if (!normCurrent || normBooked.includes(normCurrent)) {
          if (filtered.length > 0) {
            setTime(filtered[0]);
          } else {
            setTime("");
          }
        }
      } catch (err) {
        console.error("Failed to fetch booked slots", err);
        setBookedSlots([]);
      } finally {
        if (mounted) setLoadingSlots(false);
      }
    };

    fetchBooked();
    return () => {
      mounted = false;
    };
  }, [doctorId, date,time]);

  const isBookDisabled =
    !doctorId ||
    !patientName.trim() ||
    !selectedDoctor ||
    selectedDoctor.available_slots <= 0 ||
    !time;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isBookDisabled) return;

    onSubmit?.({
      doctorId,
      patientName,
      date,
      time: normalize(time),
    });

    setPatientName("");
    setTime("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "500px",
        margin: "auto",
        fontFamily: "Arial",
        background: "#f9f9f9",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ color: "#007bff", textAlign: "center" }}>Book Appointment</h2>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Patient Name</b></label><br />
        <input
          type="text"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          placeholder="Enter Patient Name"
          required
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Select Doctor</b></label><br />
        <select
          value={doctorId}
          onChange={(e) => {
            setDoctorId(e.target.value);
            setTime("");
          }}
          required
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        >
          <option value="">-- Choose a Doctor --</option>
          {doctors.map((doc) => (
            <option
              key={doc._id?.$oid || doc._id}
              value={String(doc._id?.$oid || doc._id)}
              disabled={doc.available_slots <= 0}
            >
              {doc.name} ({doc.specialty}) - Slots: {doc.available_slots} | Days:{" "}
              {doc.available_days.join(", ")}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Appointment Date</b></label><br />
        <input
          type="date"
          value={date}
          min={getCurrentDate()}
          onChange={(e) => {
            setDate(e.target.value);
            setTime("");
          }}
          required
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Available Time Slots</b></label><br />
        {loadingSlots ? (
          <p style={{ color: "gray" }}>Loading slots...</p>
        ) : (
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          >
            <option value="">-- Choose a Time Slot --</option>
            {ALL_TIME_SLOTS.map((slot) => {
              const norm = normalize(slot);
              const disabled = bookedSlots.includes(norm);
              return (
                <option key={slot} value={norm} disabled={disabled}>
                  {norm} - {String(Number(norm.split(":")[0]) + 1).padStart(2, "0")}:00
                  {disabled ? " (Booked)" : ""}
                </option>
              );
            })}
          </select>
        )}
        {!loadingSlots && bookedSlots.length > 0 && (
          <p style={{ color: "#666", fontSize: 12, marginTop: 6 }}>
            Booked: {bookedSlots.join(", ")}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isBookDisabled}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: isBookDisabled ? "#ccc" : "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: isBookDisabled ? "not-allowed" : "pointer",
        }}
      >
        {isBookDisabled
          ? (!patientName.trim()
              ? "Enter Patient Name"
              : !doctorId
              ? "Select Doctor"
              : "Slots Unavailable")
          : "Book Appointment"}
      </button>
    </form>
  );
};

export default BookingForm;
