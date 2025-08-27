import { useState, useEffect } from "react";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";

export default function App() {
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem("appointments");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const addAppointment = (newAppointment) => {
    setAppointments([...appointments, newAppointment]);
  };

  const deleteAppointment = (id) => {
    setAppointments(appointments.filter((cita) => cita.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-200 via-pink-100 to-blue-200 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Formulario */}
        <div className="flex justify-center">
          <AppointmentForm onAdd={addAppointment} />
        </div>

        {/* Lista de citas */}
        <div className="flex justify-center">
          <AppointmentList appointments={appointments} onDelete={deleteAppointment} />
        </div>
      </div>
    </div>
  );
}




