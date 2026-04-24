import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    navigate("/");
  };

  return (
    <div className="
      flex justify-between items-center px-8 py-4 
      bg-black/70 backdrop-blur-xl 
      border-b border-red-500/20
      shadow-lg
    ">

      {/* 🔥 LOGO */}
      <h1
        className="text-2xl font-bold text-red-500 cursor-pointer hover:text-red-400 transition"
        onClick={() => navigate("/home")}
      >
        Rehab IA 🔥
      </h1>

      {/* 🔥 MENÚ */}
      <div className="flex items-center gap-6 text-gray-300">

        <button
          onClick={() => navigate("/home")}
          className="hover:text-red-400 transition"
        >
          Inicio
        </button>

        <button
          onClick={() => navigate("/ejercicios")}
          className="hover:text-red-400 transition"
        >
          Ejercicios
        </button>

        <button
          onClick={() => navigate("/camara")}
          className="hover:text-red-400 transition"
        >
          Entrenar
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="hover:text-red-400 transition"
        >
          Progreso
        </button>

        {/* 🔥 BOTÓN PRO */}
        <button
          onClick={cerrarSesion}
          className="
            bg-red-600 px-4 py-2 rounded-lg text-white 
            hover:bg-red-700 hover:scale-105 
            shadow-md hover:shadow-red-500/40
            transition duration-300
          "
        >
          Cerrar sesión
        </button>

      </div>
    </div>
  );
}

export default Navbar;