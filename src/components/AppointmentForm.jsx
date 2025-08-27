import { useState } from "react";

export default function AppointmentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !date || !time) return alert("Todos los campos son obligatorios");

    onAdd({ id: Date.now(), name, date, time });
    setName("");
    setDate("");
    setTime("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-3xl shadow-xl border border-gray-200 w-full max-w-md transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
    >
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Registrar Cita</h2>

      <input
        type="text"
        placeholder="Nombre del paciente"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-3 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full p-3 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="w-full p-3 mb-6 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold p-3 rounded-xl shadow-lg transition duration-300"
      >
        Agregar cita
      </button>
    </form>
  );
}

