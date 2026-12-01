// WORLDWISE – GK Challenge
// Works with the existing index.html (<main id="app"> and <nav id="nav">).

const CATEGORIES = [
  {
    id: "world", name: "World GK", icon: "🌎",
    qs: [
      ["Which is the largest ocean on Earth?", "Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"],
      ["Which is the smallest country in the world by area?", "Vatican City", "Monaco", "San Marino", "Liechtenstein"],
      ["Which planet is known as the Red Planet?", "Mars", "Venus", "Jupiter", "Mercury"],
      ["What is the currency of Japan?", "Yen", "Won", "Yuan", "Ringgit"],
      ["How many continents are there?", "7", "5", "6", "8"],
      ["Which gas do plants absorb from the air?", "Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
    ],
  },
  {
    id: "history", name: "Indian History & Freedom Fighters", icon: "🇮🇳",
    qs: [
      ["Who is known as the Father of the Nation in India?", "Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Bhagat Singh"],
      ["In which year did India gain independence?", "1947", "1950", "1942", "1935"],
      ["Who led the Azad Hind Fauj (Indian National Army)?", "Subhas Chandra Bose", "Lala Lajpat Rai", "Bal Gangadhar Tilak", "Chandra Shekhar Azad"],
      ["In which year did the Jallianwala Bagh massacre happen?", "1919", "1905", "1930", "1942"],
      ["Who was the first Prime Minister of India?", "Jawaharlal Nehru", "Lal Bahadur Shastri", "Rajendra Prasad", "Indira Gandhi"],
      ["The Dandi March of 1930 was a protest against which tax?", "Salt tax", "Land tax", "Indigo tax", "Income tax"],
    ],
  },
  {
    id: "geo", name: "Geography", icon: "🌐",
    qs: [
      ["Which is the highest mountain peak in the world?", "Mount Everest", "K2", "Kangchenjunga", "Makalu"],
      ["Which is the largest hot desert in the world?", "Sahara", "Gobi", "Kalahari", "Thar"],
      ["On which continent is the Sahara Desert?", "Africa", "Asia", "Australia", "South America"],
      ["Which is the longest river in India?", "Ganga", "Yamuna", "Godavari", "Brahmaputra"],
      ["Which is the largest country in the world by area?", "Russia", "Canada", "China", "United States"],
      ["Mount Kilimanjaro is in which country?", "Tanzania", "Kenya", "Uganda", "Ethiopia"],
    ],
  },
  {
    id: "capitals", name: "Countries & Capitals", icon: "📍",
    qs: [
      ["What is the capital of Australia?", "Canberra", "Sydney", "Melbourne", "Perth"],
      ["What is the capital of Canada?", "Ottawa", "Toronto", "Vancouver", "Montreal"],
      ["What is the capital of Japan?", "Tokyo", "Osaka", "Kyoto", "Nagoya"],
      ["What is the capital of Egypt?", "Cairo", "Alexandria", "Giza", "Luxor"],
      ["What is the capital of Brazil?", "Brasília", "Rio de Janeiro", "São Paulo", "Salvador"],
      ["What is the capital of Turkey?", "Ankara", "Istanbul", "Izmir", "Antalya"],
    ],
  },
  {
    id: "politics", name: "Politics & Government", icon: "🏛️",
    qs: [
      ["Who is the constitutional head of state of India?", "The President", "The Prime Minister", "The Chief Justice", "The Speaker"],
      ["Where is the headquarters of the United Nations?", "New York", "Geneva", "Paris", "London"],
      ["When did the Constitution of India come into effect?", "26 January 1950", "15 August 1947", "26 November 1949", "2 October 1950"],
      ["What is the minimum voting age in India?", "18 years", "21 years", "16 years", "25 years"],
      ["The two houses of India's Parliament are Lok Sabha and what?", "Rajya Sabha", "Vidhan Sabha", "Vidhan Parishad", "Gram Sabha"],
      ["Who chaired the Drafting Committee of the Indian Constitution?", "B. R. Ambedkar", "Rajendra Prasad", "Jawaharlal Nehru", "Sardar Patel"],
    ],
  },
];

const CSS = `
:root{--ink:#10243a;--sea:#0f4c75;--sky:#e9f1f6;--card:#ffffff;--line:#cfdde8;--sun:#f29f05;--ok:#1e8e5a;--bad:#c8372d;--mute:#5d7185}
*{box-sizing:border-box}
html,body{margin:0;background:var(--sky);color:var(--ink);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-tap-highlight-color:transparent}
body{min-height:100vh;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top)}
main{flex:1;width:100%;max-width:560px;margin:0 auto;padding:20px 18px 110px}
h1{font-size:2rem;line-height:1.1;margin:8px 0 6px;letter-spacing:-.02em}
h2{font-size:1.25rem;line-height:1.3;margin:0 0 16px}
p{line-height:1.5;margin:0 0 14px;color:var(--mute)}
.hero{background:var(--sea);color:#fff;border-radius:18px;padding:26px 22px;margin-bottom:18px;border-bottom:6px solid var(--sun)}
.hero p{color:#cfe3f2;margin:0}
.cat{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:10px;font:inherit;color:inherit;cursor:pointer}
.cat:active{background:#f3f8fb}
.cat .ic{font-size:1.6rem}
.cat b{display:block;font-size:1rem}
.cat small{color:var(--mute)}
.bar{height:8px;background:var(--line);border-radius:8px;overflow:hidden;margin-bottom:6px}
.bar i{display:block;height:100%;background:var(--sun);transition:width .3s}
.meta{display:flex;justify-content:space-between;color:var(--mute);font-size:.9rem;margin-bottom:18px}
.opt{display:block;width:100%;text-align:left;background:var(--card);border:2px solid var(--line);border-radius:12px;padding:15px;margin-bottom:10px;font:inherit;color:inherit;cursor:pointer}
.opt.ok{border-color:var(--ok);background:#e6f5ed}
.opt.bad{border-color:var(--bad);background:#fbe9e7}
.opt[disabled]{cursor:default}
.btn{display:block;width:100%;background:var(--sea);color:#fff;border:0;border-radius:12px;padding:15px;font:inherit;font-weight:600;cursor:pointer;margin-top:6px}
.btn.alt{background:transparent;color:var(--sea);border:2px solid var(--sea)}
.score{font-size:3.4rem;font-weight:800;margin:6px 0;color:var(--sea)}
.row{display:flex;justify-content:space-between;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin-bottom:8px}
nav{position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--card);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
nav button{flex:1;background:none;border:0;padding:12px 4px;font:inherit;font-size:.8rem;color:var(--mute);cursor:pointer}
nav button span{display:block;font-size:1.3rem}
nav button.on{color:var(--sea);font-weight:700}
:focus-visible{outline:3px solid var(--sun);outline-offset:2px}
`;

const style = document.createElement("style");
style.textContent = CSS;
document.head.appendChild(style);

const app = document.getElementById("app");
const nav = document.getElementById("nav");

// ---------- storage (safe if blocked) ----------
const KEY = "worldwise-best";
function loadBest() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
}
function saveBest(id, score) {
  try {
    const b = loadBest();
    if (score > (b[id] ?? -1)) { b[id] = score; localStorage.setItem(KEY, JSON.stringify(b)); }
  } catch (e) { /* ignore */ }
}

// ---------- helpers ----------
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- state ----------
let tab = "home";
let game = null; // { cat, qs, i, score, picked }

function startGame(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  const qs = shuffle(cat.qs).map(([q, correct, ...wrong]) => ({ q, correct, opts: shuffle([correct, ...wrong]) }));
  game = { cat, qs, i: 0, score: 0, picked: null };
  tab = "quiz";
  render();
}

// ---------- views ----------
function viewHome() {
  return `
    <section class="hero">
      <h1>WORLDWISE</h1>
      <p>Learn something new. Challenge your mind. Rule the knowledge world.</p>
    </section>
    <h2>Pick a topic</h2>
    ${CATEGORIES.map((c) => `
      <button class="cat" data-start="${c.id}">
        <span class="ic">${c.icon}</span>
        <span><b>${c.name}</b><small>${c.qs.length} questions</small></span>
      </button>`).join("")}`;
}

function viewQuiz() {
  if (!game) return viewHome();
  const g = game;
  if (g.i >= g.qs.length) {
    const total = g.qs.length;
    const msg = g.score === total ? "Perfect round!" : g.score >= total / 2 ? "Nice work. Try again for a perfect score." : "Keep going. Every round teaches you something.";
    return `
      <h2>${g.cat.icon} ${g.cat.name}</h2>
      <div class="score">${g.score}/${total}</div>
      <p>${msg}</p>
      <button class="btn" data-start="${g.cat.id}">Play again</button>
      <button class="btn alt" data-tab="home">Choose another topic</button>`;
  }
  const q = g.qs[g.i];
  const answered = g.picked !== null;
  return `
    <div class="bar"><i style="width:${(g.i / g.qs.length) * 100}%"></i></div>
    <div class="meta"><span>Question ${g.i + 1} of ${g.qs.length}</span><span>Score ${g.score}</span></div>
    <h2>${q.q}</h2>
    ${q.opts.map((o, k) => {
      let cls = "";
      if (answered) cls = o === q.correct ? "ok" : k === g.picked ? "bad" : "";
      return `<button class="opt ${cls}" data-pick="${k}" ${answered ? "disabled" : ""}>${o}</button>`;
    }).join("")}
    ${answered ? `<button class="btn" data-next="1">${g.i + 1 === g.qs.length ? "See result" : "Next question"}</button>` : ""}`;
}

function viewScores() {
  const best = loadBest();
  return `
    <h2>Best scores</h2>
    ${CATEGORIES.map((c) => `
      <div class="row">
        <span>${c.icon} ${c.name}</span>
        <b>${best[c.id] !== undefined ? best[c.id] + "/" + c.qs.length : "Not played"}</b>
      </div>`).join("")}`;
}

function render() {
  app.innerHTML = tab === "home" ? viewHome() : tab === "quiz" ? viewQuiz() : viewScores();
  nav.innerHTML = [
    ["home", "🏠", "Home"],
    ["quiz", "❓", "Quiz"],
    ["scores", "🏆", "Scores"],
  ].map(([id, ic, label]) => `<button data-tab="${id}" class="${tab === id ? "on" : ""}"><span>${ic}</span>${label}</button>`).join("");
  window.scrollTo(0, 0);
}

// ---------- events ----------
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-start],[data-tab],[data-pick],[data-next]");
  if (!t) return;
  if (t.dataset.start) return startGame(t.dataset.start);
  if (t.dataset.tab) { tab = t.dataset.tab; return render(); }
  if (t.dataset.pick !== undefined && game && game.picked === null) {
    const k = Number(t.dataset.pick);
    const q = game.qs[game.i];
    game.picked = k;
    if (q.opts[k] === q.correct) game.score++;
    return render();
  }
  if (t.dataset.next && game) {
    game.i++;
    game.picked = null;
    if (game.i >= game.qs.length) saveBest(game.cat.id, game.score);
    return render();
  }
});

render();