import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

function calcularAngulo(a, b, c) {
  const AB = [a.x - b.x, a.y - b.y];
  const CB = [c.x - b.x, c.y - b.y];

  const producto = AB[0] * CB[0] + AB[1] * CB[1];
  const magnitudes =
    Math.sqrt(AB[0] ** 2 + AB[1] ** 2) *
    Math.sqrt(CB[0] ** 2 + CB[1] ** 2);

  const angulo = Math.acos(producto / magnitudes);
  return (angulo * 180) / Math.PI;
}

function Camara() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const cameraRef = useRef(null);
  const streamRef = useRef(null);

  const [reps, setReps] = useState(0);
  const [feedback, setFeedback] = useState("Esperando...");
  const [estadoUI, setEstadoUI] = useState("🔴 Inactivo");

  let estado = "abajo";
  let ultimoEstado = "";

  function playSound() {
    const audio = new Audio(
      "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg"
    );
    audio.volume = 0.5;
    audio.play();
  }

  function hablar(texto) {
    const msg = new SpeechSynthesisUtterance(texto);
    msg.lang = "es-ES";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(msg);
  }

  useEffect(() => {
    let isActive = true;
    setEstadoUI("🟢 Activo");

    const loadScript = (src) => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        document.body.appendChild(script);
      });
    };

    const init = async () => {
      await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/pose/pose.js");
      await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js");

      if (!isActive) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      const pose = new window.Pose({
        locateFile: (file) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
      });

      pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      pose.onResults((results) => {
        if (!isActive) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

        if (results.poseLandmarks) {
          const l = results.poseLandmarks;

          const angulo = calcularAngulo(l[12], l[14], l[16]);

          // 🔴 PUNTOS
          l.forEach((p) => {
            ctx.beginPath();
            ctx.arc(
              p.x * canvas.width,
              p.y * canvas.height,
              5,
              0,
              2 * Math.PI
            );
            ctx.fillStyle = "red";
            ctx.fill();
          });

          // 🔥 ESQUELETO
          const conexiones = [
            [11, 13], [13, 15],
            [12, 14], [14, 16],
            [11, 12],
            [11, 23], [12, 24],
            [23, 25], [25, 27],
            [24, 26], [26, 28],
          ];

          ctx.strokeStyle = "#ff0000";
          ctx.lineWidth = 2;

          conexiones.forEach(([i, j]) => {
            const p1 = l[i];
            const p2 = l[j];

            ctx.beginPath();
            ctx.moveTo(p1.x * canvas.width, p1.y * canvas.height);
            ctx.lineTo(p2.x * canvas.width, p2.y * canvas.height);
            ctx.stroke();
          });

          // =====================
          // 🤖 REGLAS IA
          // =====================

          const extendido = angulo > 160;
          const contraido = angulo > 70 && angulo < 110;

          // CONTADOR
          if (extendido && estado === "abajo") {
            estado = "arriba";

            setReps((prev) => {
              const nueva = prev + 1;

              playSound();
              hablar("Repetición " + nueva);

              return nueva;
            });
          }

          if (contraido && estado === "arriba") {
            estado = "abajo";
          }

          // =====================
          // 🎯 FEEDBACK UI
          // =====================

          if (extendido) {
            setFeedback("✔ Brazo extendido correctamente");

            if (ultimoEstado !== "correcto") {
              hablar("Correcto");
              ultimoEstado = "correcto";
            }

          } else if (contraido) {
            setFeedback("⬇ Baja el brazo");

          } else {
            setFeedback("❌ Postura incorrecta");

            if (ultimoEstado !== "incorrecto") {
              hablar("Corrige tu postura");
              ultimoEstado = "incorrecto";
            }
          }

          // TEXTO EN CANVAS
          ctx.font = "20px Arial";

          ctx.fillStyle = "white";
          ctx.fillText("Reps: " + reps, 20, 40);

          ctx.fillStyle = "yellow";
          ctx.fillText("Ángulo: " + Math.round(angulo), 20, 70);
        }
      });

      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;

      video.srcObject = stream;

      const camera = new window.Camera(video, {
        onFrame: async () => {
          if (!isActive) return;
          await pose.send({ image: video });
        },
      });

      cameraRef.current = camera;
      camera.start();
    };

    init();

    return () => {
      isActive = false;
      setEstadoUI("🔴 Inactivo");

      if (cameraRef.current) {
        try {
          cameraRef.current.stop();
        } catch {}
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 text-white">
      <Navbar />

      <div className="p-8">

        <h1 className="text-3xl font-bold text-red-400 mb-6">
          Entrenamiento IA 🔥
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* 🧠 GUÍA */}
          <Card>
            <h2 className="text-xl text-red-400 mb-4">
              Guía del ejercicio
            </h2>

            <p className="mb-3">💪 Curl de brazo</p>

            <div className="bg-black/40 p-4 rounded-xl border border-red-500/20 space-y-2">
              <p>✔ Sube completamente el brazo</p>
              <p>✔ Baja hasta formar 90°</p>
              <p>✔ Mantén el cuerpo recto</p>
            </div>

            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
              <p className="text-sm text-gray-400">Estado:</p>
              <p className="text-lg text-red-400 font-bold">
                {feedback}
              </p>
            </div>

            <div className="mt-4 text-sm text-gray-500">
              Sistema activo: {estadoUI}
            </div>
          </Card>

          {/* 📷 CÁMARA */}
          <Card>
            <p className="mb-2 text-gray-400">Cámara en vivo</p>

            <video ref={videoRef} className="hidden" />

            <canvas
              ref={canvasRef}
              width="640"
              height="480"
              className="rounded-xl border border-red-500/40"
            />

            <div className="mt-4 text-center">
              <p className="text-gray-400">Repeticiones</p>
              <p className="text-2xl font-bold text-red-400">
                {reps}
              </p>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}

export default Camara;