export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Ingresos del mes</h2>
          <p className="text-2xl font-bold">$23,600</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Pacientes activos</h2>
          <p className="text-2xl font-bold">18</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Citas hoy</h2>
          <p className="text-2xl font-bold">4</p>
        </div>
      </div>
    </div>
  );
}
