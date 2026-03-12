// ─── SVG Icon Helpers ─────────────────────────────────────────────
const icons = {
  search: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><circle cx="11" cy="11" r="8"/><path stroke-linecap="round" d="m21 21-4.35-4.35"/></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  back: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>`,
  home: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955a1.126 1.126 0 0 1 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>`,
  feedback: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.282 48.282 0 0 0 5.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"/></svg>`,
  sparkle: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"/></svg>`
};

// ─── Utilities ────────────────────────────────────────────────────
function starsHTML(rating, interactive = false) {
  let html = `<div class="${interactive ? 'stars' : 'stars-display'}">`;
  for (let i = 1; i <= 5; i++) {
    const filled = i <= rating ? "filled" : "";
    html += `<span class="star ${filled}" data-value="${i}">${icons.star}</span>`;
  }
  html += `</div>`;
  return html;
}

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) +
    " · " + d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function scoreClass(score) {
  if (score >= 80) return "safe";
  if (score >= 50) return "moderate";
  return "risky";
}

function scoreMeaning(score) {
  if (score >= 80) return "Safe";
  if (score >= 50) return "Moderate Risk";
  return "Risky";
}

// ─── Router ───────────────────────────────────────────────────────
let currentPage = "home";
let currentVehicle = null;

function navigate(page, data) {
  currentPage = page;
  if (data) currentVehicle = data;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ─── Render Engine ────────────────────────────────────────────────
function render() {
  const app = document.getElementById("app");
  let content = "";

  switch (currentPage) {
    case "home":
      content = renderHome();
      break;
    case "profile":
      content = renderProfile();
      break;
    case "feedback":
      content = renderFeedback();
      break;
  }

  app.innerHTML = content + renderBottomNav();
  attachListeners();
}

// ─── Home Screen ──────────────────────────────────────────────────
function renderHome() {
  return `
    <header class="app-header">
      <div class="logo">RideScore</div>
      <p class="tagline">Check a vehicle's safety before you ride.</p>
    </header>

    <div class="page-content">
      <div class="search-wrapper">
        <span class="search-icon">${icons.search}</span>
        <input type="text" id="searchInput" class="input-field" placeholder="e.g. TS09AB1234" maxlength="12" autocomplete="off">
      </div>

      <button class="btn btn-primary" id="btnSearch">
        ${icons.search} Search Vehicle
      </button>

      <button class="btn btn-secondary" id="btnFeedback">
        ${icons.feedback} Give Ride Feedback
      </button>

      <div class="mt-lg">
        <p class="section-title">${icons.sparkle} Trending Vehicles</p>
        <div class="stagger" id="trendingList"></div>
      </div>
    </div>
  `;
}

function renderTrendingCards() {
  // Show vehicles that have feedback
  const vehicleMap = {};
  feedbackStore.forEach(f => {
    if (!vehicleMap[f.vehicleNumber]) vehicleMap[f.vehicleNumber] = [];
    vehicleMap[f.vehicleNumber].push(f);
  });

  const container = document.getElementById("trendingList");
  if (!container) return;

  let html = "";
  Object.keys(vehicleMap).forEach(vn => {
    const feedbacks = vehicleMap[vn];
    const score = calculateSafetyScore(feedbacks);
    const cls = scoreClass(score);
    const avg = (feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length).toFixed(1);
    html += `
      <div class="card trending-card" data-vehicle="${vn}" style="cursor:pointer">
        <div class="vehicle-info">
          <span class="vehicle-number">${vn}</span>
          <span class="review-count">${feedbacks.length} reviews</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">
          <div style="display:flex;align-items:center;gap:8px">
            ${starsHTML(Math.round(parseFloat(avg)))}
            <span style="font-size:0.85rem;color:var(--text-secondary)">${avg}</span>
          </div>
          <span style="font-size:0.8rem;font-weight:700;color:var(--${cls === 'safe' ? 'green' : cls === 'moderate' ? 'yellow' : 'red'})">${score}/100</span>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;

  // Attach click handlers
  container.querySelectorAll(".trending-card").forEach(card => {
    card.addEventListener("click", () => {
      navigate("profile", card.dataset.vehicle);
    });
  });
}

// ─── Vehicle Profile Page ─────────────────────────────────────────
function renderProfile() {
  const feedbacks = getFeedbackForVehicle(currentVehicle);

  if (!feedbacks.length) {
    return `
      <header class="app-header">
        <div class="logo">RideScore</div>
      </header>
      <button class="back-btn" id="btnBack">${icons.back} Back</button>
      <div class="page-content">
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <p><strong>${currentVehicle.toUpperCase()}</strong></p>
          <p class="mt-sm">No reviews found for this vehicle.</p>
          <button class="btn btn-primary mt-lg" id="btnFirstFeedback">Be the first to review!</button>
        </div>
      </div>
    `;
  }

  const score = calculateSafetyScore(feedbacks);
  const cls = scoreClass(score);
  const indicators = getSafetyIndicators(feedbacks);
  const avg = (feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length).toFixed(1);
  const summary = generateAISummary(feedbacks);

  let indicatorHTML = "";
  Object.values(indicators).forEach(ind => {
    indicatorHTML += `
      <div class="indicator-item ${ind.color}">
        <span class="indicator-dot ${ind.color}"></span>
        <span class="indicator-text">${ind.label}</span>
        <span class="indicator-pct">${ind.pct}%</span>
      </div>
    `;
  });

  let reviewsHTML = "";
  feedbacks.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  feedbacks.forEach(f => {
    reviewsHTML += `
      <div class="review-card">
        <div class="review-top">
          ${starsHTML(f.rating)}
          <span class="review-time">${formatDate(f.timestamp)}</span>
        </div>
        ${f.comment ? `<p class="review-comment">${f.comment}</p>` : ""}
      </div>
    `;
  });

  return `
    <header class="app-header">
      <div class="logo">RideScore</div>
    </header>
    <button class="back-btn" id="btnBack">${icons.back} Back</button>

    <div class="page-content stagger">
      <!-- Score -->
      <div class="card text-center">
        <div class="vehicle-info">
          <span class="vehicle-number">${currentVehicle.toUpperCase()}</span>
          <span class="review-count">${feedbacks.length} reviews · ★ ${avg}</span>
        </div>
        <div class="mt-md">
          <div class="score-ring ${cls}">
            <span class="score-value">${score}</span>
            <span class="score-label">${scoreMeaning(score)}</span>
          </div>
        </div>
      </div>

      <!-- AI Summary -->
      <div class="card">
        <p class="section-title">${icons.sparkle} AI Summary</p>
        <div class="ai-summary">
          <span class="ai-badge">AI-Generated</span>
          <p>${summary}</p>
        </div>
      </div>

      <!-- Safety Indicators -->
      <div class="card">
        <p class="section-title">Safety Indicators</p>
        <div class="indicators-grid">
          ${indicatorHTML}
        </div>
      </div>

      <!-- Reviews -->
      <div class="card">
        <p class="section-title">Passenger Reviews</p>
        ${reviewsHTML}
      </div>

      <button class="btn btn-primary" id="btnAddReview">
        ${icons.feedback} Add Your Review
      </button>
    </div>
  `;
}

// ─── Feedback Form ────────────────────────────────────────────────
let feedbackRating = 0;

function renderFeedback() {
  const prefill = currentVehicle || "";
  feedbackRating = 0;

  return `
    <header class="app-header">
      <div class="logo">RideScore</div>
    </header>
    <button class="back-btn" id="btnBack">${icons.back} Back</button>

    <div class="page-content">
      <div class="card">
        <p class="section-title">${icons.feedback} Submit Ride Feedback</p>

        <div class="input-group">
          <label for="fbVehicle">Vehicle Number</label>
          <input type="text" id="fbVehicle" class="input-field" placeholder="e.g. TS09AB1234" value="${prefill}" maxlength="12" autocomplete="off" style="text-transform:uppercase;font-weight:600;letter-spacing:1.5px">
        </div>

        <div class="input-group">
          <label>Overall Rating</label>
          <div id="ratingStars">
            ${starsHTML(0, true)}
          </div>
        </div>

        <div>
          <label style="display:block;font-size:0.8rem;font-weight:500;color:var(--text-secondary);margin-bottom:10px;text-transform:uppercase;letter-spacing:0.5px">Safety Questions</label>

          <div class="toggle-group">
            <span class="toggle-label">Seats in good condition?</span>
            <label class="toggle-switch">
              <input type="checkbox" id="fbSeat" checked>
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div class="toggle-group">
            <span class="toggle-label">Vehicle clean?</span>
            <label class="toggle-switch">
              <input type="checkbox" id="fbClean" checked>
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div class="toggle-group">
            <span class="toggle-label">Driver behaved safely?</span>
            <label class="toggle-switch">
              <input type="checkbox" id="fbDriver" checked>
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div class="toggle-group">
            <span class="toggle-label">Valid PUC displayed?</span>
            <label class="toggle-switch">
              <input type="checkbox" id="fbPUC" checked>
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div class="input-group mt-md">
          <label for="fbComment">Comments (optional)</label>
          <textarea id="fbComment" class="input-field" placeholder="Share your ride experience..."></textarea>
        </div>

        <button class="btn btn-primary" id="btnSubmitFeedback">
          Submit Feedback
        </button>
      </div>
    </div>
  `;
}

// ─── Bottom Navigation ────────────────────────────────────────────
function renderBottomNav() {
  return `
    <nav class="bottom-nav">
      <button class="nav-item ${currentPage === 'home' ? 'active' : ''}" data-nav="home">
        ${icons.home}
        <span>Home</span>
      </button>
      <button class="nav-item ${currentPage === 'feedback' ? 'active' : ''}" data-nav="feedback">
        ${icons.feedback}
        <span>Feedback</span>
      </button>
    </nav>
  `;
}

// ─── Event Listeners ──────────────────────────────────────────────
function attachListeners() {
  // Search
  const btnSearch = document.getElementById("btnSearch");
  const searchInput = document.getElementById("searchInput");
  if (btnSearch) {
    btnSearch.addEventListener("click", () => {
      const val = searchInput.value.trim();
      if (val) navigate("profile", val);
    });
  }
  if (searchInput) {
    searchInput.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        const val = searchInput.value.trim();
        if (val) navigate("profile", val);
      }
    });
  }

  // Feedback nav
  const btnFeedback = document.getElementById("btnFeedback");
  if (btnFeedback) btnFeedback.addEventListener("click", () => navigate("feedback"));

  // Back
  const btnBack = document.getElementById("btnBack");
  if (btnBack) btnBack.addEventListener("click", () => navigate("home"));

  // First feedback button (empty state)
  const btnFirstFeedback = document.getElementById("btnFirstFeedback");
  if (btnFirstFeedback) btnFirstFeedback.addEventListener("click", () => navigate("feedback"));

  // Add review from profile
  const btnAddReview = document.getElementById("btnAddReview");
  if (btnAddReview) btnAddReview.addEventListener("click", () => navigate("feedback"));

  // Bottom nav
  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.addEventListener("click", () => navigate(btn.dataset.nav));
  });

  // Trending cards
  if (currentPage === "home") renderTrendingCards();

  // Star rating (feedback form)
  const ratingContainer = document.getElementById("ratingStars");
  if (ratingContainer) {
    ratingContainer.querySelectorAll(".star").forEach(star => {
      star.addEventListener("click", () => {
        feedbackRating = parseInt(star.dataset.value);
        ratingContainer.innerHTML = starsHTML(feedbackRating, true);
        // Re-attach
        ratingContainer.querySelectorAll(".star").forEach(s => {
          s.addEventListener("click", () => {
            feedbackRating = parseInt(s.dataset.value);
            ratingContainer.innerHTML = starsHTML(feedbackRating, true);
            attachStarListeners();
          });
        });
      });
    });
  }

  // Submit feedback
  const btnSubmit = document.getElementById("btnSubmitFeedback");
  if (btnSubmit) {
    btnSubmit.addEventListener("click", () => {
      const vehicle = document.getElementById("fbVehicle").value.trim();
      if (!vehicle) { shakeField("fbVehicle"); return; }
      if (feedbackRating === 0) { shakeField("ratingStars"); return; }

      addFeedback({
        vehicleNumber: vehicle,
        rating: feedbackRating,
        seatCondition: document.getElementById("fbSeat").checked,
        cleanliness: document.getElementById("fbClean").checked,
        driverBehaviour: document.getElementById("fbDriver").checked,
        validPUC: document.getElementById("fbPUC").checked,
        comment: document.getElementById("fbComment").value.trim()
      });

      showToast("✅ Feedback submitted successfully!");
      setTimeout(() => navigate("profile", vehicle), 1200);
    });
  }
}

function attachStarListeners() {
  const ratingContainer = document.getElementById("ratingStars");
  if (!ratingContainer) return;
  ratingContainer.querySelectorAll(".star").forEach(star => {
    star.addEventListener("click", () => {
      feedbackRating = parseInt(star.dataset.value);
      ratingContainer.innerHTML = starsHTML(feedbackRating, true);
      attachStarListeners();
    });
  });
}

// ─── Toast ────────────────────────────────────────────────────────
function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  requestAnimationFrame(() => {
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  });
}

// ─── Shake animation for validation ──────────────────────────────
function shakeField(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.transition = "transform 0.08s";
  el.style.transform = "translateX(-6px)";
  setTimeout(() => el.style.transform = "translateX(6px)", 80);
  setTimeout(() => el.style.transform = "translateX(-4px)", 160);
  setTimeout(() => el.style.transform = "translateX(4px)", 240);
  setTimeout(() => el.style.transform = "translateX(0)", 320);
}

// ─── Init ─────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  render();
});
