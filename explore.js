
// EXPLORE DESTINATIONS FUNCTIONALITY

let selectedCategory = "all";
let placeMap = null;

// CATEGORY FILTER
function filterCategory(category, button) {

    selectedCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    filterDestinations();
}


// SEARCH DESTINATIONS
function filterDestinations() {

    const searchInput = document
        .getElementById("exploreSearch")
        .value.toLowerCase()
        .trim();

    const cards = document.querySelectorAll(".explore-card");

    let visibleCount = 0;

    cards.forEach(card => {

        const name = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            name.includes(searchInput) ||
            description.includes(searchInput);

        const matchesCategory =
            selectedCategory === "all" ||
            category.includes(selectedCategory);

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("noResults").hidden = visibleCount !== 0;
}


// DESTINATION DETAILS POPUP
function showDetails(name, description) {

    document.getElementById("detailsTitle").textContent = name;

    document.getElementById("detailsDescription").textContent = description;

    document.getElementById("detailsModal").classList.add("show");
}


// CLOSE POPUP
function closeDetails() {

    document.getElementById("detailsModal").classList.remove("show");

}


// SEARCH WHEN PRESSING ENTER
document.getElementById("exploreSearch").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchPlaces(this.value.trim());
    }

});




// LOAD CATEGORY FROM HOME PAGE

const params = new URLSearchParams(window.location.search);
const categoryFromHome = params.get("category");

if (categoryFromHome) {
    const categoryButton = Array.from(
        document.querySelectorAll(".filter-btn")
    ).find(button =>
        button.getAttribute("onclick").includes(
            "'" + categoryFromHome + "'"
        )
    );

    if (categoryButton) {
        filterCategory(categoryFromHome, categoryButton);
    }
}

// HOME PAGE DESTINATION SEARCH
function searchDestination() {
    const searchInput = document.getElementById("destinationSearch");
    const destination = searchInput.value.trim();

    if (destination === "") {
        alert("Please enter a destination!");
        searchInput.focus();
        return;
    }

    window.location.href =
        "explore.html?search=" + encodeURIComponent(destination);
}

// LOAD DESTINATION SEARCH FROM HOME PAGE
const searchFromHome = params.get("search");

if (searchFromHome) {
    const searchInput = document.getElementById("exploreSearch");

    if (searchInput) {
        searchInput.value = searchFromHome;
    }

    document.getElementById("destinationGrid").style.display = "none";
    document.getElementById("noResults").hidden = true;

    searchPlaces(searchFromHome);
}

// LIVE SEARCH FOR PLACES IN ANY LOCATION
async function searchPlaces(query) {
    const resultsSection = document.getElementById("liveResultsSection");
    const resultsContainer = document.getElementById("liveResults");
    const resultsTitle = document.getElementById("liveResultsTitle");

    resultsSection.style.display = "block";
    resultsTitle.textContent = "Searching places in " + query + "...";
    resultsContainer.innerHTML = "";

    try {
        // Find the searched location
        const geoResponse = await fetch(
            "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=" +
            encodeURIComponent(query)
        );

        const locations = await geoResponse.json();
        resultsTitle.textContent = "Location found! Loading tourist attractions...";
        if (locations.length === 0) {
            resultsTitle.textContent = "Location not found";
            return;
        }

        const location = locations[0];

        // Find tourist attractions within 15 km
        const overpassQuery = `
            [out:json][timeout:25];
            (
                node["tourism"~"attraction|museum|viewpoint|zoo|theme_park"]
                (around:15000,${location.lat},${location.lon});
                way["tourism"~"attraction|museum|viewpoint|zoo|theme_park"]
                (around:15000,${location.lat},${location.lon});
                relation["tourism"~"attraction|museum|viewpoint|zoo|theme_park"]
                (around:15000,${location.lat},${location.lon});
            );
            out center tags;
        `;

       const placesResponse = await fetch(
    "https://ovp.dresel.systems/api-as/interpreter",
    {
        method: "POST",
        body: new URLSearchParams({
            data: overpassQuery
        })
    }
);

if (!placesResponse.ok) {
    throw new Error("Places server unavailable: " + placesResponse.status);
}

const placesData = await placesResponse.json();

if (placesData.remark) {
    throw new Error(placesData.remark);
}

        resultsContainer.innerHTML = "";

        const places = placesData.elements;
        if (!places) {
    throw new Error("Invalid response from places server");
}

        resultsTitle.textContent =
            "Tourist Attractions in " + query;

        if (places.length === 0) {
            resultsContainer.textContent =
                "No tourist attractions found for this location.";
            return;
        }

        places.forEach(place => {
            const name = place.tags.name;

            if (!name) return;

            const card = document.createElement("div");
            card.className = "explore-card";

            const info = document.createElement("div");
            info.className = "explore-card-info";

            const heading = document.createElement("h3");
            heading.textContent = name;

            const category = document.createElement("p");
            category.textContent =
                place.tags.tourism || "Tourist Attraction";

            const address = document.createElement("p");
            address.textContent =
                place.tags["addr:city"] || query;

            info.append(heading, category, address);
card.appendChild(info);

// Make the card clickable
card.style.cursor = "pointer";

card.addEventListener("click", function() {
    showPlaceDetails(place, query);
});

resultsContainer.appendChild(card);
        });

   } catch (error) {
    resultsTitle.textContent = "Error: " + error.message;
    console.error("Place Search Error:", error);
}
// SHOW FAMOUS PLACE DETAILS
async function showPlaceDetails(place, city) {

    const name = place.tags.name;
    const modal = document.getElementById("placeDetailsModal");

    modal.style.display = "block";
    // GET EXACT PLACE COORDINATES
const latitude = place.lat || place.center?.lat;
const longitude = place.lon || place.center?.lon;

if (latitude && longitude) {
    setTimeout(() => {

        if (placeMap) {
            placeMap.remove();
        }

        placeMap = L.map("placeDetailsMap").setView(
            [latitude, longitude], 16
        );

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors"
        }).addTo(placeMap);

        L.marker([latitude, longitude])
            .addTo(placeMap)
            .bindPopup(name)
            .openPopup();

    }, 200);
}

    document.getElementById("placeDetailsTitle").textContent = name;
    document.getElementById("placeDetailsCategory").textContent =
        place.tags.tourism || "Tourist Attraction";

    document.getElementById("placeDetailsAbout").textContent =
        "Loading information...";

    document.getElementById("placeDetailsFamous").textContent =
        "Loading information...";

    document.getElementById("placeDetailsVisit").textContent =
        "Loading information...";

    document.getElementById("placeDetailsActivities").textContent =
        "Sightseeing and exploring the location.";

    document.getElementById("placeDetailsBestTime").textContent =
        "Check local visiting hours and seasonal conditions.";

    try {

        const response = await fetch(
            "https://en.wikipedia.org/api/rest_v1/page/summary/" +
            encodeURIComponent(name)
        );

        if (!response.ok) {
            throw new Error("Information not available");
        }

        const data = await response.json();

        const about = data.extract ||
            "Detailed information is not available for this place.";

        document.getElementById("placeDetailsAbout").textContent = about;

        document.getElementById("placeDetailsFamous").textContent =
            data.description || about;

        document.getElementById("placeDetailsVisit").textContent =
            "Visit " + name + " to explore its history, local culture and attractions.";

    } catch (error) {

        document.getElementById("placeDetailsAbout").textContent =
            "Information is currently unavailable.";

        document.getElementById("placeDetailsFamous").textContent =
            "More information about this attraction could not be retrieved.";

        document.getElementById("placeDetailsVisit").textContent =
            "Explore the location and its surroundings.";

        console.error("Place Details Error:", error);
    }
}


// CLOSE PLACE DETAILS
function closePlaceDetails() {
    document.getElementById("placeDetailsModal").style.display = "none";
}
}
