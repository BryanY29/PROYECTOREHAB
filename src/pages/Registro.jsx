import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Registro() {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const validar = () => {
    // 🔤 Nombre sin caracteres especiales
    const nombreRegex = /^[a-zA-Z\s]+$/;
    if (!nombreRegex.test(nombre) || nombre.length > 120) {
      alert("❌ El nombre solo debe contener letras y máximo 120 caracteres");
      return false;
    }

    // 🎂 Edad
    if (!Number.isInteger(Number(edad)) || edad <= 18) {
      alert("❌ Debes ser mayor de 18 años");
      return false;
    }

    // 📧 Correo válido
    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoRegex.test(correo)) {
      alert("❌ Correo inválido");
      return false;
    }

    // 🔐 Password
    if (password.length < 8) {
      alert("❌ La contraseña debe tener al menos 8 caracteres");
      return false;
    }

    return true;
  };

  const registrar = () => {
    if (!validar()) return;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existe = users.find((u) => u.correo === correo);

    if (existe) {
      alert("❌ El correo ya está registrado");
      return;
    }

    const nuevoUsuario = {
      nombre,
      edad,
      correo,
      password,
    };

    users.push(nuevoUsuario);

    localStorage.setItem("users", JSON.stringify(users));

    alert("✅ Registro exitoso");

    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900">

      <div className="w-96 p-8 rounded-3xl bg-black/60 backdrop-blur-2xl border border-red-500/20 shadow-2xl">

        <h1 className="text-3xl font-bold text-center mb-6 text-red-500">
          Crear cuenta 🔥
        </h1>

        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full mb-3 p-3 rounded-xl bg-black/40 text-white border border-red-500/20"
        />

        <input
          placeholder="Edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          className="w-full mb-3 p-3 rounded-xl bg-black/40 text-white border border-red-500/20"
        />

        <input
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full mb-3 p-3 rounded-xl bg-black/40 text-white border border-red-500/20"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl bg-black/40 text-white border border-red-500/20"
        />

        <button
          onClick={registrar}
          className="w-full py-3 bg-red-600 rounded-xl hover:bg-red-700 font-bold"
        >
          Registrarse
        </button>

        <button
          onClick={() => navigate("/")}
          className="w-full mt-4 text-gray-400 hover:text-red-400"
        >
          Volver al login
        </button>

      </div>
    </div>
  );
}

export default Registro;