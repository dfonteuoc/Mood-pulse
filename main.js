import { Haptics, ImpactStyle } from "@capacitor/haptics";
import p5 from "p5";
import "./style.css";

const STORAGE_KEY = "mood_history";
let currentMood = 3;
let history = loadHistory();

// UI
const moodButtons = document.getElementById("moodButtons");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const statusEl = document.getElementById("status");
const historyEl = document.getElementById("history");

renderMoodButtons();
renderHistory();

// Guardar mood
saveBtn.addEventListener("click", async () => {
  const entry = { mood: currentMood, date: new Date().toISOString() };
  history.unshift(entry);
  saveHistory(history);
  renderHistory();
  statusEl.textContent = `Guardado mood ${currentMood}`;
    try {
    console.log("VIBRACION_OK", currentMood);

    const style =
      currentMood >= 5 ? ImpactStyle.Heavy :
      currentMood >= 3 ? ImpactStyle.Medium :
      ImpactStyle.Light;

    await Haptics.impact({ style });

    console.log("HAPTICS_DONE", style);
  } catch (e) {
    console.warn("Haptics no disponible:", e);
  }
});

// Borrar historial
clearBtn.addEventListener("click", () => {
  history = [];
  saveHistory(history);
  renderHistory();
  statusEl.textContent = "Historial borrado";
});

// Botones 1–5
function renderMoodButtons() {
  moodButtons.innerHTML = "";
  for (let m = 1; m <= 5; m++) {
    const btn = document.createElement("button");
    btn.textContent = m;
    btn.style.margin = "6px";
    btn.style.padding = "10px 14px";

    if (m === currentMood) {
  btn.style.borderColor = "rgba(34,197,94,.95)";
  btn.style.boxShadow = "0 10px 20px rgba(34,197,94,.18)";
}

    btn.onclick = () => {
      currentMood = m;
      statusEl.textContent = `Mood seleccionado: ${currentMood}`;
      renderMoodButtons();
    };

    moodButtons.appendChild(btn);
  }
}

// Historial
function renderHistory() {
  historyEl.innerHTML = "";
  if (history.length === 0) {
    historyEl.innerHTML = "<li>No hay registros</li>";
    return;
  }

  history.slice(0, 10).forEach((e) => {
    const li = document.createElement("li");
    li.textContent = `${new Date(e.date).toLocaleString()} → mood ${e.mood}`;
    historyEl.appendChild(li);
  });
}

// localStorage
function loadHistory() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}
function saveHistory(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// p5 canvas
new p5((p) => {
  let t = 0;

  p.setup = () => {
    const c = p.createCanvas(360, 360);
    c.parent("sketch");
  };

  p.draw = () => {
    const speed = p.map(currentMood, 1, 5, 0.5, 2);
    const radius = p.map(currentMood, 1, 5, 60, 160);

    t += 0.01 * speed;

    p.background(20, 20, 40);
    p.translate(p.width / 2, p.height / 2);

    p.noFill();
    p.stroke(255);
    p.strokeWeight(2);

    for (let i = 0; i < 5; i++) {
      p.circle(0, 0, radius + Math.sin(t + i) * 20);
    }
  };
});