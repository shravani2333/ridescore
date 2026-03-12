// ─── Mock Data Store ─────────────────────────────────────────────
const feedbackStore = [
  {
    vehicleNumber: "TS09AB1234",
    rating: 4,
    seatCondition: true,
    cleanliness: true,
    driverBehaviour: true,
    validPUC: true,
    comment: "Smooth ride, driver was courteous and drove safely. Interior was very clean.",
    timestamp: "2026-03-10T09:15:00"
  },
  {
    vehicleNumber: "TS09AB1234",
    rating: 5,
    seatCondition: true,
    cleanliness: true,
    driverBehaviour: true,
    validPUC: true,
    comment: "One of the best auto rides I've had. Well-maintained vehicle.",
    timestamp: "2026-03-09T14:30:00"
  },
  {
    vehicleNumber: "TS09AB1234",
    rating: 3,
    seatCondition: false,
    cleanliness: true,
    driverBehaviour: true,
    validPUC: false,
    comment: "Decent ride but the seats were a bit worn out and PUC sticker was missing.",
    timestamp: "2026-03-08T18:45:00"
  },
  {
    vehicleNumber: "TS09AB1234",
    rating: 4,
    seatCondition: true,
    cleanliness: false,
    driverBehaviour: true,
    validPUC: true,
    comment: "Good driver but could improve cleanliness a little.",
    timestamp: "2026-03-07T11:00:00"
  },
  {
    vehicleNumber: "KA01CD5678",
    rating: 2,
    seatCondition: false,
    cleanliness: false,
    driverBehaviour: false,
    validPUC: false,
    comment: "Very rash driving, vehicle was dirty and felt unsafe. Would not ride again.",
    timestamp: "2026-03-11T07:20:00"
  },
  {
    vehicleNumber: "KA01CD5678",
    rating: 1,
    seatCondition: false,
    cleanliness: false,
    driverBehaviour: false,
    validPUC: false,
    comment: "Terrible experience. Driver was on the phone while driving.",
    timestamp: "2026-03-10T16:50:00"
  },
  {
    vehicleNumber: "KA01CD5678",
    rating: 3,
    seatCondition: true,
    cleanliness: false,
    driverBehaviour: false,
    validPUC: true,
    comment: "Average ride, driver was a bit reckless at turns.",
    timestamp: "2026-03-09T20:10:00"
  },
  {
    vehicleNumber: "MH12EF9012",
    rating: 5,
    seatCondition: true,
    cleanliness: true,
    driverBehaviour: true,
    validPUC: true,
    comment: "Excellent cab ride. 10/10 would recommend. Very professional driver.",
    timestamp: "2026-03-11T10:00:00"
  },
  {
    vehicleNumber: "MH12EF9012",
    rating: 4,
    seatCondition: true,
    cleanliness: true,
    driverBehaviour: true,
    validPUC: true,
    comment: "Clean vehicle, polite driver. Took the best route.",
    timestamp: "2026-03-10T08:30:00"
  },
  {
    vehicleNumber: "MH12EF9012",
    rating: 5,
    seatCondition: true,
    cleanliness: true,
    driverBehaviour: true,
    validPUC: true,
    comment: "Perfect ride, nothing to complain about!",
    timestamp: "2026-03-08T12:15:00"
  }
];

// ─── Data Access Functions ───────────────────────────────────────
function getFeedbackForVehicle(vehicleNumber) {
  const upper = vehicleNumber.toUpperCase().replace(/\s/g, "");
  return feedbackStore.filter(f => f.vehicleNumber === upper);
}

function addFeedback(entry) {
  entry.vehicleNumber = entry.vehicleNumber.toUpperCase().replace(/\s/g, "");
  entry.timestamp = new Date().toISOString();
  feedbackStore.unshift(entry);
}

// ─── Safety Score Calculation ────────────────────────────────────
// Average star rating contributes 60%, safety questions contribute 40%
function calculateSafetyScore(feedbacks) {
  if (!feedbacks.length) return null;

  const avgRating = feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length;
  const ratingComponent = (avgRating / 5) * 60;

  let totalYes = 0;
  let totalQuestions = 0;
  feedbacks.forEach(f => {
    [f.seatCondition, f.cleanliness, f.driverBehaviour, f.validPUC].forEach(v => {
      totalQuestions++;
      if (v) totalYes++;
    });
  });
  const questionComponent = (totalYes / totalQuestions) * 40;

  return Math.round(ratingComponent + questionComponent);
}

// ─── Safety Indicators ──────────────────────────────────────────
function getSafetyIndicators(feedbacks) {
  if (!feedbacks.length) return null;
  const n = feedbacks.length;
  const pct = key => Math.round((feedbacks.filter(f => f[key]).length / n) * 100);

  const indicator = p => (p >= 75 ? "green" : p >= 40 ? "yellow" : "red");
  const avgRating = feedbacks.reduce((s, f) => s + f.rating, 0) / n;

  return {
    seatCondition:   { pct: pct("seatCondition"),   color: indicator(pct("seatCondition")),   label: "Seat Condition" },
    cleanliness:     { pct: pct("cleanliness"),      color: indicator(pct("cleanliness")),     label: "Cleanliness" },
    driverBehaviour: { pct: pct("driverBehaviour"),  color: indicator(pct("driverBehaviour")), label: "Driver Behaviour" },
    validPUC:        { pct: pct("validPUC"),         color: indicator(pct("validPUC")),        label: "Valid PUC" },
    overallSafety:   { pct: Math.round((avgRating / 5) * 100), color: indicator(Math.round((avgRating / 5) * 100)), label: "Overall Safety" }
  };
}

// ─── AI Review Summary (mock) ────────────────────────────────────
function generateAISummary(feedbacks) {
  if (!feedbacks.length) return "No reviews available yet for this vehicle.";

  const n = feedbacks.length;
  const avgRating = (feedbacks.reduce((s, f) => s + f.rating, 0) / n).toFixed(1);
  const cleanPct = Math.round(feedbacks.filter(f => f.cleanliness).length / n * 100);
  const driverPct = Math.round(feedbacks.filter(f => f.driverBehaviour).length / n * 100);
  const seatPct = Math.round(feedbacks.filter(f => f.seatCondition).length / n * 100);

  const parts = [];

  if (driverPct >= 70) parts.push("Passengers generally report safe and responsible driving.");
  else if (driverPct >= 40) parts.push("Driver behaviour receives mixed reviews from passengers.");
  else parts.push("Multiple passengers have raised concerns about reckless driving.");

  if (cleanPct >= 70) parts.push("The vehicle interior is frequently described as clean.");
  else if (cleanPct >= 40) parts.push("Cleanliness is rated average by riders.");
  else parts.push("Several riders noted poor cleanliness.");

  if (seatPct < 70) parts.push("Some reviews mention worn seats.");
  
  if (parseFloat(avgRating) >= 4) parts.push("The overall ride experience is positive.");
  else if (parseFloat(avgRating) >= 2.5) parts.push("The overall experience is average.");
  else parts.push("The overall experience is below expectations.");

  return parts.join(" ");
}
