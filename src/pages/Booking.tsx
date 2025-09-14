import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockApi } from "../mockApi";
import type { Test } from "../mockApi";

export default function Booking() {
  const { id } = useParams();
  const [tests, setTests] = useState<Test[]>([]);
  const [selectedTest, setSelectedTest] = useState<number | null>(null);
  const [date, setDate] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    if (id) {
      mockApi.getTests().then(setTests).catch(console.error);
    }
  }, [id]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (id && selectedTest && date) {
      await mockApi.bookAppointment(Number(id), selectedTest, date);
      nav("/appointments");
    }
  }

  return (
    <div>
      <h2>Book Appointment</h2>
      <form onSubmit={submit}>
        <select onChange={(e) => setSelectedTest(Number(e.target.value))}>
          <option value="">Select Test</option>
          {tests.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} - ₹{t.price}
            </option>
          ))}
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button type="submit">Book</button>
      </form>
    </div>
  );
}
