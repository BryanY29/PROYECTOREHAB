import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (!correo || !password) {
      alert("⚠️ Completa todos los campos");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.correo === correo && u.password === password
    );

    if (user) {
      localStorage.setItem("userActivo", JSON.stringify(user));
      alert("✅ Bienvenido " + user.nombre);
      navigate("/home");
    } else {
      alert("❌ Correo o contraseña incorrectos");
    }
  };

  return (
    <div className="h-screen grid grid-cols-1 md:grid-cols-2">

      {/* 🔥 LADO IZQUIERDO (BIENVENIDA) */}
      <div className="hidden md:flex flex-col justify-center items-center 
                      bg-gradient-to-br from-red-900 via-black to-black 
                      text-white p-10">

        <h1 className="text-5xl font-extrabold mb-6 text-red-500">
          Rehab IA 🔥
        </h1>

        <p className="text-lg text-gray-300 text-center max-w-md">
          Plataforma inteligente de rehabilitación física que utiliza 
          inteligencia artificial para analizar tu postura en tiempo real 
          y mejorar tu rendimiento en cada ejercicio.
        </p>

        <div className="mt-8 space-y-2 text-gray-400 text-sm">
          <p>✔ Análisis en tiempo real</p>
          <p>✔ Conteo automático de repeticiones</p>
          <p>✔ Feedback por voz</p>
          <p>✔ Seguimiento de progreso</p>
        </div>

      </div>

      {/* 🔐 LADO DERECHO (LOGIN) */}
      <div className="flex items-center justify-center 
                      bg-gradient-to-br from-black via-gray-900 to-red-900">

        <div className="w-96 p-8 rounded-3xl 
                        bg-black/60 backdrop-blur-2xl 
                        border border-red-500/20 
                        shadow-2xl">

          <h2 className="text-2xl font-bold text-center mb-2 text-white">
            Iniciar Sesión
          </h2>

          <p className="text-center text-gray-400 mb-6">
            Accede a tu cuenta
          </p>

          <input
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="w-full mb-4 p-3 rounded-xl bg-black/40 text-white border border-red-500/20 focus:border-red-500 outline-none"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-6 p-3 rounded-xl bg-black/40 text-white border border-red-500/20 focus:border-red-500 outline-none"
          />

          <button
            onClick={login}
            className="w-full py-3 bg-red-600 rounded-xl hover:bg-red-700 transition font-bold"
          >
            Ingresar
          </button>

          <button
            onClick={() => navigate("/registro")}
            className="w-full mt-4 text-gray-400 hover:text-red-400 transition"
          >
            Crear cuenta
          </button>

        </div>
      </div>

    </div>
  );
}

export default Login;