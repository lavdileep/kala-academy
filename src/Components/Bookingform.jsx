import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("Drawing & Painting");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("09:30-10:30");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "bookings"), {
        name,
        phone,
        course,
        date,
        slot,
        status: "pending",
        createdAt: serverTimestamp(),
      });
      alert("Booking requested — we will confirm soon!");
      setName(""); setPhone(""); setDate("");
    } catch (err) {
      console.error(err);
      alert("Error creating booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <input required value={name} onChange={(e)=>setName(e.target.value)} placeholder="Parent / Student name" />
      <input required value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone number" />
      <select value={course} onChange={(e)=>setCourse(e.target.value)}>
        <option>Drawing & Painting</option>
        <option>Western Dance</option>
        <option>Chess</option>
        <option>Guitar</option>
      </select>
      <input required type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
      <select value={slot} onChange={(e)=>setSlot(e.target.value)}>
        <option>09:30-10:30</option>
        <option>10:45-11:45</option>
        <option>11:45-12:45</option>
      </select>
      <button type="submit" disabled={loading}>{loading ? "Booking..." : "Request Slot"}</button>
    </form>
  );
}
