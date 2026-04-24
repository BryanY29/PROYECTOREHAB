import Navbar from "../components/Navbar";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";
import { Dumbbell, Activity, BarChart3 } from "lucide-react";

function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userActivo"));

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 text-white">
      <Navbar />

      <div className="p-10">

        {/* 🔥 BIENVENIDA */}
        <h1 className="text-5xl font-extrabold mb-4 text-red-500">
          Hola, {user?.nombre || "Usuario"} 👋
        </h1>

        <p className="text-gray-400 mb-12 text-lg max-w-2xl">
          Esta es una plataforma inteligente de rehabilitación que utiliza 
          inteligencia artificial para analizar tu postura en tiempo real, 
          ayudarte a realizar ejercicios correctamente y mejorar tu rendimiento físico.
        </p>

        {/* 🔥 CARDS GRANDES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* 🏋️ ENTRENAR */}
          <div onClick={() => navigate("/camara")} className="cursor-pointer">
            <Card>
              <div className="flex flex-col items-center justify-center h-48">

                <Dumbbell size={50} className="text-red-500 mb-4" />

                <h2 className="text-2xl font-bold text-red-400 mb-2">
                  Entrenar
                </h2>

                <p className="text-gray-400 text-center">
                  Usa la cámara con IA
                </p>

              </div>
            </Card>
          </div>

          {/* 🎥 EJERCICIOS */}
          <div onClick={() => navigate("/ejercicios")} className="cursor-pointer">
            <Card>
              <div className="flex flex-col items-center justify-center h-48">

                <Activity size={50} className="text-red-500 mb-4" />

                <h2 className="text-2xl font-bold text-red-400 mb-2">
                  Ejercicios
                </h2>

                <p className="text-gray-400 text-center">
                  Guías visuales
                </p>

              </div>
            </Card>
          </div>

          {/* 📊 DASHBOARD */}
          <div onClick={() => navigate("/dashboard")} className="cursor-pointer">
            <Card>
              <div className="flex flex-col items-center justify-center h-48">

                <BarChart3 size={50} className="text-red-500 mb-4" />

                <h2 className="text-2xl font-bold text-red-400 mb-2">
                  Progreso
                </h2>

                <p className="text-gray-400 text-center">
                  Ver estadísticas
                </p>

              </div>
            </Card>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;