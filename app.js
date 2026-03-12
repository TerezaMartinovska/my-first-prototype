const today = "2026-03-12";

const activityCatalog = {
  summer: [
    { key: "road-bike", label: "Silniční kolo", category: "Sportovní aktivity", unit: "km", index: 0.8, limit: "Bez omezení", max: null },
    { key: "mtb", label: "MTB", category: "Sportovní aktivity", unit: "km", index: 1, limit: "Bez omezení", max: null },
    { key: "inline-skates", label: "Brusle", category: "Sportovní aktivity", unit: "km", index: 1, limit: "Bez omezení", max: null },
    { key: "hiking", label: "Turistika", category: "Sportovní aktivity", unit: "km", index: 1.1, limit: "Bez omezení", max: null },
    { key: "mountain-hiking", label: "Vysokohorská turistika", category: "Sportovní aktivity", unit: "km", index: 1.5, limit: "Bez omezení", max: null },
    { key: "climbing", label: "Lezení", category: "Sportovní aktivity", unit: "min", index: 0.2, limit: "Max 240 min na zápis", max: 240 },
    { key: "water-sports", label: "Vodní sporty", category: "Sportovní aktivity", unit: "min", index: 0.18, limit: "Max 240 min na zápis", max: 240 },
    { key: "run", label: "Běh", category: "Sportovní aktivity", unit: "km", index: 1.2, limit: "Bez omezení", max: null },
    { key: "swim", label: "Plavání", category: "Sportovní aktivity", unit: "km", index: 4, limit: "Bez omezení", max: null },
    { key: "team-sport", label: "Týmový sport", category: "Sportovní aktivity", unit: "min", index: 0.18, limit: "Max 180 min na zápis", max: 180 },
    { key: "low-workout", label: "Cvičení - nízká intenzita", category: "Sportovní aktivity", unit: "min", index: 0.12, limit: "Max 180 min na zápis", max: 180 },
    { key: "mid-workout", label: "Cvičení - střední intenzita", category: "Sportovní aktivity", unit: "min", index: 0.18, limit: "Max 180 min na zápis", max: 180 },
    { key: "high-workout", label: "Cvičení - vysoká intenzita", category: "Sportovní aktivity", unit: "min", index: 0.24, limit: "Max 180 min na zápis", max: 180 },
    { key: "dance", label: "Tanec", category: "Sportovní aktivity", unit: "min", index: 0.15, limit: "Max 180 min na zápis", max: 180 },
    { key: "wellness", label: "Wellness", category: "Wellness a kultura", unit: "návštěva", index: 6, limit: "1 návštěva = 6 bodů", max: 1 },
    { key: "theatre", label: "Divadlo", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 návštěva = 8 bodů", max: 1 },
    { key: "cinema", label: "Kino", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 návštěva = 8 bodů", max: 1 },
    { key: "concert", label: "Koncert", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 návštěva = 8 bodů", max: 1 },
    { key: "exhibition", label: "Výstava", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 návštěva = 8 bodů", max: 1 },
    { key: "book", label: "Kniha", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 dokončená kniha = 8 bodů", max: 1 }
  ],
  winter: [
    { key: "downhill-ski", label: "Sjezdové lyže", category: "Zimní sporty", unit: "km", index: 1.5, limit: "Bez omezení", max: null },
    { key: "cross-country", label: "Běžky", category: "Zimní sporty", unit: "km", index: 1.4, limit: "Bez omezení", max: null },
    { key: "snowboard", label: "Snowboard", category: "Zimní sporty", unit: "km", index: 1.5, limit: "Bez omezení", max: null },
    { key: "ski-tour", label: "Skialpy", category: "Zimní sporty", unit: "km", index: 1.8, limit: "Bez omezení", max: null },
    { key: "ice-skates", label: "Bruslení", category: "Zimní sporty", unit: "min", index: 0.16, limit: "Max 180 min na zápis", max: 180 },
    { key: "winter-hiking", label: "Zimní turistika", category: "Zimní sporty", unit: "km", index: 1.2, limit: "Bez omezení", max: null },
    { key: "low-workout", label: "Cvičení - nízká intenzita", category: "Cvičení a regenerace", unit: "min", index: 0.12, limit: "Max 180 min na zápis", max: 180 },
    { key: "mid-workout", label: "Cvičení - střední intenzita", category: "Cvičení a regenerace", unit: "min", index: 0.18, limit: "Max 180 min na zápis", max: 180 },
    { key: "high-workout", label: "Cvičení - vysoká intenzita", category: "Cvičení a regenerace", unit: "min", index: 0.24, limit: "Max 180 min na zápis", max: 180 },
    { key: "wellness", label: "Wellness", category: "Wellness a kultura", unit: "návštěva", index: 6, limit: "1 návštěva = 6 bodů", max: 1 },
    { key: "theatre", label: "Divadlo", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 návštěva = 8 bodů", max: 1 },
    { key: "cinema", label: "Kino", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 návštěva = 8 bodů", max: 1 },
    { key: "concert", label: "Koncert", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 návštěva = 8 bodů", max: 1 },
    { key: "exhibition", label: "Výstava", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 návštěva = 8 bodů", max: 1 },
    { key: "book", label: "Kniha", category: "Wellness a kultura", unit: "návštěva", index: 8, limit: "1 dokončená kniha = 8 bodů", max: 1 },
    { key: "cold-water", label: "Otužování", category: "Wellness a kultura", unit: "vstup", index: 4, limit: "1 vstup = 4 body", max: 1 }
  ]
};

const state = {
  sessionUserId: null,
  selectedChallengeId: "summer-2026",
  currentView: "overview",
  personalGoals: {
    "u2:summer-2026": { targetPoints: 80, note: "Chci se dostat do top 2 a držet tempo každý týden." }
  },
  users: [
    { id: "u1", name: "Tereza Martinovská", role: "participant", avatar: "TM", color: "#0f766e" },
    { id: "u2", name: "Petr Novák", role: "participant", avatar: "PN", color: "#2563eb" },
    { id: "u3", name: "Jana Králová", role: "admin", avatar: "JK", color: "#b45309" }
  ],
  challenges: [
    {
      id: "summer-2026",
      title: "Letní výzva 2026",
      type: "summer",
      state: "active",
      start: "2026-03-01",
      end: "2026-04-15",
      rules: "Aktivity lze zapisovat pouze v rámci trvání výzvy. Nepovolené aktivity nejsou dostupné.",
      participantIds: ["u2", "u3"]
    },
    {
      id: "winter-2025",
      title: "Zimní výzva 2025",
      type: "winter",
      state: "archived",
      start: "2025-01-10",
      end: "2025-02-28",
      rules: "Historická výzva je pouze pro čtení.",
      participantIds: ["u1", "u2", "u3"]
    }
  ],
  activities: [
    {
      id: "a1",
      challengeId: "summer-2026",
      userId: "u2",
      type: "run",
      value: 8,
      date: "2026-03-08",
      createdAt: "2026-03-08 18:10",
      createdBy: "u2"
    },
    {
      id: "a2",
      challengeId: "summer-2026",
      userId: "u3",
      type: "team-sport",
      value: 90,
      date: "2026-03-09",
      createdAt: "2026-03-09 20:10",
      createdBy: "u3"
    },
    {
      id: "a3",
      challengeId: "winter-2025",
      userId: "u1",
      type: "ski",
      value: 12,
      date: "2025-02-01",
      createdAt: "2025-02-01 16:40",
      createdBy: "u1"
    },
    {
      id: "a4",
      challengeId: "winter-2025",
      userId: "u2",
      type: "wellness",
      value: 1,
      date: "2025-02-10",
      createdAt: "2025-02-10 19:10",
      createdBy: "u3"
    }
  ],
  auditLog: [
    {
      id: "l1",
      challengeId: "summer-2026",
      actorId: "u3",
      message: "Admin upravil katalog aktivit pro letní výzvu",
      createdAt: "2026-03-01 09:00"
    },
    {
      id: "l2",
      challengeId: "winter-2025",
      actorId: "u3",
      message: "Historická data byla importována a uzamčena",
      createdAt: "2025-03-01 10:30"
    }
  ]
};

const authView = document.querySelector("#authView");
const appView = document.querySelector("#appView");
const sessionPanel = document.querySelector("#sessionPanel");
const viewTabs = document.querySelector("#viewTabs");
const overviewPage = document.querySelector("#overviewPage");
const personalPage = document.querySelector("#personalPage");
const challengeList = document.querySelector("#challengeList");
const challengeDetail = document.querySelector("#challengeDetail");
const leaderboard = document.querySelector("#leaderboard");
const recentActivities = document.querySelector("#recentActivities");
const auditLog = document.querySelector("#auditLog");

function getUser(userId) {
  return state.users.find((user) => user.id === userId);
}

function getChallenge(challengeId) {
  return state.challenges.find((challenge) => challenge.id === challengeId);
}

function getCatalog(challenge) {
  return activityCatalog[challenge.type];
}

function getActivityConfig(challenge, activityType) {
  return getCatalog(challenge).find((item) => item.key === activityType);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("cs-CZ", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(dateString));
}

function daysRemaining(endDate) {
  const end = new Date(endDate);
  const current = new Date(today);
  const diff = Math.ceil((end - current) / (1000 * 60 * 60 * 24));
  return diff < 0 ? 0 : diff;
}

function calculatePoints(challenge, activity) {
  const config = getActivityConfig(challenge, activity.type);
  return Math.round(activity.value * config.index * 10) / 10;
}

function isParticipant(challengeId, userId) {
  return getChallenge(challengeId).participantIds.includes(userId);
}

function getChallengeActivities(challengeId) {
  return state.activities.filter((activity) => activity.challengeId === challengeId);
}

function getLeaderboard(challengeId) {
  const challenge = getChallenge(challengeId);
  return challenge.participantIds
    .map((userId) => {
      const user = getUser(userId);
      const points = getChallengeActivities(challengeId)
        .filter((activity) => activity.userId === userId)
        .reduce((sum, activity) => sum + calculatePoints(challenge, activity), 0);

      return { user, points: Math.round(points * 10) / 10 };
    })
    .sort((a, b) => b.points - a.points);
}

function getUserChallengeActivities(challengeId, userId) {
  return getChallengeActivities(challengeId).filter((activity) => activity.userId === userId);
}

function createBadge(label, variant = "") {
  return `<span class="badge ${variant}">${label}</span>`;
}

function getStateLabel(challengeState) {
  return challengeState === "active" ? "Aktivní" : "Archiv";
}

function getUnitLabel(unit) {
  if (unit === "km") return "km";
  if (unit === "min") return "min";
  if (unit === "návštěva") return "počet návštěv";
  if (unit === "vstup") return "počet vstupů";
  return unit;
}

function getActivityEmoji(activityKey) {
  const emojiMap = {
    "road-bike": "🚴",
    mtb: "🚵",
    "inline-skates": "🛼",
    hiking: "🥾",
    "mountain-hiking": "⛰️",
    climbing: "🧗",
    "water-sports": "🌊",
    run: "🏃",
    swim: "🏊",
    "team-sport": "🏅",
    "low-workout": "🧘",
    "mid-workout": "💪",
    "high-workout": "🔥",
    dance: "💃",
    wellness: "🧖",
    theatre: "🎭",
    cinema: "🎬",
    concert: "🎵",
    exhibition: "🖼️",
    book: "📚",
    "downhill-ski": "🎿",
    "cross-country": "🎿",
    snowboard: "🏂",
    "ski-tour": "🏔️",
    "ice-skates": "⛸️",
    "winter-hiking": "❄️",
    "cold-water": "🥶"
  };

  return emojiMap[activityKey] || "";
}

function getActivityEmoji(activityKey) {
  const emojiMap = {
    "road-bike": "🚴",
    mtb: "🚵",
    "inline-skates": "🛼",
    hiking: "🥾",
    "mountain-hiking": "⛰️",
    climbing: "🧗",
    "water-sports": "🌊",
    run: "🏃",
    swim: "🏊",
    "team-sport": "🏅",
    "low-workout": "🧘",
    "mid-workout": "💪",
    "high-workout": "🔥",
    dance: "💃",
    wellness: "🧖",
    theatre: "🎭",
    cinema: "🎬",
    concert: "🎵",
    exhibition: "🖼️",
    book: "📚",
    "downhill-ski": "🎿",
    "cross-country": "🎿",
    snowboard: "🏂",
    "ski-tour": "🏔️",
    "ice-skates": "⛸️",
    "winter-hiking": "❄️",
    "cold-water": "🥶"
  };

  return emojiMap[activityKey] || "";
}

function groupCatalogItems(challenge) {
  return getCatalog(challenge).reduce((groups, item) => {
    if (!groups[item.category]) {
      groups[item.category] = [];
    }
    groups[item.category].push(item);
    return groups;
  }, {});
}

function getPersonalGoalKey(userId, challengeId) {
  return `${userId}:${challengeId}`;
}

function getPersonalGoal(userId, challengeId) {
  return state.personalGoals[getPersonalGoalKey(userId, challengeId)] ?? null;
}

function getMedalForRank(rank) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return "";
}

function renderViewTabs() {
  if (!state.sessionUserId) {
    viewTabs.innerHTML = "";
    return;
  }

  const challenge = getChallenge(state.selectedChallengeId);
  const canAccessPersonalDashboard = isParticipant(challenge.id, state.sessionUserId);
  const tabs = [
    { id: "overview", label: "Přehled výzvy" },
    ...(canAccessPersonalDashboard ? [{ id: "personal", label: "Můj dashboard" }] : [])
  ];

  if (!canAccessPersonalDashboard && state.currentView === "personal") {
    state.currentView = "overview";
  }

  viewTabs.innerHTML = tabs
    .map(
      (tab) =>
        `<button class="tab-button ${state.currentView === tab.id ? "active" : "secondary"}" data-view="${tab.id}">${tab.label}</button>`
    )
    .join("");

  viewTabs.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentView = button.dataset.view;
      render();
    });
  });
}

function renderAuth() {
  if (state.sessionUserId) {
    authView.innerHTML = "";
    appView.classList.remove("hidden");
    return;
  }

  appView.classList.add("hidden");
  authView.innerHTML = `
    <div class="auth-card">
      <p class="eyebrow">Krok 0</p>
      <h2>Sign in with Slack</h2>
      <p class="muted">Prototyp používá simulované firemní přihlášení do jednoho Slack workspace.</p>
      <form id="loginForm">
        <label>
          Uživatel
          <select name="userId">
            ${state.users
              .map((user) => `<option value="${user.id}">${user.name} (${user.role})</option>`)
              .join("")}
          </select>
        </label>
        <button type="submit">Přihlásit přes Slack</button>
      </form>
    </div>
  `;

  document.querySelector("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.sessionUserId = new FormData(event.currentTarget).get("userId");
    render();
  });
}

function renderSession() {
  if (!state.sessionUserId) {
    sessionPanel.innerHTML = "";
    return;
  }

  const user = getUser(state.sessionUserId);
  sessionPanel.innerHTML = `
    <div class="score-card">
      <div class="inline-row">
        <span class="avatar" style="background:${user.color}">${user.avatar}</span>
        <div>
          <p><strong>${user.name}</strong></p>
          <p class="muted">${user.role === "admin" ? "Administrátor" : "Účastník"}</p>
        </div>
      </div>
      <div class="button-row">
        <button class="secondary" id="logoutButton">Odhlásit</button>
      </div>
    </div>
  `;

  document.querySelector("#logoutButton").addEventListener("click", () => {
    state.sessionUserId = null;
    state.currentView = "overview";
    render();
  });
}

function renderChallengeList() {
  const activeChallenges = state.challenges.filter((challenge) => challenge.state === "active");
  const archivedChallenges = state.challenges.filter((challenge) => challenge.state !== "active");

  const challengeCard = (challenge, featured = false) => {
      const selected = challenge.id === state.selectedChallengeId;
      const activeClass = challenge.state === "active" ? "active" : "archived";
      const remaining = challenge.state === "active" ? `${daysRemaining(challenge.end)} dní zbývá` : "Archiv pouze pro čtení";
      const typeBadgeClass = challenge.type === "summer" ? "summer" : "winter";
      const typeBadgeLabel = challenge.type === "summer" ? "Letní výzva" : "Zimní výzva";
      return `
        <button class="challenge-card ${activeClass} ${featured ? "featured" : ""}" data-challenge-id="${challenge.id}">
          <div class="badge-row">
            ${createBadge(typeBadgeLabel, typeBadgeClass)}
            ${createBadge(getStateLabel(challenge.state), challenge.state === "active" ? "" : "warning")}
          </div>
          <h3>${challenge.title}</h3>
          <p class="muted">${formatDate(challenge.start)} - ${formatDate(challenge.end)}</p>
          <p>${remaining}</p>
          <p class="muted">${selected ? "Právě zobrazeno" : "Otevře detail výzvy"}</p>
        </button>
      `;
    };

  challengeList.innerHTML = `
    <section class="challenge-section challenge-section-primary">
      <div class="section-heading compact">
        <div>
          <p class="eyebrow">Aktuální</p>
          <h3>Právě probíhající výzva</h3>
        </div>
        <p class="muted">Tohle je hlavní místo pro zapojení a zapisování aktivit.</p>
      </div>
      <div class="challenge-featured-grid">
        ${activeChallenges.map((challenge) => challengeCard(challenge, true)).join("")}
      </div>
    </section>

    <section class="challenge-section challenge-section-archive">
      <div class="section-heading compact">
        <div>
          <p class="eyebrow">Historie</p>
          <h3>Archiv výzev</h3>
        </div>
        <p class="muted">Starší výzvy jsou pouze pro čtení.</p>
      </div>
      <div class="archive-shell">
        <div class="challenge-grid challenge-grid-archive">
        ${
          archivedChallenges.length
            ? archivedChallenges.map((challenge) => challengeCard(challenge)).join("")
            : `<div class="empty-state">Zatím tu není žádná historická výzva.</div>`
        }
        </div>
      </div>
    </section>
  `;

  challengeList.querySelectorAll("[data-challenge-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedChallengeId = button.dataset.challengeId;
      render();
    });
  });
}

function renderChallengeDetail() {
  const challenge = getChallenge(state.selectedChallengeId);
  const currentUser = getUser(state.sessionUserId);
  const joined = isParticipant(challenge.id, currentUser.id);
  const showJoinDecision = challenge.state === "active" && !joined;
  const scoringRules = getCatalog(challenge)
    .map(
      (item) => `
        <p><strong>${getActivityEmoji(item.key)} ${item.label}</strong>: zadává se v jednotce ${item.unit} a počítá se s indexem ${item.index}.</p>
      `
    )
    .join("");
  const catalogGroups = groupCatalogItems(challenge);
  challengeDetail.innerHTML = `
    <div class="hero-banner">
      <div class="badge-row">
        ${createBadge(challenge.state === "active" ? "Aktuální výzva" : "Historická výzva")}
        ${createBadge(joined ? "Přihlášen do výzvy" : "Jen náhled", joined ? "" : "warning")}
      </div>
      <h2>${challenge.title}</h2>
      <p class="muted">${challenge.rules}</p>
      <div class="hero-stats">
        <div class="hero-stat">
          <span class="hero-stat-label">Období</span>
          <strong>${formatDate(challenge.start)} - ${formatDate(challenge.end)}</strong>
        </div>
        <div class="hero-stat">
          <span class="hero-stat-label">Stav</span>
          <strong>${getStateLabel(challenge.state)}</strong>
        </div>
        <div class="hero-stat">
          <span class="hero-stat-label">Účastníci</span>
          <strong>${challenge.participantIds.length}</strong>
        </div>
      </div>
    </div>

    ${
      showJoinDecision
        ? `
          <div class="join-decision-card">
            <div>
              <p class="eyebrow">Další krok</p>
              <h3>Chceš se do této výzvy zapojit?</h3>
              <p class="muted">
                Když se přihlásíš jako účastník, odemkne se ti osobní dashboard, vlastní cíle a zápis aktivit.
                Pokud zatím nechceš soutěžit, můžeš pokračovat jen v režimu nahlížení.
              </p>
            </div>
            <div class="button-row">
              <button id="joinChallengeButton">Zapojit se do výzvy</button>
              <button class="secondary" id="stayViewerButton">Zůstat jen u přehledu</button>
            </div>
          </div>
        `
        : ""
    }

    <div class="detail-grid">
      <div class="stack">
        <div class="score-card score-card-soft">
          <h3>Detail výzvy</h3>
          <div class="stat-row"><span>Start</span><strong>${formatDate(challenge.start)}</strong></div>
          <div class="stat-row"><span>Konec</span><strong>${formatDate(challenge.end)}</strong></div>
          <div class="stat-row"><span>Stav</span><strong>${getStateLabel(challenge.state)}</strong></div>
          <div class="stat-row"><span>Účastníci</span><strong>${challenge.participantIds.length}</strong></div>
        </div>

        <div class="rule-box activity-catalog">
          <h3>Katalog aktivit</h3>
          <div class="catalog-groups">
          ${Object.entries(catalogGroups)
            .map(
              ([category, items]) => `
                <div class="catalog-group">
                  <div class="catalog-group-header">
                    <h4>${category}</h4>
                    <span class="muted">${items.length} aktivit</span>
                  </div>
                  <div class="catalog-cards">
                    ${items
                      .map(
                        (item) => `
                          <div class="catalog-card">
                            <div class="catalog-card-top">
                              <p><strong>${getActivityEmoji(item.key)} ${item.label}</strong></p>
                              <span class="catalog-unit">${getUnitLabel(item.unit)}</span>
                            </div>
                            <span class="catalog-limit">${item.limit}</span>
                          </div>
                        `
                      )
                      .join("")}
                  </div>
                </div>
              `
            )
            .join("")}
          </div>
        </div>
      </div>

    </div>

    <div class="rule-box rule-box-text">
      <h3>Obecná pravidla</h3>
      <div class="rules-copy">
        <p>Aktuální výzva je hlavní pracovní plocha pro zapojení účastníků a zapisování aktivit. Archiv slouží jen pro zpětné nahlížení.</p>
        <p>Aktivitu lze zapsat pouze v době trvání aktivní výzvy. Historické výzvy jsou pouze pro čtení a výsledky v nich zůstávají uzamčené.</p>
        <p>Body se počítají jako zadaná hodnota násobená indexem dané aktivity. U každého zápisu proto vždy vidíš i vysvětlení výpočtu.</p>
        ${scoringRules}
      </div>
    </div>
  `;

  bindPersonalActions();
}

function renderRecentActivities() {
  const challenge = getChallenge(state.selectedChallengeId);
  const items = getChallengeActivities(challenge.id)
    .sort((a, b) => new Date(`${b.date}T00:00:00`) - new Date(`${a.date}T00:00:00`))
    .slice(0, 5)
    .map((activity) => {
      const user = getUser(activity.userId);
      const config = getActivityConfig(challenge, activity.type);
      const points = calculatePoints(challenge, activity);
      return `
        <div class="activity-row activity-row-compact">
          <div>
            <p><strong>${user.name}</strong> · ${getActivityEmoji(activity.type)} ${config.label}</p>
            <p class="explanation">${activity.value} ${config.unit} · ${formatDate(activity.date)}</p>
          </div>
          <span class="points">${points} b</span>
        </div>
      `;
    })
    .join("");

  recentActivities.innerHTML = items || `<div class="empty-state">Zatím neexistuje žádný zápis.</div>`;
}

function renderPersonalPage() {
  const challenge = getChallenge(state.selectedChallengeId);
  const currentUser = getUser(state.sessionUserId);
  const joined = isParticipant(challenge.id, currentUser.id);
  const leaderboardRows = getLeaderboard(challenge.id);
  const personalRank = leaderboardRows.findIndex((entry) => entry.user.id === currentUser.id) + 1;
  const personalPoints = leaderboardRows.find((entry) => entry.user.id === currentUser.id)?.points ?? 0;
  const personalMedal = getMedalForRank(personalRank);
  const personalGoal = getPersonalGoal(currentUser.id, challenge.id);
  const goalProgress = personalGoal ? Math.min((personalPoints / personalGoal.targetPoints) * 100, 100) : 0;
  const userActivities = getUserChallengeActivities(challenge.id, currentUser.id)
    .sort((a, b) => new Date(`${b.date}T00:00:00`) - new Date(`${a.date}T00:00:00`));
  const chartMax = Math.max(...leaderboardRows.map((entry) => entry.points), 1);

  const personalActivityItems = userActivities
    .map((activity) => {
      const config = getActivityConfig(challenge, activity.type);
      const points = calculatePoints(challenge, activity);
      return `
        <div class="activity-row personal-activity-row">
          <div>
            <p><strong>${getActivityEmoji(activity.type)} ${config.label}</strong></p>
            <p class="explanation">${activity.value} ${config.unit} · ${formatDate(activity.date)}</p>
          </div>
          <span class="points">${points} b</span>
        </div>
      `;
    })
    .join("");

  personalPage.innerHTML = `
    <section class="dashboard-page">
      <div class="dashboard-hero">
        <div class="personal-card-header">
          <div class="inline-row">
            <span class="avatar avatar-large" style="background:${currentUser.color}">${currentUser.avatar}</span>
            <div>
              <p class="eyebrow">Můj dashboard</p>
              <h2>${currentUser.name}</h2>
              <p class="muted">Osobní přehled pro ${challenge.title}</p>
            </div>
          </div>
          <div class="badge-row">
            ${createBadge(challenge.title, challenge.type === "summer" ? "summer" : "winter")}
            ${createBadge(joined ? "Aktivní účastník" : "Pouze sleduje", joined ? "" : "warning")}
          </div>
        </div>

        <div class="dashboard-stats">
          <div class="dashboard-stat dashboard-stat-primary">
            <span class="personal-stat-label">Moje body</span>
            <strong>${personalPoints} b</strong>
          </div>
          <div class="dashboard-stat">
            <span class="personal-stat-label">Pořadí</span>
            <strong>${personalRank ? `${personalMedal} #${personalRank}`.trim() : "-"}</strong>
          </div>
          <div class="dashboard-stat">
            <span class="personal-stat-label">Moje zápisy</span>
            <strong>${userActivities.length}</strong>
          </div>
          <div class="dashboard-stat">
            <span class="personal-stat-label">Konec výzvy</span>
            <strong>${formatDate(challenge.end)}</strong>
          </div>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="score-card personal-card goal-panel">
          <h3>Moje osobní výzva</h3>
          <div class="goal-card">
            ${
              personalGoal
                ? `
                  <div class="goal-summary">
                    <div>
                      <p><strong>Cíl: ${personalGoal.targetPoints} bodů</strong></p>
                      <p class="explanation">${personalGoal.note || "Bez doplňující poznámky."}</p>
                    </div>
                    <span class="badge">${Math.round(goalProgress)} % splněno</span>
                  </div>
                  <div class="goal-progress-track">
                    <div class="goal-progress-bar" style="width:${goalProgress}%"></div>
                  </div>
                  <p class="explanation">Aktuálně máš ${personalPoints} bodů z cílových ${personalGoal.targetPoints} bodů.</p>
                `
                : `<div class="empty-state">Zatím nemáš nastavenou osobní výzvu pro tuto soutěž.</div>`
            }

            <form id="personalGoalForm">
              <label>
                Můj cílový počet bodů
                <input type="number" name="targetPoints" min="1" step="1" value="${personalGoal?.targetPoints ?? 60}" required />
              </label>
              <label>
                Moje poznámka k cíli
                <input type="text" name="note" value="${personalGoal?.note ?? ""}" placeholder="Např. dostat se do top 3" />
              </label>
              <button type="submit">Uložit osobní výzvu</button>
            </form>
          </div>
        </div>

        <div class="score-card personal-card activity-panel">
          <h3>Moje zadání do výzvy</h3>
          ${
            challenge.state !== "active"
              ? `<div class="empty-state">Archiv je pouze pro čtení. Do historické výzvy už nelze nic přidat.</div>`
              : !joined
                ? `
                  <div class="empty-state">Nejprve se přihlas do aktivní výzvy. Potom se ti zpřístupní osobní formulář pro zápis aktivit.</div>
                  <div class="button-row">
                    <button id="joinChallengeButton">Přihlásit se do výzvy</button>
                  </div>
                `
                : `
                  <form id="activityForm">
                    <label>
                      Datum aktivity
                      <input type="date" name="date" min="${challenge.start}" max="${challenge.end}" value="${today}" required />
                    </label>
                    <label>
                      Typ aktivity
                      <select name="type" id="activityTypeSelect">
                        ${getCatalog(challenge)
                          .map(
                            (item) =>
                              `<option value="${item.key}" data-unit-label="${getUnitLabel(item.unit)}">${getActivityEmoji(item.key)} ${item.label} (${getUnitLabel(item.unit)})</option>`
                          )
                          .join("")}
                      </select>
                    </label>
                    <label id="activityValueLabel">
                      Hodnota (${getUnitLabel(getCatalog(challenge)[0].unit)})
                      <input type="number" step="0.1" min="0.1" name="value" value="5" required />
                    </label>
                    <button type="submit">Uložit aktivitu</button>
                  </form>
                `
          }
        </div>

        <div class="score-card chart-panel">
          <h3>Jak si vedeš vůči ostatním</h3>
          <div class="chart-list">
            ${leaderboardRows
              .map((entry) => {
                const isCurrentUser = entry.user.id === currentUser.id;
                return `
                  <div class="chart-row ${isCurrentUser ? "current-user" : ""}">
                    <div class="chart-label">
                      <span class="avatar" style="background:${entry.user.color}">${entry.user.avatar}</span>
                      <div>
                        <p><strong>${entry.user.name}</strong></p>
                        <p class="explanation">${entry.points} bodů</p>
                      </div>
                    </div>
                    <div class="chart-bar-track">
                      <div class="chart-bar" style="width:${(entry.points / chartMax) * 100}%"></div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="score-card dashboard-wide records-panel">
          <h3>Moje zápisy</h3>
          ${
            personalActivityItems ||
            `<div class="empty-state">Zatím tu nemáš žádný vlastní zápis pro tuto výzvu.</div>`
          }
        </div>
      </div>
    </section>
  `;

  bindPersonalActions();
}

function bindPersonalActions() {
  const challenge = getChallenge(state.selectedChallengeId);
  const currentUser = getUser(state.sessionUserId);
  const joinButton = document.querySelector("#joinChallengeButton");
  if (joinButton) {
    joinButton.addEventListener("click", () => {
      challenge.participantIds.push(currentUser.id);
      state.auditLog.unshift({
        id: crypto.randomUUID(),
        challengeId: challenge.id,
        actorId: currentUser.id,
        message: `${currentUser.name} se připojil(a) do aktivní výzvy`,
        createdAt: `${today} 12:00`
      });
      render();
    });
  }

  const stayViewerButton = document.querySelector("#stayViewerButton");
  if (stayViewerButton) {
    stayViewerButton.addEventListener("click", () => {
      document.querySelector("#challengeDetail")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const activityForm = document.querySelector("#activityForm");
  if (activityForm) {
    const activityTypeSelect = document.querySelector("#activityTypeSelect");
    const activityValueLabel = document.querySelector("#activityValueLabel");

    const syncValueLabel = () => {
      const selectedOption = activityTypeSelect.options[activityTypeSelect.selectedIndex];
      activityValueLabel.childNodes[0].textContent = `Hodnota (${selectedOption.dataset.unitLabel})`;
    };

    activityTypeSelect.addEventListener("change", syncValueLabel);
    syncValueLabel();

    activityForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const type = formData.get("type");
      const value = Number(formData.get("value"));
      const date = formData.get("date");
      const config = getActivityConfig(challenge, type);

      if (date < challenge.start || date > challenge.end) {
        window.alert("Datum musí být v rámci trvání výzvy.");
        return;
      }

      if (config.max && value > config.max) {
        window.alert(`Pro aktivitu ${config.label} je maximální hodnota ${config.max} ${config.unit}.`);
        return;
      }

      const activity = {
        id: crypto.randomUUID(),
        challengeId: challenge.id,
        userId: currentUser.id,
        type,
        value,
        date,
        createdAt: `${today} 12:00`,
        createdBy: currentUser.id
      };

      const points = calculatePoints(challenge, activity);
      state.activities.unshift(activity);
      state.auditLog.unshift({
        id: crypto.randomUUID(),
        challengeId: challenge.id,
        actorId: currentUser.id,
        message: `${currentUser.name} zapsal(a) ${config.label}: ${value} ${config.unit} = ${points} bodů`,
        createdAt: `${today} 12:00`
      });

      render();
    });
  }

  const personalGoalForm = document.querySelector("#personalGoalForm");
  if (personalGoalForm) {
    personalGoalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const targetPoints = Number(formData.get("targetPoints"));
      const note = String(formData.get("note") || "").trim();

      state.personalGoals[getPersonalGoalKey(currentUser.id, challenge.id)] = {
        targetPoints,
        note
      };

      state.auditLog.unshift({
        id: crypto.randomUUID(),
        challengeId: challenge.id,
        actorId: currentUser.id,
        message: `${currentUser.name} si nastavil(a) osobní výzvu na ${targetPoints} bodů`,
        createdAt: `${today} 12:00`
      });

      render();
    });
  }
}

function renderLeaderboard() {
  const rows = getLeaderboard(state.selectedChallengeId);

  leaderboard.innerHTML = rows.length
    ? rows
        .map(
          (entry, index) => `
            <div class="leaderboard-row">
              <div class="leaderboard-main">
                <span class="leaderboard-rank">${getMedalForRank(index + 1) || `#${index + 1}`}</span>
                <span class="avatar" style="background:${entry.user.color}">${entry.user.avatar}</span>
                <div>
                  <p><strong>${entry.user.name}</strong></p>
                  <p class="muted">${entry.user.role === "admin" ? "Administrátor" : "Účastník"}</p>
                </div>
              </div>
              <span class="points">${entry.points} b</span>
            </div>
          `
        )
        .join("")
    : `<div class="empty-state">Ve výzvě zatím nejsou žádní účastníci.</div>`;
}

function renderAuditLog() {
  const selectedChallengeAudit = state.auditLog
    .filter((entry) => entry.challengeId === state.selectedChallengeId)
    .slice(0, 8);

  auditLog.innerHTML = selectedChallengeAudit.length
    ? selectedChallengeAudit
        .map((entry) => {
          const actor = getUser(entry.actorId);
          return `
            <div class="log-row">
              <div class="log-main">
                <span class="avatar" style="background:${actor.color}">${actor.avatar}</span>
                <div>
                  <p><strong>${actor.name}</strong></p>
                  <p class="explanation">${entry.message}</p>
                </div>
              </div>
              <span class="muted">${entry.createdAt}</span>
            </div>
          `;
        })
        .join("")
    : `<div class="empty-state">Pro tuto výzvu zatím není auditní záznam.</div>`;
}

function render() {
  renderAuth();
  renderSession();
  renderViewTabs();

  if (!state.sessionUserId) {
    return;
  }

  const canAccessPersonalDashboard = isParticipant(state.selectedChallengeId, state.sessionUserId);
  const isOverview = state.currentView === "overview";
  overviewPage.classList.toggle("hidden", !isOverview);
  personalPage.classList.toggle("hidden", isOverview || !canAccessPersonalDashboard);
  document.querySelector(".panel-side").classList.toggle("hidden", !isOverview);
  document.querySelector(".panel-main").classList.toggle("panel-main-full", !isOverview);

  if (isOverview) {
    renderChallengeList();
    renderChallengeDetail();
    renderLeaderboard();
    renderRecentActivities();
    renderAuditLog();
  } else if (canAccessPersonalDashboard) {
    renderPersonalPage();
  }
}

render();
