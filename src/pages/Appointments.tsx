import { useEffect, useState } from "react";
import { mockApi } from "../mockApi";
import type { Appointment } from "../mockApi";

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    mockApi.getAppointments().then(setAppointments).catch(console.error);
  }, []);

  return (
    <div>
      <h2>My Appointments</h2>
      <ul>
        {appointments.map((a) => (
          <li key={a.id}>
            Appointment #{a.id} - Lab ID: {a.labId}, Test ID: {a.testId}, Date: {a.date}
          </li>
        ))}
      </ul>
    </div>
  );
}
