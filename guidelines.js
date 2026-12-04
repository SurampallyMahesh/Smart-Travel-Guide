// ========================================
// TRAVEL GUIDELINES DATA
// ========================================

const guidelineData = {

    packing: [
        {
            icon: "🧳",
            title: "Pack Smart",
            description: "Pack clothes according to the weather, duration, and activities planned for your trip."
        },
        {
            icon: "👕",
            title: "Choose Suitable Clothing",
            description: "Carry comfortable clothes and footwear suitable for your destination."
        },
        {
            icon: "🔌",
            title: "Travel Accessories",
            description: "Carry chargers, power banks, travel adapters, and other useful accessories."
        },
        {
            icon: "💊",
            title: "Health Supplies",
            description: "Pack your regular medicines and a basic first-aid kit."
        },
        {
            icon: "🧴",
            title: "Personal Care",
            description: "Carry toiletries, sunscreen, hand sanitizer, and personal hygiene products."
        },
        {
            icon: "🎒",
            title: "Travel Bag",
            description: "Keep frequently used items in a small and comfortable day bag."
        }
    ],

    safety: [
        {
            icon: "🔐",
            title: "Protect Your Belongings",
            description: "Keep your valuables secure and stay alert in crowded places."
        },
        {
            icon: "📱",
            title: "Emergency Contacts",
            description: "Save local emergency numbers and important contact details."
        },
        {
            icon: "🏨",
            title: "Choose Safe Accommodation",
            description: "Research accommodation reviews, location, and safety arrangements before booking."
        },
        {
            icon: "📍",
            title: "Share Your Location",
            description: "Share your itinerary and travel plans with someone you trust."
        },
        {
            icon: "🚕",
            title: "Use Trusted Transport",
            description: "Choose licensed transportation services and verify your ride details."
        },
        {
            icon: "📄",
            title: "Keep Document Copies",
            description: "Keep secure copies of your passport, tickets, insurance, and other important documents."
        }
    ],

    essentials: [
        {
            icon: "🛂",
            title: "Travel Documents",
            description: "Check passport validity, visa requirements, tickets, and identification documents."
        },
        {
            icon: "💳",
            title: "Money and Cards",
            description: "Carry suitable payment methods and keep emergency funds separately."
        },
        {
            icon: "🩺",
            title: "Travel Insurance",
            description: "Consider travel insurance that covers your planned activities and needs."
        },
        {
            icon: "📶",
            title: "Internet Access",
            description: "Plan how you will access mobile data, Wi-Fi, and communication services."
        },
        {
            icon: "🗺️",
            title: "Travel Planning",
            description: "Research your destination, transportation options, and important places."
        },
        {
            icon: "🌦️",
            title: "Check the Weather",
            description: "Review the forecast and prepare for the expected weather conditions."
        }
    ],

    culture: [
        {
            icon: "🙏",
            title: "Respect Local Customs",
            description: "Learn about local traditions and behave respectfully toward local communities."
        },
        {
            icon: "👗",
            title: "Dress Appropriately",
            description: "Understand local dress expectations, especially at religious and cultural sites."
        },
        {
            icon: "🗣️",
            title: "Learn Basic Phrases",
            description: "Learn a few useful words and greetings in the local language."
        },
        {
            icon: "📸",
            title: "Ask Before Taking Photos",
            description: "Respect privacy and follow photography rules at local attractions."
        },
        {
            icon: "🤝",
            title: "Be Respectful",
            description: "Respect local beliefs, traditions, and different ways of life."
        },
        {
            icon: "🏛️",
            title: "Follow Local Rules",
            description: "Understand and follow the rules of public places and cultural attractions."
        }
    ],

    food: [
        {
            icon: "🍽️",
            title: "Try Local Food",
            description: "Explore local dishes and traditional cuisine during your journey."
        },
        {
            icon: "💧",
            title: "Drink Safe Water",
            description: "Check whether tap water is safe to drink and choose reliable drinking water."
        },
        {
            icon: "🥗",
            title: "Check Food Hygiene",
            description: "Choose clean food establishments and pay attention to food preparation."
        },
        {
            icon: "🌶️",
            title: "Know Your Preferences",
            description: "Understand ingredients, spice levels, and dietary requirements."
        },
        {
            icon: "🥜",
            title: "Check Allergens",
            description: "Inform restaurant staff about allergies and dietary restrictions."
        },
        {
            icon: "🍴",
            title: "Respect Food Customs",
            description: "Be aware of local dining etiquette and food-related traditions."
        }
    ]

};


// ========================================
// PACKING CHECKLIST DATA
// ========================================

const packingItems = [
    "Passport and identification",
    "Travel tickets",
    "Wallet and money",
    "Mobile phone",
    "Phone charger",
    "Power bank",
    "Clothes",
    "Comfortable shoes",
    "Toiletries",
    "Medicines",
    "First-aid kit",
    "Travel insurance details",
    "Travel adapter",
    "Sunscreen",
    "Water bottle",
    "Travel documents"
];


// ========================================
// DISPLAY GUIDELINES
// ========================================

const guidelineGrid = document.getElementById("guidelineGrid");

function showGuidelines(category) {

    if (!guidelineGrid || !guidelineData[category]) {
        return;
    }

    guidelineGrid.innerHTML = "";

    guidelineData[category].forEach(item => {

        const card = document.createElement("div");

        card.className = "guideline-card";

        card.innerHTML = `
            <div class="guideline-icon">${item.icon}</div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        `;

        guidelineGrid.appendChild(card);

    });

}


// ========================================
// GUIDELINE TAB SWITCHING
// ========================================

const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        const category = tab.dataset.category;

        showGuidelines(category);

    });

});


// Load default guidelines
showGuidelines("packing");


// ========================================
// PACKING CHECKLIST
// ========================================

const packingChecklist = document.getElementById("packingChecklist");

const progressFill = document.getElementById("progressFill");

const progressText = document.getElementById("progressText");

function loadPackingChecklist() {

    if (!packingChecklist) return;

    packingChecklist.innerHTML = "";

    packingItems.forEach((item, index) => {

        const label = document.createElement("label");

        label.className = "packing-item";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.dataset.index = index;

        const savedStatus = localStorage.getItem(
            "travelPacking_" + index
        );

        checkbox.checked = savedStatus === "true";

        checkbox.addEventListener("change", () => {

            localStorage.setItem(
                "travelPacking_" + index,
                checkbox.checked
            );

            updateProgress();

        });

        const text = document.createElement("span");

        text.textContent = item;

        label.appendChild(checkbox);

        label.appendChild(text);

        packingChecklist.appendChild(label);

    });

    updateProgress();

}


function updateProgress() {

    if (!packingChecklist) return;

    const checkboxes = packingChecklist.querySelectorAll(
        'input[type="checkbox"]'
    );

    const total = checkboxes.length;

    const completed = Array.from(checkboxes).filter(
        checkbox => checkbox.checked
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressFill.style.width = percentage + "%";

    progressText.textContent = percentage + "% Completed";

}


loadPackingChecklist();


// ========================================
// WORLDWIDE DESTINATION SEARCH
// ========================================

const destinationSearch = document.getElementById(
    "destinationSearch"
);

const searchButton = document.getElementById(
    "searchButton"
);

const suggestions = document.getElementById(
    "suggestions"
);

const destinationInfo = document.getElementById(
    "destinationInfo"
);

const destinationName = document.getElementById(
    "destinationName"
);

const destinationLocation = document.getElementById(
    "destinationLocation"
);

const destinationSummary = document.getElementById(
    "destinationSummary"
);

const destinationImage = document.getElementById(
    "destinationImage"
);

const mapLink = document.getElementById("mapLink");

let searchResults = [];

let selectedPlace = null;

let searchTimeout = null;


// ========================================
// SEARCH LOCATION SUGGESTIONS
// Uses Photon OpenStreetMap geocoding API
// ========================================

async function searchDestinations(query) {

    if (!query || query.trim().length < 2) {

        suggestions.innerHTML = "";

        searchResults = [];

        return;

    }

    suggestions.innerHTML = `
        <div class="suggestion-message">
            Searching destinations...
        </div>
    `;

    try {

        const url =
            "https://photon.komoot.io/api/?" +
            "q=" + encodeURIComponent(query) +
            "&limit=7&lang=en";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Location search failed");
        }

        const data = await response.json();

        searchResults = data.features || [];

        displaySuggestions(searchResults);

    } catch (error) {

        console.error("Destination search error:", error);

        suggestions.innerHTML = `
            <div class="suggestion-message">
                Unable to search right now. Please try again.
            </div>
        `;

    }

}


// ========================================
// DISPLAY SEARCH SUGGESTIONS
// ========================================

function displaySuggestions(places) {

    suggestions.innerHTML = "";

    if (!places.length) {

        suggestions.innerHTML = `
            <div class="suggestion-message">
                No destinations found. Try another search.
            </div>
        `;

        return;

    }

    places.forEach((place, index) => {

        const properties = place.properties || {};

        const placeName =
            properties.name ||
            properties.street ||
            properties.city ||
            "Unknown location";

        const locationParts = [
            properties.city,
            properties.state,
            properties.country
        ].filter(Boolean);

        const uniqueParts = [...new Set(locationParts)];

        const locationText = uniqueParts.join(", ");

        const suggestion = document.createElement("div");

        suggestion.className = "suggestion-item";

        suggestion.textContent = locationText
            ? placeName + " — " + locationText
            : placeName;

        suggestion.addEventListener("click", () => {

            selectDestination(index);

        });

        suggestions.appendChild(suggestion);

    });

}


// ========================================
// INPUT EVENT
// Searches automatically while typing
// ========================================

destinationSearch.addEventListener("input", () => {

    clearTimeout(searchTimeout);

    const query = destinationSearch.value.trim();

    searchTimeout = setTimeout(() => {

        searchDestinations(query);

    }, 400);

});


// ========================================
// SEARCH BUTTON
// ========================================

searchButton.addEventListener("click", () => {

    const query = destinationSearch.value.trim();

    if (!query) {

        alert("Please enter a destination.");

        return;

    }

    if (searchResults.length > 0) {

        selectDestination(0);

    } else {

        searchDestinations(query);

    }

});


// Press Enter to search
destinationSearch.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        event.preventDefault();

        searchButton.click();

    }

});


// ========================================
// SELECT DESTINATION
// ========================================

async function selectDestination(index) {

    const place = searchResults[index];

    if (!place) return;

    selectedPlace = place;

    suggestions.innerHTML = "";

    const properties = place.properties || {};

    const coordinates = place.geometry.coordinates;

    const longitude = coordinates[0];

    const latitude = coordinates[1];

    const name =
        properties.name ||
        properties.city ||
        properties.country ||
        "Selected Destination";

    const locationParts = [
        properties.city,
        properties.state,
        properties.country
    ].filter(Boolean);

    const uniqueParts = [...new Set(locationParts)];

    const locationText = uniqueParts.join(", ");

    destinationSearch.value = locationText
        ? name + ", " + locationText
        : name;

    destinationName.textContent = name;

    destinationLocation.textContent =
        locationText || "Selected location";

    destinationSummary.textContent =
        "Loading destination information...";

    destinationImage.src = "";

    destinationImage.alt = name;

    mapLink.href =
        "https://www.openstreetmap.org/?mlat=" +
        latitude +
        "&mlon=" +
        longitude +
        "#map=12/" +
        latitude +
        "/" +
        longitude;

    destinationInfo.classList.remove("hidden");

    destinationInfo.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    await loadDestinationInformation(name);

}


// ========================================
// GET DESTINATION INFORMATION
// Uses Wikipedia public API
// ========================================

async function loadDestinationInformation(name) {

    try {

        const searchURL =
            "https://en.wikipedia.org/w/api.php?" +
            "action=query" +
            "&list=search" +
            "&srsearch=" + encodeURIComponent(name) +
            "&srlimit=5" +
            "&format=json" +
            "&origin=*";

        const searchResponse = await fetch(searchURL);

        if (!searchResponse.ok) {
            throw new Error("Wikipedia search failed");
        }

        const searchData = await searchResponse.json();

        const results =
            searchData.query &&
            searchData.query.search;

        if (!results || results.length === 0) {

            destinationSummary.textContent =
                "A description is not available for this destination. " +
                "You can still view its location on the map.";

            return;

        }

        // Prefer an exact title match when available.
        const matchingResult = results.find(result =>
            result.title.toLowerCase() === name.toLowerCase()
        );

        const articleTitle = matchingResult
            ? matchingResult.title
            : results[0].title;

        const summaryURL =
            "https://en.wikipedia.org/api/rest_v1/page/summary/" +
            encodeURIComponent(articleTitle);

        const summaryResponse = await fetch(summaryURL);

        if (!summaryResponse.ok) {
            throw new Error("Destination summary unavailable");
        }

        const summaryData = await summaryResponse.json();

        destinationSummary.textContent =
            summaryData.extract ||
            "No description is currently available for this place.";

        const imageURL =
            summaryData.thumbnail &&
            summaryData.thumbnail.source;

        if (imageURL) {

            destinationImage.src = imageURL;

        } else {

            destinationImage.alt =
                "No destination image available";

        }

    } catch (error) {

        console.error("Destination information error:", error);

        destinationSummary.textContent =
            "Additional destination information is currently unavailable. " +
            "You can use the map link to explore this location.";

    }

}


// ========================================
// CLOSE SUGGESTIONS WHEN CLICKING OUTSIDE
// ========================================

document.addEventListener("click", event => {

    const clickedInsideSearch =
        event.target.closest(".search-container");

    if (!clickedInsideSearch) {

        suggestions.innerHTML = "";

    }

});