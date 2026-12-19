(function () {
  var STORAGE_KEY = "wayfare_trips_v1";
  var DEFAULT_TRIPS = [
    {
      id: "lisbon-2026",
      title: "Lisbon 4-Day Escape",
      destination: "Lisbon & Sintra, Portugal",
      dateRange: "16–19 Oct 2026",
      days: 4,
      theme: "coastal",
      travelers: ["Donna", "Claire", "Liam", "Sarah"],
      dayTitles: ["Alfama & Riverfront", "Belém & LX Factory", "Sintra Palaces Day Trip", "Chiado & Departure"],
      activities: [
        { id: "a1", day: 1, time: "11:45", title: "Arrive at Lisbon Humberto Delgado Airport", category: "Flight", location: "Terminal 1 · Aerobus to Baixa", notes: "Aer Lingus EI482 from Dublin", completed: true },
        { id: "a2", day: 1, time: "13:30", title: "Check in at AlmaLusa Baixa/Chiado", category: "Stay", location: "Praça do Município 21", notes: "Early bag drop confirmed · Ref AL-4920", completed: true },
        { id: "a3", day: 1, time: "15:15", title: "Tram 28 loop & Miradouro de Santa Luzia", category: "Sightseeing", location: "Alfama District", notes: "Board at Martim Moniz for window seats", completed: false },
        { id: "a4", day: 1, time: "20:00", title: "Petiscos & Vinho Verde dinner", category: "Food", location: "Taberna da Rua das Flores", notes: "Walk-in list opens at 19:30", completed: false },
        { id: "a5", day: 2, time: "09:30", title: "Pastéis de Belém & Jerónimos Monastery", category: "Food", location: "Rua de Belém 84", notes: "Sit inside the tiled courtyard room", completed: false },
        { id: "a6", day: 2, time: "13:00", title: "Design shops & lunch at LX Factory", category: "Sightseeing", location: "Alcântara", notes: "Visit Ler Devagar bookshop", completed: false },
        { id: "a7", day: 2, time: "18:30", title: "Tagus River sunset sailboat cruise", category: "Transit", location: "Doca do Bom Sucesso", notes: "Bring a light jacket for the breeze", completed: false },
        { id: "a8", day: 3, time: "08:40", title: "CP Urban Train from Rossio to Sintra", category: "Transit", location: "Rossio Station Platform 2", notes: "40 min scenic ride · Viva Viagem card", completed: false },
        { id: "a9", day: 3, time: "10:15", title: "Pena Palace & Quinta da Regaleira", category: "Sightseeing", location: "Sintra Hills", notes: "Timed entry slot 10:30", completed: false },
        { id: "a10", day: 4, time: "10:30", title: "Specialty coffee & tile souvenirs", category: "Food", location: "Fábrica Coffee Roasters, Chiado", notes: "Pick up azulejo coasters before airport", completed: false },
        { id: "a11", day: 4, time: "16:20", title: "Return Flight to Dublin", category: "Flight", location: "Lisbon Airport Terminal 1", notes: "TAP Air Portugal TP1326", completed: false }
      ],
      flights: [
        { id: "f1", airline: "Aer Lingus", flightNumber: "EI482", fromCode: "DUB", fromCity: "Dublin", toCode: "LIS", toCity: "Lisbon", date: "16 Oct 2026", boardingTime: "08:25", gate: "402", seat: "12A", passenger: "Donna Reilly", ref: "WF-EI482-DUB" },
        { id: "f2", airline: "TAP Air Portugal", flightNumber: "TP1326", fromCode: "LIS", fromCity: "Lisbon", toCode: "DUB", toCity: "Dublin", date: "19 Oct 2026", boardingTime: "15:40", gate: "S18", seat: "9F", passenger: "Donna Reilly", ref: "WF-TP1326-LIS" }
      ],
      confirmations: [
        { id: "c1", type: "stay", provider: "AlmaLusa Baixa/Chiado", dates: "16–19 Oct · 3 Nights", details: "2 Boutique Superior Rooms · Breakfast included", reference: "AL-492018" },
        { id: "c2", type: "rail", provider: "CP Sintra Return Rail Pass", dates: "18 Oct · Departs 08:40", details: "Rossio Station ↔ Sintra · 4 Adult Tickets", reference: "CP-88412" }
      ],
      expenses: [
        { id: "e1", description: "Boutique Hotel Deposit (3 nights)", amount: 420.00, category: "Stay", paidBy: "Donna", splitAmong: ["Donna", "Claire", "Liam", "Sarah"] },
        { id: "e2", description: "Taberna Petiscos & Wine Dinner", amount: 128.00, category: "Food & Drink", paidBy: "Claire", splitAmong: ["Donna", "Claire", "Liam", "Sarah"] },
        { id: "e3", description: "Tagus Sunset Sailboat Tickets", amount: 140.00, category: "Activities", paidBy: "Liam", splitAmong: ["Donna", "Claire", "Liam", "Sarah"] },
        { id: "e4", description: "Sintra Train & Pena Palace Entry", amount: 96.00, category: "Transit", paidBy: "Donna", splitAmong: ["Donna", "Claire", "Liam", "Sarah"] },
        { id: "e5", description: "Pastéis de Belém & Morning Coffees", amount: 34.00, category: "Food & Drink", paidBy: "Sarah", splitAmong: ["Donna", "Claire", "Liam", "Sarah"] }
      ],
      settledIds: [],
      routeRegion: "Lisbon Coast · 4 Stops",
      routeStops: [
        { id: "s1", day: 1, name: "Baixa & Alfama", x: 255, y: 155, highlight: "Tile-lined alleys, Tram 28 & sunset miradouros", tip: "Wear grippy shoes for the cobbled hills." },
        { id: "s2", day: 2, name: "Belém Waterfront", x: 165, y: 195, highlight: "Jerónimos Monastery, Pastéis de Belém & sailboat pier", tip: "Catch the 15E tram along the river." },
        { id: "s3", day: 3, name: "Sintra Palaces", x: 88, y: 92, highlight: "Colourful Pena Palace & Initiation Well gardens", tip: "Go early before 10:30 to beat the coaches." },
        { id: "s4", day: 4, name: "Chiado & Príncipe Real", x: 220, y: 120, highlight: "Independent design boutiques & specialty espresso", tip: "20 min taxi straight to Terminal 1." }
      ],
      packing: [
        { id: "p1", text: "Passport & EU travel insurance", category: "Essentials", packed: true },
        { id: "p2", text: "Viva Viagem transit card / contactless card", category: "Essentials", packed: true },
        { id: "p3", text: "Comfortable walking trainers", category: "Clothing", packed: true },
        { id: "p4", text: "Light evening jacket for Tagus breeze", category: "Clothing", packed: false },
        { id: "p5", text: "EU Type-C travel adapter & power bank", category: "Tech", packed: true },
        { id: "p6", text: "Mirrorless camera + extra SD card", category: "Tech", packed: false },
        { id: "p7", text: "SPF 50 sunscreen & travel miniatures", category: "Toiletries", packed: false }
      ]
    },
    {
      id: "amalfi-2026",
      title: "Amalfi Coast Road Trip",
      destination: "Positano, Ravello & Capri, Italy",
      dateRange: "9–13 Jul 2026",
      days: 4,
      theme: "alpine",
      travelers: ["Donna", "Claire", "Hannah"],
      dayTitles: ["Naples to Positano", "Path of the Gods & Ravello", "Capri Hydrofoil Day", "Amalfi Lemons & Flight"],
      activities: [
        { id: "am1", day: 1, time: "12:10", title: "Land in Naples & coastal transfer", category: "Flight", location: "NAP Airport → Positano", notes: "Private coastal minivan booked", completed: true },
        { id: "am2", day: 1, time: "16:00", title: "Spiaggia Grande swim & aperitivo", category: "Food", location: "Positano Marina", notes: "Spritz overlooking the cliffside houses", completed: false },
        { id: "am3", day: 2, time: "09:00", title: "Villa Cimbrone Terrace of Infinity", category: "Sightseeing", location: "Ravello", notes: "Best morning light over the Tyrrhenian Sea", completed: false },
        { id: "am4", day: 3, time: "09:30", title: "High-speed hydrofoil to Capri", category: "Transit", location: "Positano Pier", notes: "25 min crossing to Marina Grande", completed: false },
        { id: "am5", day: 4, time: "11:00", title: "Lemon grove tasting & ceramics", category: "Food", location: "Amalfi Old Town", notes: "Fresh sfogliatella & limoncello", completed: false }
      ],
      flights: [
        { id: "af1", airline: "Ryanair", flightNumber: "FR9432", fromCode: "DUB", fromCity: "Dublin", toCode: "NAP", toCity: "Naples", date: "09 Jul 2026", boardingTime: "07:15", gate: "118", seat: "7C", passenger: "Donna Reilly", ref: "WF-FR9432-NAP" }
      ],
      confirmations: [
        { id: "ac1", type: "stay", provider: "Casa Buonocore Positano", dates: "9–13 Jul · 4 Nights", details: "Sea-view balcony suite · Terrace breakfast", reference: "CB-77310" },
        { id: "ac2", type: "rail", provider: "Travelmar Capri Hydrofoil", dates: "11 Jul · 09:30 & 17:45", details: "Positano ↔ Capri Return · 3 Passengers", reference: "TM-33904" }
      ],
      expenses: [
        { id: "ae1", description: "Coastal Transfer Naples → Positano", amount: 165.00, category: "Transit", paidBy: "Donna", splitAmong: ["Donna", "Claire", "Hannah"] },
        { id: "ae2", description: "Cliffside Seafood Dinner", amount: 138.00, category: "Food & Drink", paidBy: "Hannah", splitAmong: ["Donna", "Claire", "Hannah"] },
        { id: "ae3", description: "Capri Hydrofoil Return Tickets", amount: 126.00, category: "Transit", paidBy: "Claire", splitAmong: ["Donna", "Claire", "Hannah"] }
      ],
      settledIds: [],
      routeRegion: "Amalfi Peninsula · 4 Stops",
      routeStops: [
        { id: "as1", day: 1, name: "Naples", x: 110, y: 65, highlight: "Espresso & coastal pickup from Capodichino", tip: "Grab a quick sfogliatella at the terminal." },
        { id: "as2", day: 2, name: "Positano", x: 175, y: 145, highlight: "Pastel cliffside terraces & Spiaggia Grande", tip: "Book sunbeds a day in advance in July." },
        { id: "as3", day: 3, name: "Capri Island", x: 86, y: 192, highlight: "Faraglioni sea stacks & Monte Solaro chairlift", tip: "Take the first morning hydrofoil." },
        { id: "as4", day: 4, name: "Ravello & Amalfi", x: 265, y: 132, highlight: "Hilltop gardens, lemon groves & cathedral square", tip: "Incredible golden-hour views from Villa Rufolo." }
      ],
      packing: [
        { id: "ap1", text: "Swimwear & linen cover-up", category: "Clothing", packed: true },
        { id: "ap2", text: "Polarised sunglasses & sunhat", category: "Essentials", packed: true },
        { id: "ap3", text: "Waterproof phone pouch for boat day", category: "Tech", packed: false },
        { id: "ap4", text: "After-sun & reef-safe SPF", category: "Toiletries", packed: false }
      ]
    },
    {
      id: "kyoto-2026",
      title: "Kyoto Autumn",
      destination: "Kyoto & Nara, Japan",
      dateRange: "12–16 Nov 2026",
      days: 4,
      theme: "autumn",
      travelers: ["Donna", "Liam"],
      dayTitles: ["Gion & Kiyomizu-dera", "Arashiyama Bamboo Grove", "Fushimi Inari & Uji Tea", "Nara Park & Shinkansen"],
      activities: [
        { id: "k1", day: 1, time: "14:00", title: "Check in at Machiya Ryokan", category: "Stay", location: "Higashiyama Ward", notes: "Private cedar soaking tub included", completed: true },
        { id: "k2", day: 1, time: "17:30", title: "Lantern walk along Hanamikoji", category: "Sightseeing", location: "Gion District", notes: "Sunset maple foliage illumination", completed: false },
        { id: "k3", day: 2, time: "07:15", title: "Arashiyama Bamboo Forest & Tenryu-ji", category: "Sightseeing", location: "Arashiyama", notes: "Arrive before 08:00 for peaceful photos", completed: false },
        { id: "k4", day: 3, time: "08:30", title: "Fushimi Inari Torii Gates Hike", category: "Sightseeing", location: "Fushimi Ward", notes: "Climb to Yotsutsuji overlook for city views", completed: false },
        { id: "k5", day: 4, time: "11:00", title: "Nara Park & Todai-ji Great Buddha", category: "Transit", location: "JR Nara Line", notes: "45 min rapid train from Kyoto Station", completed: false }
      ],
      flights: [
        { id: "kf1", airline: "ANA All Nippon", flightNumber: "NH212", fromCode: "LHR", fromCity: "London", toCode: "KIX", toCity: "Osaka Kansai", date: "11 Nov 2026", boardingTime: "18:30", gate: "B34", seat: "18K", passenger: "Donna Reilly", ref: "WF-NH212-KIX" }
      ],
      confirmations: [
        { id: "kc1", type: "stay", provider: "Sowaka Boutique Ryokan", dates: "12–16 Nov · 4 Nights", details: "Garden Suite · Kaiseki breakfast", reference: "SWK-20941" },
        { id: "kc2", type: "rail", provider: "Haruka Express & ICOCA Pass", dates: "12 Nov · KIX → Kyoto", details: "Reserved Green Car · 2 Passes", reference: "JRW-51822" }
      ],
      expenses: [
        { id: "ke1", description: "Haruka Express + ICOCA Cards", amount: 88.00, category: "Transit", paidBy: "Donna", splitAmong: ["Donna", "Liam"] },
        { id: "ke2", description: "Nishiki Market Street Food & Matcha", amount: 54.00, category: "Food & Drink", paidBy: "Liam", splitAmong: ["Donna", "Liam"] },
        { id: "ke3", description: "Kiyomizu-dera Autumn Night Entry", amount: 24.00, category: "Activities", paidBy: "Donna", splitAmong: ["Donna", "Liam"] }
      ],
      settledIds: [],
      routeRegion: "Kansai Heritage · 4 Stops",
      routeStops: [
        { id: "ks1", day: 1, name: "Higashiyama & Gion", x: 215, y: 118, highlight: "Wooden teahouses, lantern alleys & pagoda views", tip: "Dusk is magical along Ninenzaka." },
        { id: "ks2", day: 2, name: "Arashiyama", x: 96, y: 98, highlight: "Towering bamboo grove & scarlet river gorge", tip: "Rent a wooden rowboat on the Katsura River." },
        { id: "ks3", day: 3, name: "Fushimi & Uji", x: 205, y: 175, highlight: "Thousands of vermilion torii gates & ceremonial matcha", tip: "Try fresh matcha soba in Uji." },
        { id: "ks4", day: 4, name: "Nara Park", x: 258, y: 202, highlight: "Ancient temples, bowing deer & autumn ginkgo trees", tip: "Store day bags in Kyoto Station lockers." }
      ],
      packing: [
        { id: "kp1", text: "eSIM QR code & pocket Wi-Fi backup", category: "Tech", packed: true },
        { id: "kp2", text: "Slip-on shoes for temple entries", category: "Clothing", packed: true },
        { id: "kp3", text: "Merino layers for crisp autumn mornings", category: "Clothing", packed: false },
        { id: "kp4", text: "Compact umbrella & reusable tote", category: "Essentials", packed: false }
      ]
    }
  ];

  function loadTrips() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_TRIPS));
  }

  var trips = loadTrips();
  var activeTripId = trips[0].id;
  var activeDay = 1;
  var selectedStopIndex = 0;
  var packingFilter = "all";

  function saveTrips() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(trips)); } catch (e) {}
  }
  function getActiveTrip() {
    return trips.find(function (t) { return t.id === activeTripId; }) || trips[0];
  }
  function showToast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.hidden = true; }, 2600);
  }
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (s) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[s];
    });
  }
  function eur(n) {
    return "€" + Number(n || 0).toFixed(2);
  }

  function renderAll() {
    renderTripSelectors();
    renderHero();
    renderItinerary();
    renderPasses();
    renderExpenses();
    renderMapAndPacking();
  }

  function renderTripSelectors() {
    var sidebarList = document.getElementById("sidebar-trip-list");
    sidebarList.innerHTML = trips.map(function (t) {
      var cls = t.id === activeTripId ? "trip-pill active" : "trip-pill";
      return '<button type="button" class="' + cls + '" data-trip-id="' + esc(t.id) + '">' +
        '<span class="trip-pill-title">' + esc(t.title) + "</span>" +
        '<span class="trip-pill-dates">' + esc(t.dateRange) + " · " + t.days + "d</span></button>";
    }).join("");

    sidebarList.querySelectorAll(".trip-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTripId = btn.dataset.tripId;
        activeDay = 1;
        selectedStopIndex = 0;
        renderAll();
      });
    });

    var mobileSelect = document.getElementById("mobile-trip-select");
    mobileSelect.innerHTML = trips.map(function (t) {
      return '<option value="' + esc(t.id) + '"' + (t.id === activeTripId ? " selected" : "") + ">" + esc(t.title) + "</option>";
    }).join("");
  }

  function renderHero() {
    var t = getActiveTrip();
    var hero = document.getElementById("trip-hero");
    hero.className = "trip-hero theme-" + (t.theme || "coastal");
    var totalSpend = t.expenses.reduce(function (s, e) { return s + Number(e.amount); }, 0);
    var avatars = t.travelers.map(function (name) {
      return '<span class="avatar-dot" title="' + esc(name) + '">' + esc(name.slice(0, 1).toUpperCase()) + "</span>";
    }).join("");

    hero.innerHTML = '<div class="hero-art" aria-hidden="true"><svg viewBox="0 0 800 220" preserveAspectRatio="none">' +
      '<circle cx="670" cy="52" r="78" fill="#FFFFFF" opacity="0.22"/>' +
      '<path d="M0 175 Q140 110 290 155 T590 130 T800 165 L800 220 L0 220 Z" fill="#FFFFFF" opacity="0.18"/>' +
      '<path d="M0 195 Q200 140 420 185 T800 155 L800 220 L0 220 Z" fill="#FFFFFF" opacity="0.15"/>' +
      '<path d="M60 65 Q240 20 420 75 T740 45" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 6" opacity="0.5"/>' +
      "</svg></div>" +
      '<div class="hero-content"><div class="hero-eyebrow"><span>' + esc(t.destination) + "</span><span>•</span><span>" + t.days + " Days</span></div>" +
      "<h1>" + esc(t.title) + "</h1>" +
      '<div class="hero-meta"><span>' + esc(t.dateRange) + "</span><span>" + t.travelers.length + " Travelers (" + esc(t.travelers.join(", ")) + ")</span></div></div>" +
      '<div class="hero-right"><div class="traveler-stack">' + avatars + "</div>" +
      '<div class="hero-stats-pill">' + t.activities.length + " stops · " + eur(totalSpend) + " shared</div></div>";
  }

  function renderItinerary() {
    var t = getActiveTrip();
    if (activeDay > t.days) activeDay = 1;
    var dayTitle = (t.dayTitles && t.dayTitles[activeDay - 1]) ? t.dayTitles[activeDay - 1] : ("Day " + activeDay + " Schedule");
    document.getElementById("itinerary-subtitle").textContent = t.destination + " — " + dayTitle;

    var pills = document.getElementById("day-pills");
    var pillsHtml = "";
    for (var d = 1; d <= t.days; d++) {
      var count = t.activities.filter(function (a) { return Number(a.day) === d; }).length;
      var cls = d === activeDay ? "day-pill active" : "day-pill";
      pillsHtml += '<button type="button" class="' + cls + '" data-day="' + d + '" role="tab" aria-selected="' + (d === activeDay) + '"><span>Day ' + d + '</span><span class="day-pill-count">' + count + "</span></button>";
    }
    pills.innerHTML = pillsHtml;
    pills.querySelectorAll(".day-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeDay = Number(btn.dataset.day);
        renderItinerary();
      });
    });

    var dayItems = t.activities.filter(function (a) { return Number(a.day) === activeDay; }).sort(function (a, b) { return a.time.localeCompare(b.time); });
    var doneCount = dayItems.filter(function (a) { return a.completed; }).length;
    document.getElementById("itinerary-meta-bar").innerHTML = "<span><strong>" + esc(dayTitle) + "</strong></span><span>" + doneCount + " of " + dayItems.length + " completed</span>";

    var list = document.getElementById("timeline-list");
    if (!dayItems.length) {
      list.innerHTML = '<div class="card"><p class="muted-text" style="margin:0;">No activities planned for Day ' + activeDay + " yet. Tap <strong>+ Add Activity</strong> to build your schedule.</p></div>";
      return;
    }

    list.innerHTML = dayItems.map(function (item) {
      return '<article class="timeline-item' + (item.completed ? " completed" : "") + '">' +
        '<div class="tl-time">' + esc(item.time) + "</div>" +
        '<div><span class="tl-cat cat-' + esc(item.category) + '">' + esc(item.category) + "</span>" +
        '<h3 class="tl-title">' + esc(item.title) + "</h3>" +
        '<div class="tl-loc"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg><span>' + esc(item.location) + "</span></div>" +
        (item.notes ? '<p class="tl-notes">' + esc(item.notes) + "</p>" : "") + "</div>" +
        '<div class="tl-actions">' +
        '<button type="button" class="check-btn' + (item.completed ? " done" : "") + '" data-toggle-act="' + esc(item.id) + '" title="Mark complete" aria-label="Toggle completed"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 13l4 4L19 7"/></svg></button>' +
        '<button type="button" class="del-btn" data-del-act="' + esc(item.id) + '" title="Remove activity" aria-label="Delete activity"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg></button>' +
        "</div></article>";
    }).join("");

    list.querySelectorAll("[data-toggle-act]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = t.activities.find(function (a) { return a.id === btn.dataset.toggleAct; });
        if (act) { act.completed = !act.completed; saveTrips(); renderItinerary(); }
      });
    });
    list.querySelectorAll("[data-del-act]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        t.activities = t.activities.filter(function (a) { return a.id !== btn.dataset.delAct; });
        saveTrips(); renderAll(); showToast("Activity removed");
      });
    });
  }

  function makeBarcodeSvg(seed) {
    var bars = "";
    var x = 4;
    for (var i = 0; i < 42; i++) {
      var code = seed.charCodeAt(i % seed.length) + i * 7;
      var w = (code % 3) + 1.5;
      bars += '<rect x="' + x.toFixed(1) + '" y="2" width="' + w.toFixed(1) + '" height="36" rx="0.6" fill="#0F2537"/>';
      x += w + ((code % 2) ? 2.4 : 1.5);
      if (x > 252) break;
    }
    return '<svg viewBox="0 0 260 40" aria-hidden="true">' + bars + "</svg>";
  }

  function renderPasses() {
    var t = getActiveTrip();
    var bpList = document.getElementById("boarding-passes-list");
    if (!t.flights.length) {
      bpList.innerHTML = '<div class="card"><p class="muted-text" style="margin:0;">No flight boarding passes added yet.</p></div>';
    } else {
      bpList.innerHTML = t.flights.map(function (f) {
        return '<article class="boarding-card"><div class="bp-top"><span class="bp-airline">' + esc(f.airline) + '</span><span class="bp-flight">' + esc(f.flightNumber) + "</span></div>" +
          '<div class="bp-route"><div><div class="bp-code">' + esc(f.fromCode) + '</div><div class="bp-city">' + esc(f.fromCity || f.fromCode) + "</div></div>" +
          '<div class="bp-plane"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E86A4A" stroke-width="2"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg><span>Direct</span></div>' +
          '<div class="bp-right"><div class="bp-code">' + esc(f.toCode) + '</div><div class="bp-city">' + esc(f.toCity || f.toCode) + "</div></div></div>" +
          '<div class="bp-meta">' +
          '<div class="bp-field"><label>Date</label><span>' + esc(f.date) + "</span></div>" +
          '<div class="bp-field"><label>Boarding</label><span>' + esc(f.boardingTime) + "</span></div>" +
          '<div class="bp-field"><label>Gate</label><span>' + esc(f.gate) + "</span></div>" +
          '<div class="bp-field"><label>Seat</label><span>' + esc(f.seat) + "</span></div></div>" +
          '<div class="bp-tear"></div><div class="bp-barcode">' + makeBarcodeSvg(f.ref || f.flightNumber) +
          '<span class="bp-ref">' + esc(f.passenger || "Donna Reilly") + " · " + esc(f.ref || "CONFIRMED") + "</span></div></article>";
      }).join("");
    }

    var confList = document.getElementById("confirmations-list");
    if (!t.confirmations.length) {
      confList.innerHTML = '<div class="card"><p class="muted-text" style="margin:0;">No hotel or rail confirmations added yet.</p></div>';
    } else {
      confList.innerHTML = t.confirmations.map(function (c) {
        return '<article class="conf-card"><div class="conf-top"><span class="conf-type ' + esc(c.type) + '">' + (c.type === "stay" ? "Stay" : "Rail / Transfer") + '</span><span class="badge-soft">Confirmed</span></div>' +
          "<h4>" + esc(c.provider) + '</h4><div class="conf-dates">' + esc(c.dates) + '</div><p class="conf-details">' + esc(c.details) + "</p>" +
          '<div class="conf-ref-row"><span>Ref: <strong>' + esc(c.reference) + '</strong></span><button type="button" class="copy-btn" data-copy-ref="' + esc(c.reference) + '">Copy Ref</button></div></article>';
      }).join("");
      confList.querySelectorAll("[data-copy-ref]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var ref = btn.dataset.copyRef;
          if (navigator.clipboard) navigator.clipboard.writeText(ref).catch(function () {});
          showToast("Copied reference " + ref);
        });
      });
    }
  }

  function computeSettlements(travelers, expenses) {
    var net = {};
    travelers.forEach(function (p) { net[p] = 0; });
    expenses.forEach(function (exp) {
      var amt = Number(exp.amount) || 0;
      var split = (exp.splitAmong && exp.splitAmong.length) ? exp.splitAmong : travelers;
      var share = amt / split.length;
      if (net[exp.paidBy] === undefined) net[exp.paidBy] = 0;
      net[exp.paidBy] += amt;
      split.forEach(function (p) {
        if (net[p] === undefined) net[p] = 0;
        net[p] -= share;
      });
    });
    var debtors = [], creditors = [];
    Object.keys(net).forEach(function (person) {
      var rounded = Math.round(net[person] * 100) / 100;
      if (rounded < -0.01) debtors.push({ person: person, amount: -rounded });
      else if (rounded > 0.01) creditors.push({ person: person, amount: rounded });
    });
    debtors.sort(function (a, b) { return b.amount - a.amount; });
    creditors.sort(function (a, b) { return b.amount - a.amount; });
    var transfers = [], i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
      var pay = Math.min(debtors[i].amount, creditors[j].amount);
      if (pay > 0.01) {
        transfers.push({ id: debtors[i].person + "->" + creditors[j].person, from: debtors[i].person, to: creditors[j].person, amount: Math.round(pay * 100) / 100 });
      }
      debtors[i].amount -= pay;
      creditors[j].amount -= pay;
      if (debtors[i].amount < 0.01) i++;
      if (creditors[j].amount < 0.01) j++;
    }
    return { net: net, transfers: transfers };
  }

  function renderExpenses() {
    var t = getActiveTrip();
    var total = t.expenses.reduce(function (s, e) { return s + Number(e.amount); }, 0);
    var perPerson = t.travelers.length ? total / t.travelers.length : 0;
    document.getElementById("expense-stats").innerHTML =
      '<div class="stat-card"><div class="stat-label">Total Group Spend</div><div class="stat-val">' + eur(total) + "</div></div>" +
      '<div class="stat-card"><div class="stat-label">Average Per Person</div><div class="stat-val">' + eur(perPerson) + "</div></div>" +
      '<div class="stat-card"><div class="stat-label">Logged Expenses</div><div class="stat-val">' + t.expenses.length + "</div></div>";

    var res = computeSettlements(t.travelers, t.expenses);
    var settledSet = {};
    (t.settledIds || []).forEach(function (id) { settledSet[id] = true; });

    var settleEl = document.getElementById("settlements-list");
    if (!res.transfers.length) {
      settleEl.innerHTML = '<p class="muted-text" style="margin:0;">Everyone is all square! No transfers needed.</p>';
    } else {
      settleEl.innerHTML = res.transfers.map(function (tr) {
        var isSettled = !!settledSet[tr.id];
        return '<div class="settlement-row' + (isSettled ? " settled" : "") + '">' +
          '<div class="settlement-text"><strong>' + esc(tr.from) + "</strong> owes <strong>" + esc(tr.to) + "</strong></div>" +
          '<div style="display:flex;align-items:center;gap:10px;"><span class="settlement-amt">' + eur(tr.amount) + '</span>' +
          '<button type="button" class="settle-btn" data-settle-id="' + esc(tr.id) + '">' + (isSettled ? "Settled ✓" : "Mark Paid") + "</button></div></div>";
      }).join("");
      settleEl.querySelectorAll("[data-settle-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.dataset.settleId;
          t.settledIds = t.settledIds || [];
          if (t.settledIds.indexOf(id) >= 0) t.settledIds = t.settledIds.filter(function (x) { return x !== id; });
          else t.settledIds.push(id);
          saveTrips(); renderExpenses();
        });
      });
    }

    document.getElementById("balances-list").innerHTML = Object.keys(res.net).map(function (person) {
      var bal = res.net[person];
      var cls = bal >= 0.01 ? "bal-pos" : bal <= -0.01 ? "bal-neg" : "muted-text";
      var label = bal >= 0.01 ? ("+" + eur(bal) + " owed back") : bal <= -0.01 ? ("-" + eur(-bal) + " owes") : "Even";
      return '<div class="balance-row"><span>' + esc(person) + '</span><span class="' + cls + '">' + label + "</span></div>";
    }).join("");

    document.getElementById("expense-count-label").textContent = t.expenses.length + " items";
    var expList = document.getElementById("expenses-list");
    if (!t.expenses.length) {
      expList.innerHTML = '<p class="muted-text" style="margin:0;">No shared expenses yet. Add your first receipt above.</p>';
    } else {
      expList.innerHTML = t.expenses.map(function (e) {
        return '<div class="expense-row"><div><div class="exp-desc">' + esc(e.description) + '</div><div class="exp-meta">' + esc(e.category) + " · Paid by <strong>" + esc(e.paidBy) + "</strong> · Split " + e.splitAmong.length + " ways</div></div>" +
          '<div class="exp-right"><span class="exp-amt">' + eur(e.amount) + '</span><button type="button" class="del-btn" data-del-exp="' + esc(e.id) + '" title="Delete expense" aria-label="Delete expense">&times;</button></div></div>';
      }).join("");
      expList.querySelectorAll("[data-del-exp]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          t.expenses = t.expenses.filter(function (e) { return e.id !== btn.dataset.delExp; });
          saveTrips(); renderAll(); showToast("Expense removed");
        });
      });
    }
  }

  function renderMapAndPacking() {
    var t = getActiveTrip();
    var stops = t.routeStops || [];
    if (selectedStopIndex >= stops.length) selectedStopIndex = 0;
    document.getElementById("map-region-badge").textContent = t.routeRegion || (stops.length + " Route Stops");

    var pathD = stops.length > 1 ? stops.map(function (s, idx) { return (idx === 0 ? "M " : "L ") + s.x + " " + s.y; }).join(" ") : "";
    var pinsSvg = stops.map(function (s, idx) {
      var isSel = idx === selectedStopIndex;
      return '<g class="map-stop-pin" data-stop-idx="' + idx + '" transform="translate(' + s.x + "," + s.y + ')">' +
        (isSel ? '<circle r="21" fill="#E86A4A" opacity="0.22"/>' : "") +
        '<circle class="pin-bg" r="14" fill="' + (isSel ? "#E86A4A" : "#0F2537") + '" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<text y="4.5" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="DM Sans, sans-serif">' + s.day + "</text>" +
        '<rect x="-44" y="19" width="88" height="20" rx="6" fill="rgba(255,255,255,0.92)"/>' +
        '<text y="32.5" text-anchor="middle" fill="#0F2537" font-size="10" font-weight="700" font-family="DM Sans, sans-serif">' + esc(s.name.split(" ")[0]) + "</text></g>";
    }).join("");

    document.getElementById("route-map-svg-wrap").innerHTML =
      '<svg viewBox="0 0 360 250" role="img" aria-label="Interactive route map">' +
      '<defs><linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#DCEEF8"/><stop offset="100%" stop-color="#C7E3F3"/></linearGradient></defs>' +
      '<rect width="360" height="250" fill="url(#seaGrad)"/>' +
      '<path d="M25 25 Q130 5 245 35 T350 70 L350 225 Q260 235 190 198 T45 180 Z" fill="#F3EFE4" stroke="#DED6C5" stroke-width="1.5"/>' +
      '<path d="M60 55 Q160 40 280 95" fill="none" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<path d="M40 135 Q150 115 310 155" fill="none" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<path d="' + pathD + '" fill="none" stroke="#E86A4A" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>' + pinsSvg + "</svg>";

    document.querySelectorAll(".map-stop-pin").forEach(function (pin) {
      pin.addEventListener("click", function () {
        selectedStopIndex = Number(pin.dataset.stopIdx);
        renderMapAndPacking();
      });
    });

    var stop = stops[selectedStopIndex];
    var detailEl = document.getElementById("stop-detail-card");
    if (stop) {
      detailEl.innerHTML = '<span class="stop-badge">Day ' + stop.day + " Stop</span><h4>" + esc(stop.name) + "</h4><p>" + esc(stop.highlight) + '</p><div class="stop-tip">Local tip: ' + esc(stop.tip) + "</div>";
    } else {
      detailEl.innerHTML = '<p class="muted-text" style="margin:0;">No stops mapped yet.</p>';
    }

    var items = t.packing || [];
    var packedCount = items.filter(function (i) { return i.packed; }).length;
    var pct = items.length ? Math.round((packedCount / items.length) * 100) : 0;
    document.getElementById("packing-pct").textContent = packedCount + "/" + items.length + " (" + pct + "%)";
    document.getElementById("packing-progress-fill").style.width = pct + "%";

    var filtered = items.filter(function (i) {
      if (packingFilter === "todo") return !i.packed;
      if (packingFilter === "done") return i.packed;
      return true;
    });
    var groups = {};
    filtered.forEach(function (item) {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    var packEl = document.getElementById("packing-list");
    var groupKeys = Object.keys(groups);
    if (!groupKeys.length) {
      packEl.innerHTML = '<p class="muted-text" style="margin:0;">No packing items match this filter.</p>';
    } else {
      packEl.innerHTML = groupKeys.map(function (cat) {
        return '<div><div class="pack-group-title">' + esc(cat) + "</div>" +
          groups[cat].map(function (item) {
            return '<div class="pack-item' + (item.packed ? " packed" : "") + '"><label><input type="checkbox" data-pack-toggle="' + esc(item.id) + '"' + (item.packed ? " checked" : "") + " /><span>" + esc(item.text) + '</span></label><button type="button" class="del-btn" style="width:26px;height:26px;" data-pack-del="' + esc(item.id) + '" aria-label="Remove item">&times;</button></div>';
          }).join("") + "</div>";
      }).join("");
      packEl.querySelectorAll("[data-pack-toggle]").forEach(function (cb) {
        cb.addEventListener("change", function () {
          var it = t.packing.find(function (p) { return p.id === cb.dataset.packToggle; });
          if (it) { it.packed = cb.checked; saveTrips(); renderMapAndPacking(); }
        });
      });
      packEl.querySelectorAll("[data-pack-del]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          t.packing = t.packing.filter(function (p) { return p.id !== btn.dataset.packDel; });
          saveTrips(); renderMapAndPacking();
        });
      });
    }
  }

  function switchTab(tab) {
    document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.toggle("active", p.id === "panel-" + tab); });
    document.querySelectorAll("[data-tab]").forEach(function (b) { b.classList.toggle("active", b.dataset.tab === tab); });
  }
  document.querySelectorAll("[data-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () { switchTab(btn.dataset.tab); });
  });
  document.getElementById("mobile-trip-select").addEventListener("change", function (e) {
    activeTripId = e.target.value; activeDay = 1; selectedStopIndex = 0; renderAll();
  });
  document.querySelectorAll("[data-pfilter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      packingFilter = btn.dataset.pfilter;
      document.querySelectorAll("[data-pfilter]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderMapAndPacking();
    });
  });

  function addPackingItem() {
    var input = document.getElementById("pack-item-input");
    var cat = document.getElementById("pack-category-select").value;
    var text = input.value.trim();
    if (!text) return;
    var t = getActiveTrip();
    t.packing.push({ id: "p_" + Date.now(), text: text, category: cat, packed: false });
    input.value = "";
    saveTrips(); renderMapAndPacking(); showToast("Added to packing checklist");
  }
  document.getElementById("btn-add-pack-submit").addEventListener("click", addPackingItem);
  document.getElementById("form-add-pack").addEventListener("submit", function (e) { e.preventDefault(); addPackingItem(); });

  function openModal(id) { document.getElementById(id).hidden = false; }
  function closeAllModals() { document.querySelectorAll(".modal-backdrop").forEach(function (m) { m.hidden = true; }); }
  document.querySelectorAll("[data-close-modal]").forEach(function (btn) { btn.addEventListener("click", closeAllModals); });
  document.querySelectorAll(".modal-backdrop").forEach(function (bg) { bg.addEventListener("click", function (e) { if (e.target === bg) closeAllModals(); }); });

  ["btn-new-trip-sidebar", "btn-new-trip-mobile"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function () { openModal("modal-new-trip"); });
  });

  document.getElementById("form-new-trip").addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(e.target);
    var title = fd.get("title").trim();
    var destination = fd.get("destination").trim();
    var days = Math.max(1, Math.min(14, Number(fd.get("days")) || 3));
    var startDate = fd.get("startDate");
    var theme = fd.get("theme");
    var travelers = fd.get("travelers").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    if (!travelers.length) travelers.push("Donna");
    var startLabel = startDate ? new Date(startDate + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Upcoming";
    var city = destination.split(",")[0];
    var dayTitles = [];
    for (var i = 1; i <= days; i++) dayTitles.push("Day " + i + " in " + city);
    var newTrip = {
      id: "trip_" + Date.now(), title: title, destination: destination, dateRange: startLabel + " · " + days + " Days", days: days, theme: theme, travelers: travelers, dayTitles: dayTitles,
      activities: [{ id: "na_" + Date.now(), day: 1, time: "12:00", title: "Arrive in " + city, category: "Flight", location: destination, notes: "Check in & drop bags", completed: false }],
      flights: [], confirmations: [], expenses: [], settledIds: [], routeRegion: city + " · 2 Stops",
      routeStops: [
        { id: "ns1", day: 1, name: city + " Centre", x: 140, y: 130, highlight: "Arrival, neighbourhood stroll & local dinner", tip: "Save offline map pins before landing." },
        { id: "ns2", day: Math.min(2, days), name: "Scenic Overlook", x: 240, y: 110, highlight: "Morning coffee & main cultural sights", tip: "Book popular museums ahead of time." }
      ],
      packing: [
        { id: "np1", text: "Passport & boarding passes", category: "Essentials", packed: false },
        { id: "np2", text: "Universal adapter & charger", category: "Tech", packed: false }
      ]
    };
    trips.unshift(newTrip); activeTripId = newTrip.id; activeDay = 1; selectedStopIndex = 0;
    saveTrips(); closeAllModals(); e.target.reset(); renderAll(); showToast("Created " + title);
  });

  document.getElementById("btn-open-add-activity").addEventListener("click", function () {
    var t = getActiveTrip();
    var sel = document.getElementById("activity-day-select");
    var opts = "";
    for (var i = 1; i <= t.days; i++) opts += '<option value="' + i + '"' + (i === activeDay ? " selected" : "") + ">Day " + i + "</option>";
    sel.innerHTML = opts;
    openModal("modal-add-activity");
  });

  document.getElementById("form-add-activity").addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(e.target);
    var t = getActiveTrip();
    var day = Number(fd.get("day"));
    t.activities.push({ id: "act_" + Date.now(), day: day, time: fd.get("time"), title: fd.get("title").trim(), category: fd.get("category"), location: fd.get("location").trim(), notes: fd.get("notes").trim(), completed: false });
    activeDay = day; saveTrips(); closeAllModals(); e.target.reset(); renderAll(); showToast("Activity added to Day " + day);
  });

  var bTypeSelect = document.getElementById("booking-type-select");
  bTypeSelect.addEventListener("change", function () {
    var isFlight = bTypeSelect.value === "flight";
    document.getElementById("booking-flight-fields").hidden = !isFlight;
    document.getElementById("booking-other-fields").hidden = isFlight;
  });
  document.getElementById("btn-open-add-booking").addEventListener("click", function () {
    bTypeSelect.value = "flight";
    document.getElementById("booking-flight-fields").hidden = false;
    document.getElementById("booking-other-fields").hidden = true;
    openModal("modal-add-booking");
  });
  document.getElementById("form-add-booking").addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(e.target);
    var t = getActiveTrip();
    var type = fd.get("type");
    if (type === "flight") {
      t.flights.push({
        id: "fl_" + Date.now(), airline: (fd.get("airline") || "Aer Lingus").trim(), flightNumber: (fd.get("flightNumber") || "EI204").trim().toUpperCase(),
        fromCode: (fd.get("fromCode") || "DUB").trim().toUpperCase(), fromCity: (fd.get("fromCode") || "DUB").trim().toUpperCase(),
        toCode: (fd.get("toCode") || "LIS").trim().toUpperCase(), toCity: (fd.get("toCode") || "LIS").trim().toUpperCase(),
        date: (fd.get("flightDate") || t.dateRange).trim(), boardingTime: (fd.get("boardingTime") || "09:15").trim(),
        gate: (fd.get("gate") || "204").trim(), seat: (fd.get("seat") || "11A").trim().toUpperCase(),
        passenger: "Donna Reilly", ref: "WF-" + Math.floor(10000 + Math.random() * 90000)
      });
    } else {
      t.confirmations.push({
        id: "cf_" + Date.now(), type: type, provider: (fd.get("provider") || "Boutique Stay").trim(),
        dates: (fd.get("dates") || t.dateRange).trim(), details: (fd.get("details") || "Confirmed reservation").trim(),
        reference: (fd.get("reference") || ("WF-" + Math.floor(10000 + Math.random() * 90000))).trim()
      });
    }
    saveTrips(); closeAllModals(); e.target.reset(); renderPasses(); showToast("Booking saved");
  });

  document.getElementById("btn-open-add-expense").addEventListener("click", function () {
    var t = getActiveTrip();
    document.getElementById("expense-paidby-select").innerHTML = t.travelers.map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + "</option>"; }).join("");
    document.getElementById("expense-split-checkboxes").innerHTML = t.travelers.map(function (p) { return '<label class="split-chip"><input type="checkbox" name="split" value="' + esc(p) + '" checked /> ' + esc(p) + "</label>"; }).join("");
    openModal("modal-add-expense");
  });
  document.getElementById("form-add-expense").addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(e.target);
    var t = getActiveTrip();
    var splitAmong = fd.getAll("split");
    if (!splitAmong.length) { showToast("Select at least one traveler to split with"); return; }
    t.expenses.unshift({ id: "ex_" + Date.now(), description: fd.get("description").trim(), amount: parseFloat(fd.get("amount")) || 0, category: fd.get("category"), paidBy: fd.get("paidBy"), splitAmong: splitAmong });
    saveTrips(); closeAllModals(); e.target.reset(); renderAll(); showToast("Shared expense added");
  });

  renderAll();
})();