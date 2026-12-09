// ==========================================
//  KAIZEN R6S — SCRIPT.JS
//  Datos cargados desde archivos externos:
//  · matches-data.js      → matchesData
//  · roster-data.js       → rosterData
//  · achievements-data.js → achievementsStats / achievementsList / achievementsEmpty
//  · sponsors-data.js     → sponsorsData
//  · mvp-data.js          → mvpData
// ==========================================

// ── Helpers ───────────────────────────────────────────
function getInitials(name) {
  if (!name) return "?";
  const parts = name.split(/[-_\s]/);
  return parts.length >= 2
    ? (parts[0][0] + (parts[1][0] || "")).toUpperCase()
    : name.slice(0, 2).toUpperCase();
}

function buildCard(p, index, extraClass) {
  extraClass = extraClass || "";
  const initials = getInitials(p.name);
  const num = String(index + 1).padStart(2, "0");
  return `
    <div class="mw-player-card ${extraClass} reveal">
      ${p.position ? `<span class="mw-badge">${p.position}</span>` : ""}
      <span class="mw-num">${num}</span>
      <div class="mw-avatar">
        ${p.photo
          ? `<img src="${p.photo}" alt="${p.name}"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
             <div class="mw-avatar-bg" style="display:none"><div class="mw-glow"></div><span class="mw-initial">${initials}</span></div>`
          : `<div class="mw-avatar-bg"><div class="mw-glow"></div><span class="mw-initial">${initials}</span></div>`
        }
      </div>
      <div class="mw-info">
        <div class="mw-name">${p.name || "TBD"}</div>
        ${p.position ? `<div class="mw-pos">${p.position}</div>` : ""}
      </div>
      ${p.instagram ? `
        <div class="mw-social-popup">
          <a href="https://www.instagram.com/${p.instagram}/" target="_blank" rel="noopener noreferrer" title="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2"/>
              <circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="2"/>
              <circle cx="18" cy="6" r="1.2" fill="#fff"/>
            </svg>
          </a>
        </div>` : ""}
    </div>`;
}

// ── Roster ────────────────────────────────────────────
function renderRoster() {
  const grid = document.getElementById("roster-grid");
  const subs = document.getElementById("roster-subsections");
  if (!grid) return;

  const jugadores  = rosterData.filter(p => p.role === "jugador"  && p.name);
  const factory    = rosterData.filter(p => p.role === "factory"  && p.name);
  const streamers  = rosterData.filter(p => p.role === "streamer" && p.name);
  const direccion  = rosterData.filter(p => p.role === "staff"    && p.name);

  grid.innerHTML = jugadores.map((p, i) => buildCard(p, i, "")).join("");

  if (!subs) return;
  subs.innerHTML = "";

  subs.innerHTML += `
    <div class="mw-subsection factory-subsection">
      <div class="mw-subsection-title">// Jugadores Factory</div>
      ${factory.length > 0
        ? `<div class="mw-sub-grid">${factory.map((p, i) => buildCard(p, i, "factory-card")).join("")}</div>`
        : `<p class="mw-factory-empty">Aún no hay jugadores añadidos.</p>`
      }
    </div>`;

  if (streamers.length > 0) {
    subs.innerHTML += `
      <div class="mw-subsection">
        <div class="mw-subsection-title">// Streamers Asociados</div>
        <div class="mw-sub-grid">
          ${streamers.map((p, i) => buildCard(p, i, "streamer-card")).join("")}
        </div>
      </div>`;
  }

  if (direccion.length > 0) {
    subs.innerHTML += `
      <div class="mw-subsection">
        <div class="mw-subsection-title">// Dirección</div>
        <div class="mw-sub-grid">
          ${direccion.map((p, i) => buildCard(p, i, "staff-card")).join("")}
        </div>
      </div>`;
  }
}

// ── MVP ───────────────────────────────────────────────
function renderMvp() {
  const grid = document.getElementById("mvp-grid");
  if (!grid || !mvpData || mvpData.length === 0) return;
  grid.innerHTML = mvpData.map(m => `
    <div class="mvp-card${m.current ? " current" : ""} reveal">
      ${m.current ? '<span class="mvp-badge-current">MVP ACTUAL</span>' : ''}
      <div style="text-align:center;margin-bottom:6px;">
        <span style="font-family:'Share Tech Mono',monospace;font-size:0.75rem;color:#888;">
          ${m.month} ${m.year}
        </span>
      </div>
      <img class="mvp-img" src="${m.image}" alt="${m.player}"
        onerror="this.style.display='none'">
      <div style="text-align:center;margin-top:10px;font-family:'Bebas Neue',sans-serif;
        font-weight:700;font-size:1.1rem;color:#fff;text-transform:uppercase;">${m.player}</div>
    </div>
  `).join("");
}

// ── Partidos ──────────────────────────────────────────
let activeStatus = "all";
let activeLeague = "all";
let activeTeam = "kaizen";
let activeRound = "all";

// Fases de eliminatoria (opcional en cada partido: round: "octavos" | "cuartos" | "semifinal" | "final")
const ROUND_LABELS = {
  octavos:   "Octavos de final",
  cuartos:   "Cuartos de final",
  semifinal: "Semifinal",
  final:     "Final"
};
const ROUND_ORDER = ["octavos", "cuartos", "semifinal", "final"];

function normalizeRound(r) {
  const v = String(r || "").trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\s_-]+/g, "");
  if (v === "octavos" || v === "octavosdefinal") return "octavos";
  if (v === "cuartos" || v === "cuartosdefinal") return "cuartos";
  if (v === "semifinal" || v === "semifinales" || v === "semis") return "semifinal";
  if (v === "final") return "final";
  return "";
}

function getActiveTeamMatches() {
  return matchesData.filter(match => (match.team || "kaizen").toLowerCase() === activeTeam);
}

function renderMatches() {
  const container = document.getElementById("matches-list");
  if (!container) return;
  container.innerHTML = "";

  const teamMatches = getActiveTeamMatches();
  const filtered = teamMatches.filter(m => {
    const okStatus = activeStatus === "all" || m.status === activeStatus;
    const okLeague = activeLeague === "all" || m.league === activeLeague;
    const okRound  = activeRound  === "all" || normalizeRound(m.round) === activeRound;
    return okStatus && okLeague && okRound;
  });

  if (filtered.length === 0) {
    const emptyMessage = teamMatches.length === 0
      ? (activeTeam === "factory"
        ? 'Aún no hay partidos de FACTORY. Añádelos en matches-data.js con team: "factory".'
        : "Aún no hay partidos para este equipo.")
      : "No hay partidos con este filtro.";
    container.innerHTML = `<div style="text-align:center;color:#888;padding:40px;
      font-family:'Share Tech Mono',monospace;">${emptyMessage}</div>`;
    return;
  }

  filtered.forEach(match => {
    const roundKey    = normalizeRound(match.round);
    const isUpcoming  = match.status === "upcoming";
    const scoreText   = isUpcoming ? "VS" : `${match.ourScore} - ${match.opponentScore}`;
    const borderColor = match.status === "win"  ? "#2ecc71"
                      : match.status === "loss" ? "#e74c3c" : "#3498db";

    const card = document.createElement("div");
    card.className = `match-card ${match.status} reveal`;
    card.style.cssText = `background:rgba(255,255,255,0.02);border-left:4px solid ${borderColor};
      padding:15px 20px;display:flex;flex-direction:column;gap:15px;
      border-radius:4px;transition:all 0.3s ease;`;

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;
        border-bottom:1px solid rgba(255,255,255,0.05);padding-bottom:8px;">
        <div style="display:flex;align-items:center;gap:8px;">
          ${match.leagueLogo ? `<img src="${match.leagueLogo}" alt="" width="20" height="18" loading="lazy" decoding="async" onerror="if(this.src.endsWith('.webp')){this.src=this.src.replace('.webp','.png')}else{this.style.display='none'}" style="height:18px;">` : ""}
          <span style="font-family:'Share Tech Mono',monospace;font-size:0.8rem;
            color:#888;text-transform:uppercase;">${match.leagueName}</span>
          ${roundKey ? `<span class="match-round match-round-${roundKey}" style="font-family:'Share Tech Mono',monospace;
            font-size:0.7rem;letter-spacing:1px;text-transform:uppercase;padding:2px 8px;border-radius:3px;
            border:1px solid ${roundKey === "final" ? "#f1c40f" : "rgba(192,0,0,0.6)"};
            color:${roundKey === "final" ? "#f1c40f" : "#e74c3c"};
            background:${roundKey === "final" ? "rgba(241,196,15,0.1)" : "rgba(192,0,0,0.1)"};">${ROUND_LABELS[roundKey]}</span>` : ""}
        </div>
        <span style="font-family:'Share Tech Mono',monospace;font-size:0.85rem;color:#666;">
          ${match.date}</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:15px;">
        <div style="display:flex;align-items:center;gap:12px;flex:1;justify-content:flex-end;">
          <span style="color:#fff;font-family:'Bebas Neue',sans-serif;font-weight:700;
            font-size:1.2rem;text-transform:uppercase;">${activeTeam === "factory" ? "FACTORY" : "KAIZEN"}</span>
          <img src="Logos/logo.png" alt="" width="35" height="35" loading="lazy" decoding="async"
            style="height:35px;width:35px;object-fit:contain;"
            onerror="this.style.display='none'">
        </div>
        <div style="min-width:80px;text-align:center;">
          <span style="background:rgba(255,255,255,0.07);padding:6px 16px;border-radius:4px;
            font-family:'Share Tech Mono',monospace;color:#fff;font-weight:bold;font-size:1.1rem;
            border:1px solid rgba(255,255,255,0.1);">${scoreText}</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px;flex:1;justify-content:flex-start;">
          ${match.opponentLogo ? `<img src="${match.opponentLogo}" alt="${match.opponent}" width="35" height="35"
            loading="lazy" decoding="async" style="height:35px;width:35px;object-fit:contain;"
            onerror="if(this.src.endsWith('.webp')){this.src=this.src.replace('.webp','.png')}else{this.style.display='none'}">` : ""}
          <span style="color:#aaa;font-family:'Bebas Neue',sans-serif;font-weight:600;
            font-size:1.2rem;text-transform:uppercase;">${match.opponent}</span>
        </div>
      </div>`;

    card.addEventListener("mouseenter", () => {
      card.style.background = "rgba(255,255,255,0.05)";
      card.style.transform  = "translateY(-2px)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.background = "rgba(255,255,255,0.02)";
      card.style.transform  = "translateY(0)";
    });

    container.appendChild(card);
  });

  observeReveal();
}

// ── Filtros de liga dinámicos ─────────────────────────
function buildLeagueFilters() {
  const container = document.getElementById("league-filters");
  if (!container) return;

  const ligas = {};
  getActiveTeamMatches().forEach(m => {
    if (m.league && !ligas[m.league]) {
      ligas[m.league] = { name: m.leagueName, logo: m.leagueLogo || "" };
    }
  });

  const botones = Object.entries(ligas).map(([key, liga]) => `
    <button class="res-filter" data-league="${key}">
      ${liga.logo ? `<img src="${liga.logo}" alt="" height="16" loading="lazy" decoding="async" style="height:16px;width:auto;margin-right:6px;vertical-align:middle;" onerror="if(this.src.endsWith('.webp')){this.src=this.src.replace('.webp','.png')}else{this.style.display='none'}">` : ""}
      ${liga.name}
    </button>
  `).join("");

  container.innerHTML = `
    <button class="res-filter active" data-league="all">Todas las Ligas</button>
    ${botones}
  `;

  container.querySelectorAll(".res-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".res-filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeLeague = btn.getAttribute("data-league");
      renderMatches();
    });
  });
}

function buildRoundFilters() {
  const container = document.getElementById("round-filters");
  if (!container) return;

  const presentes = new Set(getActiveTeamMatches().map(m => normalizeRound(m.round)).filter(Boolean));
  if (presentes.size === 0) { container.innerHTML = ""; return; }

  const botones = ROUND_ORDER.filter(r => presentes.has(r)).map(r =>
    `<button class="res-filter" data-round="${r}">${ROUND_LABELS[r]}</button>`
  ).join("");

  container.innerHTML = `<button class="res-filter active" data-round="all">Todas las Fases</button>${botones}`;

  container.querySelectorAll(".res-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".res-filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeRound = btn.getAttribute("data-round");
      renderMatches();
    });
  });
}

function initMatchTeamFilters() {
  const container = document.getElementById("match-team-filters");
  if (!container) return;

  container.querySelectorAll(".match-team-button").forEach(button => {
    button.addEventListener("click", () => {
      activeTeam = button.getAttribute("data-team");
      activeStatus = "all";
      activeLeague = "all";
      activeRound = "all";

      container.querySelectorAll(".match-team-button").forEach(teamButton => {
        const isActive = teamButton === button;
        teamButton.classList.toggle("active", isActive);
        teamButton.setAttribute("aria-pressed", String(isActive));
      });
      document.querySelectorAll("#status-filters .res-filter").forEach(statusButton => {
        statusButton.classList.toggle("active", statusButton.getAttribute("data-status") === "all");
      });

      buildLeagueFilters();
      buildRoundFilters();
      renderMatches();
    });
  });
}

// ── Palmarés ──────────────────────────────────────────
function renderAchievements() {
  const statTorneos   = document.querySelector(".pal-stat-card:nth-child(1) .pal-stat-num");
  const statGanancias = document.querySelector(".pal-stat-card:nth-child(2) .pal-stat-num");
  if (statTorneos)   statTorneos.textContent   = achievementsStats.torneosGanados;
  if (statGanancias) statGanancias.textContent = achievementsStats.ganancias;

  const palEmpty = document.querySelector(".pal-empty");
  if (!palEmpty) return;

  if (achievementsList.length > 0) {
    palEmpty.style.display = "none";
    const lista = document.createElement("div");
    lista.style.cssText = "display:flex;flex-direction:column;gap:16px;margin-top:24px;";
    lista.innerHTML = achievementsList.map(a => `
      <div class="match-card reveal" style="background:rgba(255,255,255,0.02);
        border-left:4px solid #C00000;padding:15px 20px;border-radius:4px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <span style="font-family:'Bebas Neue',sans-serif;font-weight:700;font-size:1.2rem;
              color:#fff;text-transform:uppercase;">${a.position} — ${a.title}</span>
            <div style="font-family:'Share Tech Mono',monospace;font-size:0.8rem;color:#888;margin-top:4px;">
              ${a.league} · ${a.date}
            </div>
            ${a.description ? `<div style="color:#aaa;font-size:0.9rem;margin-top:6px;">${a.description}</div>` : ""}
          </div>
          ${a.prize ? `<span style="font-family:'Share Tech Mono',monospace;color:#C00000;font-size:1rem;">${a.prize}</span>` : ""}
        </div>
      </div>
    `).join("");
    palEmpty.parentNode.insertBefore(lista, palEmpty);
  } else {
    const icon  = palEmpty.querySelector(".pal-empty-icon");
    const title = palEmpty.querySelector(".pal-empty-title");
    const sub   = palEmpty.querySelector(".pal-empty-sub");
    if (icon)  icon.textContent  = achievementsEmpty.icon;
    if (title) title.textContent = achievementsEmpty.title;
    if (sub)   sub.textContent   = achievementsEmpty.subtitle;
  }
}

// ── Sponsors ──────────────────────────────────────────
function renderSponsors() {
  const grid = document.getElementById("sponsors-grid");
  if (!grid) return;
  grid.innerHTML = sponsorsData.map(s => `
    <div class="sponsor-card reveal">
      <div class="sponsor-logo">
        ${s.logo
          ? `<img src="${s.logo}" alt="${s.name}" width="56" height="56" loading="lazy" decoding="async"
              onerror="if(this.src.endsWith('.webp')){this.src=this.src.replace('.webp','.png')}else{this.style.display='none';this.nextElementSibling.style.display='flex'}">`
          : ""}
        <span class="sponsor-initials" style="${s.logo ? "display:none" : ""}">${s.name.charAt(0)}</span>
      </div>
      <div class="sponsor-info">
        <div class="sponsor-tag">${s.tag}</div>
        <h3 class="sponsor-name">${s.name}</h3>
        <p class="sponsor-desc">${s.description}</p>
        ${s.link ? `<a href="${s.link}" target="_blank" class="sponsor-link">Contactar →</a>` : ""}
      </div>
    </div>
  `).join("");
}

// ── Timeline (About) ──────────────────────────────────
function renderTimeline() {
  const list = document.getElementById("timeline-list");
  if (!list) return;
  const items = [
    { year: "FEB 2026", title: "Nacimiento — Dragons", desc: "El proyecto arranca bajo el nombre Dragons. Primeros jugadores, primeras bases, primer sueño.", highlight: true, badge: "ORIGEN" },
    { year: "JUN 2026", title: "Evolución a KAIZEN", desc: "Nueva gente, nueva identidad. El equipo renace como KAIZEN con más ambición y estructura.", highlight: true, badge: "NUEVO" },
    { year: "OCT 2026", title: "Creación del KZN Faactory", desc: "Creación del KZN Faactory.", highlight: true, badge: "NUEVO" },
    { year: "DIC 2026", title: "Campeones de la Tournament of Power EU", desc: "KZN Factory se proclama campeón de la final de la Tournament of Power EU.", highlight: true, badge: "TÍTULO" },
    { year: "DIC 2026", title: "Campeones de la Invictus EU", desc: "KAIZEN gana la final de la Invictus EU League y suma otro título europeo.", highlight: true, badge: "TÍTULO" },
  ];
  list.innerHTML = items.map(item => `
    <div class="tl-item ${item.highlight ? 'tl-highlight ' : ''}reveal">
      <div class="tl-year">${item.year}</div>
      <div class="tl-line-col">
        <div class="tl-dot"></div>
        <div class="tl-connector"></div>
      </div>
      <div class="tl-content">
        ${item.badge ? `<span class="tl-badge">${item.badge}</span>` : ""}
        <div class="tl-title">${item.title}</div>
        <div class="tl-desc">${item.desc}</div>
      </div>
    </div>
  `).join("");
}


// ── Plazas Únete ─────────────────────────────────────
function renderUneteSlots() {
  var c = document.getElementById("unete-slots-container");
  if (!c || typeof uneteSlots === "undefined") return;
  c.innerHTML = uneteSlots.map(function(s) {
    var bc = s.type === "sponsor" ? "unete-slot-badge sponsor" : "unete-slot-badge";
    return '<div class="unete-slot">' +
      '<div class="unete-slot-icon">' + s.icon + '</div>' +
      '<div class="unete-slot-info">' +
        '<div class="unete-slot-title">' + s.title + '</div>' +
        '<div class="unete-slot-desc">' + s.desc + '</div>' +
      '</div>' +
      '<span class="' + bc + '">' + s.badge + '</span>' +
    '</div>';
  }).join("");
}

// ── Formulario de candidatura ─────────────────────────
function initRecruit() {
  var form = document.getElementById("recruit-form");
  var success = document.getElementById("recruit-success");
  if (!form) return;
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    var nick = document.getElementById("rf-nick").value;
    var rol  = document.getElementById("rf-rol").value;
    var pos  = document.getElementById("rf-posicion").value;
    var rank = document.getElementById("rf-rank").value;
    var disp = document.getElementById("rf-disponibilidad").value;
    var cont = document.getElementById("rf-contacto").value;
    var xtra = document.getElementById("rf-extra").value;
    var subj = encodeURIComponent("[KAIZEN] Candidatura — " + rol.toUpperCase() + " · " + nick);
    var body = encodeURIComponent(
      "NUEVA CANDIDATURA KAIZEN\n" +
      "========================\n\n" +
      "Nick:            " + nick + "\n" +
      "Rol:             " + rol  + "\n" +
      "Posicion:        " + (pos  || "—") + "\n" +
      "Peak Rank:       " + (rank || "—") + "\n" +
      "Disponibilidad:  " + disp + "\n" +
      "Contacto:        " + cont + "\n\n" +
      "Motivacion:\n"     + (xtra || "—")
    );
    window.location.href = "mailto:kaizen.esports.eu@gmail.com?subject=" + subj + "&body=" + body;
    setTimeout(function() {
      form.style.display = "none";
      if (success) success.style.display = "flex";
    }, 800);
  });
}

// ── Menú responsive ───────────────────────────────────
function toggleMenu() {
  const nav = document.getElementById("nav-mobile");
  const ham = document.getElementById("hamburger");
  if (nav && ham) { nav.classList.toggle("open"); ham.classList.toggle("active"); }
}

// ── Animaciones de entrada (reveal) ───────────────────
function observeReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal:not(.visible)").forEach(el => observer.observe(el));
}

// ── Canvas partículas (hero) ──────────────────────────
function initCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const particles = [];

  function Particle() {
    this.x       = Math.random() * canvas.width;
    this.y       = Math.random() * canvas.height;
    this.vx      = (Math.random() - 0.5) * 0.8;
    this.vy      = (Math.random() - 0.5) * 0.8 - 0.3;
    this.life    = 0;
    this.maxLife = Math.random() * 200 + 100;
    this.size    = Math.random() * 2 + 0.5;
  }

  Particle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    this.life++;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height || this.life > this.maxLife) {
      this.x    = Math.random() * canvas.width;
      this.y    = Math.random() * canvas.height;
      this.life = 0;
    }
  };

  Particle.prototype.draw = function() {
    const alpha = 1 - (this.life / this.maxLife);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(192, 0, 0, ${alpha * 0.6})`;
    ctx.fill();
  };

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });

    // Líneas entre partículas cercanas
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(192, 0, 0, ${0.04 * (1 - dist / 80)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }
  animate();
}

// ── Navbar scroll ─────────────────────────────────────
function initNavbar() {
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  });
}

// ── ARRANCA TODO ──────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {

  initNavbar();
  initCanvas();

  // Estadísticas hero con contador animado
  const jugados   = matchesData.filter(m => m.status === "win" || m.status === "loss");
  const victorias = jugados.filter(m => m.status === "win").length;
  const derrotas  = jugados.filter(m => m.status === "loss").length;
  const winRate   = jugados.length > 0 ? Math.round((victorias / jugados.length) * 100) : 0;

  function contar(elId, hasta, sufijo) {
    sufijo = sufijo || "";
    const el = document.getElementById(elId);
    if (!el) return;
    const inicio = performance.now();
    const dur = 1800;
    (function paso(ahora) {
      const t    = Math.min((ahora - inicio) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.floor(ease * hasta) + sufijo;
      if (t < 1) requestAnimationFrame(paso);
    })(inicio);
  }
  contar("rec-wins",    victorias);
  contar("rec-losses",  derrotas);
  contar("rec-wr",      winRate, "%");
  contar("rec-players", rosterData.filter(p => p.role === "jugador").length);

  const elPlayed = document.getElementById("rec-played");
  if (elPlayed) elPlayed.textContent = jugados.length;

  // Ticker automático
  const ticker = document.getElementById("ticker-inner");
  if (ticker) {
    const items = matchesData.map(m => {
      const teamName = (m.team || "kaizen").toLowerCase() === "factory" ? "FACTORY" : "KAIZEN";
      const fase = normalizeRound(m.round) ? ` [${ROUND_LABELS[normalizeRound(m.round)].toUpperCase()}]` : "";
      if (m.status === "upcoming") return `PRÓXIMO: ${teamName} vs ${m.opponent.toUpperCase()}${fase} (${m.date})`;
      if (m.status === "win")      return `✓ ${teamName} ${m.ourScore} - ${m.opponentScore} ${m.opponent.toUpperCase()}`;
      return `✗ ${teamName} ${m.ourScore} - ${m.opponentScore} ${m.opponent.toUpperCase()}`;
    });
    const text = items.join("   ///   ") + "   ///   ";
    ticker.textContent = text + text;
  }

  // Render de todas las secciones
  renderRoster();
  renderMvp();
  renderTimeline();
  initMatchTeamFilters();
  buildLeagueFilters();
  buildRoundFilters();
  renderMatches();
  renderAchievements();
  renderSponsors();
  renderUneteSlots();
  initRecruit();

  // Filtros de estado
  document.querySelectorAll("#status-filters .res-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#status-filters .res-filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeStatus = btn.getAttribute("data-status");
      renderMatches();
    });
  });

  // Copyright
  const copy = document.getElementById("footer-copy");
  if (copy) copy.textContent = `© ${new Date().getFullYear()} KAIZEN Esports · Todos los derechos reservados`;

  // Animaciones de entrada
  observeReveal();
});
