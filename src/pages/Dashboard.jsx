import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // 🔥 Obtener datos guardados
    const datos = JSON.parse(localStorage.getItem("reps")) || [];

    // 🔥 Formatear para gráfico
    const formateado = datos.map((d) => ({
      dia: d.fecha,
      reps: d.reps,
    }));

    setData(formateado);
  }, []);

  // 🔥 Calcular total
  const total = data.reduce((acc, d) => acc + d.reps, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 text-white">
      <Navbar />

      <div className="p-10">

        <h1 className="text-3xl font-bold mb-8 text-red-400">
          Progreso 🔥
        </h1>

        {/* 🔥 CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <Card>
            <h2 className="text-gray-400">Total Repeticiones</h2>
            <p className="text-4xl text-red-400 mt-2">{total}</p>
          </Card>

          <Card>
            <h2 className="text-gray-400">Días activos</h2>
            <p className="text-4xl text-red-300 mt-2">{data.length}</p>
          </Card>

          <Card>
            <h2 className="text-gray-400">Nivel</h2>
            <p className="text-4xl text-red-500 mt-2">
              {total > 50 ? "Avanzado 🔥" : total > 20 ? "Intermedio ⚡" : "Inicial"}
            </p>
          </Card>

        </div>

        {/* 🔥 GRÁFICO */}
        <Card>
          <h2 className="mb-4 text-lg text-red-300">
            Progreso de ejercicios
          </h2>

          {data.length === 0 ? (
            <p className="text-gray-400">
              Aún no hay datos. Ve a entrenar 💪
            </p>
          ) : (
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={data}>
                  <XAxis dataKey="dia" stroke="#aaa" />
                  <YAxis stroke="#aaa" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="reps"
                    stroke="#ff0000"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

        </Card>

      </div>
    </div>
  );
}

export default Dashboard;