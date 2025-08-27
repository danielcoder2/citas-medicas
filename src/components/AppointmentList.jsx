export default function AppointmentList({ appointments, onDelete }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-200 w-full max-w-md transform hover:-translate-y-1 transition-all duration-300">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Citas Registradas</h2>
      {appointments.length === 0 ? (
        <p className="text-gray-400 text-center italic">No hay citas registradas</p>
      ) : (
        <ul className="space-y-4">
          {appointments.map((cita) => (
            <li
              key={cita.id}
              className="flex justify-between items-center bg-indigo-50 p-4 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold text-indigo-900 text-lg">{cita.name}</p>
                <p className="text-sm text-indigo-800">
                  {cita.date} - {cita.time}
                </p>
              </div>
              <button
                onClick={() => onDelete(cita.id)}
                className="text-red-500 hover:text-red-700 font-semibold"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


