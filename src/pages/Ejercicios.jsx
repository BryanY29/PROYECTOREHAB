import Navbar from "../components/Navbar";
import Card from "../components/Card";

function Ejercicios() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 text-white">
      <Navbar />

      <div className="p-8">

        <h1 className="text-3xl font-bold text-red-400 mb-6">
          Ejercicios 🔥
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* 🔥 EJERCICIO 1 */}
          <Card>
            <h2 className="text-lg mb-3 text-red-400">Flexiones</h2>

            <video controls className="rounded-xl">
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" />
            </video>

            <p className="mt-3 text-gray-400 text-sm">
              Ejercicio para pecho y brazos
            </p>
          </Card>

          {/* 🔥 EJERCICIO 2 */}
          <Card>
            <h2 className="text-lg mb-3 text-red-400">Sentadillas</h2>

            <video controls className="rounded-xl">
              <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" />
            </video>

            <p className="mt-3 text-gray-400 text-sm">
              Fortalece piernas y glúteos
            </p>
          </Card>

          {/* 🔥 EJERCICIO 3 */}
          <Card>
            <h2 className="text-lg mb-3 text-red-400">Abdominales</h2>

            <video controls className="rounded-xl">
              <source src="https://www.w3schools.com/html/movie.mp4" />
            </video>

            <p className="mt-3 text-gray-400 text-sm">
              Trabaja el core y abdomen
            </p>
          </Card>

        </div>
      </div>
    </div>
  );
}

export default Ejercicios;