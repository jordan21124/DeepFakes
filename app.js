const QUESTIONS = [
  {
    q: "Recibís un audio de WhatsApp de tu mamá pidiendo urgente que le transfieras dinero. ¿Qué hacés primero?",
    options: [
      "Transferir rápido, es su voz",
      "Cortar y llamarla a su número de siempre para verificar",
      "Responder pidiéndole una foto",
    ],
    correct: 1,
    feedback: "Correcto: verificar por otro canal es la defensa principal. La voz puede ser clonada con IA.",
  },
  {
    q: "¿Con qué tecnología se generan principalmente los deepfakes visuales?",
    options: [
      "Con redes generativas adversarias (GAN)",
      "Con antivirus modificados",
      "Con editores de fotos comunes",
    ],
    correct: 0,
    feedback: "Correcto: las GAN enfrentan dos redes neuronales que compiten hasta que el falso se vuelve indistinguible.",
  },
  {
    q: "En la estafa de Hong Kong (2024), ¿por qué el empleado transfirió 25 millones de dólares?",
    options: [
      "Porque le hackearon la computadora",
      "Porque en la videollamada veía y oía a su 'jefe' y compañeros, que eran deepfakes",
      "Porque el banco le ordenó hacerlo",
    ],
    correct: 1,
    feedback: "Correcto: explotó la confianza visual y la autoridad, no hubo ataque técnico a los sistemas.",
  },
  {
    q: "¿Cuál de estas es una buena 'palabra clave' familiar para verificar identidad?",
    options: [
      "El cumpleaños de alguien",
      "El nombre de tu mascota",
      "Una frase acordada en persona que no aparece en tus redes",
    ],
    correct: 2,
    feedback: "Correcto: los datos públicos (redes sociales) son justamente lo que usa un estafador. Tiene que ser algo privado y acordado cara a cara.",
  },
  {
    q: "¿Por qué los deepfakes son un problema NUEVO para la seguridad informática?",
    options: [
      "Porque son más lentos que el malware",
      "Porque atacan la confianza: la voz y la cara dejan de ser prueba de identidad",
      "Porque solo afectan a famosos",
    ],
    correct: 1,
    feedback: "Correcto: la seguridad clásica se basaba en reconocer señales de fraude; si el 'rostro de confianza' puede falsificarse, cambian las reglas.",
  },
];

const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("quiz-result");
let answered = 0;
let score = 0;

QUESTIONS.forEach((item, qi) => {
  const card = document.createElement("div");
  card.className = "q-card";
  const q = document.createElement("p");
  q.className = "q";
  q.textContent = (qi + 1) + ". " + item.q;
  card.appendChild(q);
  item.options.forEach((opt, oi) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      if (card.dataset.done) return;
      card.dataset.done = "1";
      const buttons = card.querySelectorAll("button");
      buttons.forEach((b, bi) => {
        b.disabled = true;
        if (bi === item.correct) b.classList.add("correct");
      });
      if (oi === item.correct) score++;
      else btn.classList.add("wrong");
      const fb = document.createElement("p");
      fb.className = "q-feedback";
      fb.textContent = item.feedback;
      card.appendChild(fb);
      answered++;
      if (answered === QUESTIONS.length) showResult();
    });
    card.appendChild(btn);
  });
  quizEl.appendChild(card);
});

function showResult() {
  resultEl.classList.remove("hidden");
  const pct = Math.round((score / QUESTIONS.length) * 100);
  let msg;
  if (pct === 100) msg = "¡Perfecto! Sos un detector de deepfakes certificado 🛡️";
  else if (pct >= 60) msg = "¡Muy bien! Repasá los casos que fallaste.";
  else msg = "Volvé a leer el desarrollo y probá de nuevo: tu seguridad digital depende de esto.";
  resultEl.textContent = "Resultado: " + score + " de " + QUESTIONS.length + " (" + pct + "%). " + msg;
}
