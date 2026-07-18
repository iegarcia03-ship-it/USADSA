const sections = {
  arrival: {
    eyebrow: "PHASE 01",
    title: "Before You Arrive",
    description: "Build a strong foundation before reporting. Verify every requirement against your current welcome letter.",
    cards: [
      ["Documents", ["Orders and identification", "Medical and administrative documents", "Required certificates", "Copies stored securely"]],
      ["Personal preparation", ["Practice waking up early", "Organize uniforms before travel", "Review basic drill and ceremony", "Create a family communication plan"]],
      ["Mindset", ["Expect correction", "Be coachable", "Help classmates without becoming distracted", "Treat every task as an evaluation of professionalism"]]
    ]
  },
  academics: {
    eyebrow: "KNOWLEDGE",
    title: "Academics",
    description: "Use short, focused study blocks. Review official course material and current regulations.",
    accordions: [
      ["Study method", "Read the material, explain it in your own words, then recall it without looking. Repeat weak sections more often than familiar ones."],
      ["Preparing for written tests", "Build a daily review routine, mark uncertain answers for later review, and avoid waiting until the night before an assessment."],
      ["Classroom discipline", "Arrive prepared, take organized notes, ask relevant questions, and keep all required materials ready."]
    ]
  },
  pitch: {
    eyebrow: "INSTRUCTION",
    title: "Pitch Preparation",
    description: "Practice delivering instruction clearly, confidently, and as close to the required wording as directed.",
    cards: [
      ["Chunk the material", ["Divide the pitch into opening, explanation, demonstration, practice, and closing", "Memorize transitions between chunks", "Use key words as mental anchors"]],
      ["Rehearsal", ["Practice standing up", "Use command voice without rushing", "Record yourself", "Rehearse after mild physical activity to simulate stress"]],
      ["Recovery if you blank", ["Pause and breathe", "Return to your last anchor phrase", "Avoid apologizing repeatedly", "Continue with confidence"]]
    ]
  },
  physical: {
    eyebrow: "READINESS",
    title: "Physical Events",
    description: "Prepare for running, rucking, strength demands, heat, and repeated training days.",
    accordions: [
      ["Running", "Build easy mileage first, then add controlled faster work. Do not make every run an all-out effort."],
      ["Rucking", "Train progressively with the required load. Practice footwear, sock combinations, hydration, and foot care before academy events."],
      ["ACFT", "Train the complete test, but give extra attention to your weakest event and transitions between events."],
      ["Recovery", "Sleep, hydration, nutrition, and early treatment of hot spots can matter as much as one additional workout."]
    ]
  },
  marksmanship: {
    eyebrow: "RANGE",
    title: "Marksmanship",
    description: "Follow all range commands and current instruction. This section focuses on preparation habits, not replacing official training.",
    cards: [
      ["Visual focus", ["Keep focus on the front sight when using iron sights", "Use brief eye resets between repetitions", "Avoid staring until the sight picture blurs"]],
      ["Position", ["Build a repeatable natural point of aim", "Use bone support instead of excess muscle tension", "Keep breathing controlled"]],
      ["Range day", ["Bring authorized sun protection", "Hydrate early", "Protect your hearing", "Follow cadre direction immediately"]]
    ]
  },
  daily: {
    eyebrow: "ROUTINE",
    title: "Daily Expectations",
    description: "Schedules change, but organization and preparation reduce unnecessary stress.",
    accordions: [
      ["The night before", "Prepare uniform items, study materials, hydration, and required equipment. Review the next day's known requirements."],
      ["Morning", "Wake with enough time to handle hygiene, accountability, and last-minute corrections without rushing."],
      ["During training", "Track instructions, write down changes, maintain equipment, and communicate professionally."],
      ["End of day", "Reset gear, address injuries early, review academic material, and prepare for the next formation."]
    ]
  },
  graduation: {
    eyebrow: "FINISH STRONG",
    title: "Graduation",
    description: "Stay disciplined through the final requirement. Do not mentally graduate early.",
    cards: [
      ["Final checks", ["Confirm administrative requirements", "Inventory personal and issued equipment", "Verify travel plans", "Maintain standards through departure"]],
      ["Takeaways", ["Save useful notes", "Record lessons learned", "Identify areas to keep practicing", "Prepare to lead Soldiers consistently"]]
    ]
  },
  faq: {
    eyebrow: "ANSWERS",
    title: "FAQ",
    description: "Common questions candidates may have before attending.",
    accordions: [
      ["Is every class exactly the same?", "No. Training schedules, cadre emphasis, weather, policies, and course requirements can change. Use official information as your primary source."],
      ["Should I memorize pitches before arriving?", "Familiarity can help, but use the current authorized material and follow academy guidance regarding exact wording and methods."],
      ["How fit should I be?", "Arrive able to handle repeated running, rucking, strength work, standing, and long training days—not merely one passing fitness test."],
      ["Is this an official Army app?", "No. This prototype is an unofficial preparation guide and is not endorsed by the Department of Defense or the U.S. Army."]
    ]
  }
};

const homeItems = [
  ["arrival","🧳","Before You Arrive","Documents, mindset, and preparation"],
  ["academics","📚","Academics","Study habits and classroom readiness"],
  ["pitch","🎤","Pitch Preparation","Memorization and delivery"],
  ["physical","🏃","Physical Events","Running, rucking, ACFT, recovery"],
  ["marksmanship","🎯","Marksmanship","Range preparation and fundamentals"],
  ["daily","⏱️","Daily Expectations","Organization and routine"],
  ["graduation","🎓","Graduation","Finish strong and transition"],
  ["faq","❓","FAQ","Common candidate questions"]
];

const packingItems = [
  ["Required documents","Verify against the latest welcome letter."],
  ["Identification and payment methods","Keep important items secure and accessible."],
  ["Complete uniform items","Inspect fit, condition, and name tapes."],
  ["Running shoes","Use shoes already tested during training."],
  ["Ruck footwear and socks","Avoid experimenting on event day."],
  ["Hygiene supplies","Pack within current academy guidance."],
  ["Notebook and writing supplies","Keep a backup pen available."],
  ["Sun protection","Use authorized sunscreen and protective items."],
  ["Basic foot-care items","Follow policy and seek medical attention when necessary."],
  ["Chargers and approved electronics","Confirm local rules before use."]
];

const app = document.getElementById("app");
const title = document.getElementById("pageTitle");
const backButton = document.getElementById("backButton");
const themeButton = document.getElementById("themeButton");

function setRoute(route) {
  history.pushState({route}, "", `#${route}`);
  render(route);
}

function render(route = "home") {
  document.querySelectorAll(".bottom-nav button").forEach(b => b.classList.toggle("active", b.dataset.route === route));
  backButton.style.visibility = route === "home" ? "hidden" : "visible";

  if (route === "home") return renderHome();
  if (route === "checklist") return renderChecklist();
  if (route === "study") return renderSection("pitch", "Study");
  if (route === "tips") return renderTips();
  if (sections[route]) return renderSection(route);
  renderHome();
}

function renderHome() {
  title.textContent = "DSA Guide";
  app.innerHTML = document.getElementById("home-template").innerHTML;
  const grid = document.getElementById("homeCards");
  grid.innerHTML = homeItems.map(([route, icon, name, desc]) => `
    <button class="nav-card" data-open="${route}">
      <span class="emoji">${icon}</span>
      <strong>${name}</strong>
      <small>${desc}</small>
    </button>`).join("");
  grid.querySelectorAll("[data-open]").forEach(el => el.addEventListener("click", () => setRoute(el.dataset.open)));
  updateProgress();
}

function renderSection(key, customTitle) {
  const data = sections[key];
  title.textContent = customTitle || data.title;
  app.innerHTML = document.getElementById("list-template").innerHTML;
  document.getElementById("sectionEyebrow").textContent = data.eyebrow;
  document.getElementById("sectionTitle").textContent = data.title;
  document.getElementById("sectionDescription").textContent = data.description;
  const target = document.getElementById("sectionContent");

  if (data.cards) {
    target.innerHTML += data.cards.map(([heading, bullets]) => `
      <article class="content-card">
        <h3>${heading}</h3>
        <ul>${bullets.map(x => `<li>${x}</li>`).join("")}</ul>
      </article>`).join("");
  }
  if (data.accordions) {
    target.innerHTML += data.accordions.map(([heading, body]) => `
      <details>
        <summary>${heading}</summary>
        <div>${body}</div>
      </details>`).join("");
  }
}

function renderChecklist() {
  title.textContent = "Packing Checklist";
  app.innerHTML = `
    <section class="page-intro">
      <p class="eyebrow">PERSONAL CHECKLIST</p>
      <h2>Packing</h2>
      <p>Use this as a planning aid only. Add or remove items based on the current official welcome letter.</p>
    </section>
    <div id="checklist">${packingItems.map((x,i) => `
      <label class="check-item">
        <input type="checkbox" data-index="${i}">
        <span><strong>${x[0]}</strong><span>${x[1]}</span></span>
      </label>`).join("")}</div>
    <section class="notice"><strong>Progress</strong><p id="checkProgress">0 of ${packingItems.length} completed</p></section>`;

  const saved = JSON.parse(localStorage.getItem("dsaPacking") || "[]");
  document.querySelectorAll(".check-item input").forEach(input => {
    input.checked = saved.includes(Number(input.dataset.index));
    input.addEventListener("change", saveChecklist);
  });
  updateChecklistText();
}

function saveChecklist() {
  const checked = [...document.querySelectorAll(".check-item input:checked")].map(x => Number(x.dataset.index));
  localStorage.setItem("dsaPacking", JSON.stringify(checked));
  updateChecklistText();
}

function updateChecklistText() {
  const el = document.getElementById("checkProgress");
  if (!el) return;
  const done = document.querySelectorAll(".check-item input:checked").length;
  el.textContent = `${done} of ${packingItems.length} completed`;
}

function updateProgress() {
  const saved = JSON.parse(localStorage.getItem("dsaPacking") || "[]");
  const percent = Math.round(saved.length / packingItems.length * 100);
  const el = document.getElementById("progressText");
  if (el) el.textContent = `${percent}%`;
}

function renderTips() {
  title.textContent = "Candidate Tips";
  app.innerHTML = `
    <section class="page-intro">
      <p class="eyebrow">FIELD NOTES</p>
      <h2>Candidate Tips</h2>
      <p>Simple habits that can reduce avoidable stress during demanding training.</p>
    </section>
    ${[
      ["Prepare early","Lay out required items and review the next day's schedule before sleeping."],
      ["Treat hot spots immediately","Do not wait for minor foot irritation to become a serious blister."],
      ["Write changes down","Training information can change quickly. Keep organized notes."],
      ["Use calm confidence","Speak clearly, accept correction, and avoid rushing when under pressure."],
      ["Help the team","Support classmates while remaining accountable for your own performance."],
      ["Protect recovery","Use available time for hydration, nutrition, hygiene, study, and sleep."]
    ].map(x => `<article class="content-card"><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join("")}`;
}

document.querySelectorAll(".bottom-nav button").forEach(btn => btn.addEventListener("click", () => setRoute(btn.dataset.route)));
backButton.addEventListener("click", () => history.back());
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("dsaTheme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("dsaTheme") === "dark") document.body.classList.add("dark");
window.addEventListener("popstate", () => render(location.hash.slice(1) || "home"));
render(location.hash.slice(1) || "home");

if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");
