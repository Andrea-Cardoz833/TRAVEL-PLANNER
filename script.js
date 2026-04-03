function toggleMode() {
    document.body.classList.toggle("dark");
}

// 🧠 GLOBAL FILTER STATE
let currentType = "all";
let currentBudget = "all";
let currentLocation = "all";
let currentCategory = "destination"; // destination | hotel

// 🧳 TRIP STORAGE
let trip = JSON.parse(localStorage.getItem("trip")) || [];

// 🚀 PAGE LOAD
window.onload = function () {
    let isLoggedIn = localStorage.getItem("loggedIn");
    let username = localStorage.getItem("username");

    if (isLoggedIn === "true") {
        document.getElementById("userMessage").textContent =
            "🎉 WELCOME, " + username.toUpperCase();

        document.getElementById("signupBtn").style.display = "none";
    }

    trip = [...new Set(trip)];
    localStorage.setItem("trip", JSON.stringify(trip));

    displayTrip();
    showAll(); // ✅ ensures only destinations show first
};

// 🎯 APPLY FILTERS (FIXED CORE LOGIC)
function applyFilters() {
    let cards = document.querySelectorAll(".card");
    let visible = 0;

    cards.forEach(card => {

        // ⭐ KEY FIX
        let isHotel = card.dataset.category === "hotel";

        let matchCategory =
            (currentCategory === "hotel" && isHotel) ||
            (currentCategory === "destination" && !isHotel);

        let matchType = currentType === "all" || card.dataset.type === currentType;
        let matchBudget = currentBudget === "all" || card.dataset.budget === currentBudget;
        let matchLocation = currentLocation === "all" || card.dataset.location === currentLocation;

        if (matchCategory && matchType && matchBudget && matchLocation) {
            card.style.display = "block";
            visible++;
        } else {
            card.style.display = "none";
        }
    });

    let noResults = document.getElementById("noResults");
    if (noResults) {
        noResults.style.display = visible === 0 ? "block" : "none";
    }
}

// 🎯 DESTINATION FILTER
function filterDest(type) {
    currentCategory = "destination";

    currentType = type;
    currentBudget = "all";
    currentLocation = "all";

    applyFilters();
}

// 🏨 HOTEL FILTER (STRICT)
function filterBudget(level) {
    currentCategory = "hotel";   // ✅ force ONLY hotels

    currentBudget = level;
    currentType = "all";
    currentLocation = "all";

    applyFilters();
}

// 🌍 LOCATION FILTER
function filterLocation(loc) {
    currentCategory = "destination";

    currentLocation = loc;
    currentType = "all";
    currentBudget = "all";

    applyFilters();
}

// 🏠 HOME
function showAll() {
    currentCategory = "destination";

    currentType = "all";
    currentBudget = "all";
    currentLocation = "all";

    applyFilters();
}

// ➕ ADD TO TRIP
function addToTrip(place) {
    if (!trip.includes(place)) {
        trip.push(place);
        localStorage.setItem("trip", JSON.stringify(trip));
        displayTrip();
    }
}

// 🧾 DISPLAY TRIP
function displayTrip() {
    let list = document.getElementById("tripList");
    list.innerHTML = "";

    trip.forEach((place, index) => {
        let li = document.createElement("li");
        li.textContent = place + " ";

        let btn = document.createElement("button");
        btn.textContent = "❌";

        btn.onclick = function () {
            trip.splice(index, 1);
            localStorage.setItem("trip", JSON.stringify(trip));
            displayTrip();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

// 🔍 SEARCH (FIXED FOR CATEGORY)
document.querySelector(".search-box input").addEventListener("input", function () {
    let value = this.value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let name = card.querySelector("h3").textContent.toLowerCase();

        let isHotel = card.dataset.category === "hotel";

        let matchCategory =
            (currentCategory === "hotel" && isHotel) ||
            (currentCategory === "destination" && !isHotel);

        let matchSearch = name.includes(value);
        let matchType = currentType === "all" || card.dataset.type === currentType;
        let matchBudget = currentBudget === "all" || card.dataset.budget === currentBudget;
        let matchLocation = currentLocation === "all" || card.dataset.location === currentLocation;

        if (matchSearch && matchCategory && matchType && matchBudget && matchLocation) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

// 🎨 ACTIVE BUTTON UI
let filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach(btn => {
    btn.addEventListener("click", function () {
        filterButtons.forEach(b => b.classList.remove("active"));
        this.classList.add("active");
    });
});

// 🪟 MODAL
function openModal(title, desc, imgSrc) {
    document.getElementById("modal").style.display = "block";
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDesc").textContent = desc;
    document.getElementById("modalImg").src = imgSrc;
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

window.onclick = function (event) {
    let modal = document.getElementById("modal");
    let about = document.getElementById("aboutModal");

    if (event.target === modal) modal.style.display = "none";
    if (event.target === about) about.style.display = "none";
};

// ✨ ITINERARY
function generateItinerary(place) {
    let list = document.getElementById("tripList");

    list.innerHTML = "Generating itinerary... 🤖";

    setTimeout(() => {
        let plans = {
            "Goa": [
                "Day 1: Beach visit & sunset",
                "Day 2: Water sports & nightlife",
                "Day 3: Explore markets & relax"
            ],
            "Manali": [
                "Day 1: Local sightseeing",
                "Day 2: Solang Valley adventure",
                "Day 3: Snow activities & cafes"
            ],
            "Hampi": [
                "Day 1: Temple exploration",
                "Day 2: Ruins & heritage walk",
                "Day 3: Sunset viewpoint"
            ],
            "Rome": [
                "Day 1: Colosseum & Roman Forum",
                "Day 2: Vatican City & museums",
                "Day 3: Streets, cafes & shopping"
            ],
            "Tokyo": [
                "Day 1: Shibuya & city exploration",
                "Day 2: Temples & cultural spots",
                "Day 3: Shopping & anime districts"
            ]
        };

        let plan = plans[place] || ["Custom trip coming soon"];

        list.innerHTML = `<h3>${place} Itinerary</h3>`;

        plan.forEach(day => {
            let li = document.createElement("li");
            li.textContent = day;
            list.appendChild(li);
        });

    }, 1000);
}

// ℹ️ ABOUT
function openAbout() {
    document.getElementById("aboutModal").style.display = "block";
}

function closeAbout() {
    document.getElementById("aboutModal").style.display = "none";
}