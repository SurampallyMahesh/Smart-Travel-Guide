// ---------------------------------------------------------
// 1. YOUR OWN DESTINATIONS (hand-written details)
// ---------------------------------------------------------

const curated = {

    goa: {
        name: "Goa",
        location: "Goa, India",
        description: "Goa is famous for its beautiful beaches, Portuguese architecture, nightlife and delicious seafood. It is one of India's most popular holiday destinations.",

        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200",

        bestTime: "November to February",
        season: "Winter is generally pleasant and suitable for beach activities and sightseeing.",

        attractions: [
            {
                name: "Baga Beach",
                description: "A popular beach known for water sports and nightlife.",
                image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600"
            },
            {
                name: "Fort Aguada",
                description: "A historic Portuguese fort with beautiful sea views.",
                image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600"
            },
            {
                name: "Dudhsagar Falls",
                description: "A spectacular waterfall surrounded by greenery.",
                image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600"
            }
        ],

        starts: [
            { name: "Panaji (city centre)", query: "Panaji, Goa" },
            { name: "Calangute Beach", query: "Calangute Beach, Goa" },
            { name: "Madgaon Railway Station", query: "Madgaon Railway Station, Goa" },
            { name: "Goa Airport (Dabolim)", query: "Dabolim Airport, Goa" }
        ],

        places: [
            { name: "Baga Beach", description: "Water sports, shacks and nightlife.", query: "Baga Beach, Goa" },
            { name: "Fort Aguada", description: "17th-century Portuguese fort with sea views.", query: "Fort Aguada, Goa" },
            { name: "Basilica of Bom Jesus", description: "UNESCO World Heritage church in Old Goa.", query: "Basilica of Bom Jesus, Goa" },
            { name: "Anjuna Beach", description: "Famous for its flea market and sunsets.", query: "Anjuna Beach, Goa" },
            { name: "Chapora Fort", description: "Hilltop fort with wide views of the coast.", query: "Chapora Fort, Goa" },
            { name: "Dudhsagar Falls", description: "Tall waterfall surrounded by green forest.", query: "Dudhsagar Falls, Goa" }
        ]
    },

    manali: {
        name: "Manali",
        location: "Himachal Pradesh, India",
        description: "Manali is a beautiful hill station surrounded by mountains, forests and rivers. It is popular for adventure activities and scenic landscapes.",

        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200",

        bestTime: "March to June and December to February",
        season: "Summer is suitable for sightseeing, while winter attracts visitors interested in snow.",

        attractions: [
            {
                name: "Solang Valley",
                description: "Famous for snow activities and adventure sports.",
                image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600"
            },
            {
                name: "Hadimba Temple",
                description: "An ancient wooden temple surrounded by cedar forests.",
                image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=600"
            },
            {
                name: "Rohtang Pass",
                description: "A mountain pass known for spectacular Himalayan views.",
                image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
            }
        ],

        starts: [
            { name: "Mall Road, Manali", query: "Mall Road, Manali" },
            { name: "Old Manali", query: "Old Manali, Himachal Pradesh" },
            { name: "Manali Bus Stand", query: "Manali Bus Stand, Himachal Pradesh" },
            { name: "Kullu–Manali Airport (Bhuntar)", query: "Kullu Manali Airport, Bhuntar" }
        ],

        places: [
            { name: "Hadimba Temple", description: "Ancient wooden temple inside a cedar forest.", query: "Hadimba Devi Temple, Manali" },
            { name: "Vashisht Hot Springs", description: "Village with temples and natural hot water springs.", query: "Vashisht Temple, Manali" },
            { name: "Jogini Waterfall", description: "A short trek from Vashisht to a mountain waterfall.", query: "Jogini Waterfall, Manali" },
            { name: "Solang Valley", description: "Paragliding, ropeway and snow activities.", query: "Solang Valley, Manali" },
            { name: "Rohtang Pass", description: "High mountain pass (permit needed, closed in winter).", query: "Rohtang Pass, Himachal Pradesh" }
        ]
    },

    jaipur: {
        name: "Jaipur",
        location: "Rajasthan, India",
        description: "Jaipur, also called the Pink City, is famous for royal palaces, historic forts, colourful markets and traditional Rajasthani culture.",

        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200",

        bestTime: "October to March",
        season: "Winter offers more comfortable weather for exploring forts, palaces and local markets.",

        attractions: [
            {
                name: "Hawa Mahal",
                description: "A famous palace known for its beautiful pink architecture.",
                image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=600"
            },
            {
                name: "Amber Fort",
                description: "A historic hilltop fort with impressive architecture.",
                image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?w=600"
            },
            {
                name: "City Palace",
                description: "A royal complex featuring museums and courtyards.",
                image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600"
            }
        ],

        starts: [
            { name: "Jaipur Junction Railway Station", query: "Jaipur Junction Railway Station" },
            { name: "Jaipur Airport", query: "Jaipur International Airport" },
            { name: "Hawa Mahal", query: "Hawa Mahal, Jaipur" },
            { name: "City Palace", query: "City Palace, Jaipur" }
        ],

        places: [
            { name: "Hawa Mahal", description: "The Palace of Winds with its honeycomb front.", query: "Hawa Mahal, Jaipur" },
            { name: "City Palace", description: "Royal palace complex with museums and courtyards.", query: "City Palace, Jaipur" },
            { name: "Jantar Mantar", description: "18th-century observatory with giant instruments.", query: "Jantar Mantar, Jaipur" },
            { name: "Jal Mahal", description: "Palace in the middle of Man Sagar Lake.", query: "Jal Mahal, Jaipur" },
            { name: "Amber Fort", description: "Hilltop fort with courtyards and mirror work.", query: "Amber Fort, Jaipur" },
            { name: "Nahargarh Fort", description: "Hill fort with sunset views over the city.", query: "Nahargarh Fort, Jaipur" }
        ]
    }
};


// ---------------------------------------------------------
// 2. POPULAR PLACE LISTS (dropdown + instant suggestions)
//    You can still search ANY other place by typing it.
// ---------------------------------------------------------

const indiaPlaces = [
    "Goa", "Manali", "Jaipur", "Kerala", "Hyderabad", "Charminar",
    "Delhi", "Mumbai", "Agra", "Taj Mahal", "Varanasi", "Udaipur",
    "Jodhpur", "Jaisalmer", "Shimla", "Darjeeling", "Rishikesh", "Leh",
    "Srinagar", "Ooty", "Munnar", "Mysore", "Hampi", "Amritsar", "Kolkata",
    "Chennai", "Pondicherry", "Andaman and Nicobar Islands", "Gangtok",
    "Coorg", "Nainital", "Mussoorie", "Khajuraho", "Tirupati", "Ajanta Caves",
    "Bengaluru", "Pune", "Lucknow", "Ahmedabad", "Rann of Kutch",
    "Kodaikanal", "Alleppey", "Madurai", "Rameswaram", "Puri", "Bodh Gaya",
    "Ranthambore National Park", "Lakshadweep", "Konark Sun Temple",
    "Golden Temple"
];

const worldPlaces = [
    "Paris", "London", "Dubai", "Singapore", "Bangkok", "Bali", "Tokyo",
    "Kyoto", "New York City", "Rome", "Venice", "Switzerland", "Maldives",
    "Istanbul", "Sydney", "Cairo", "Barcelona", "Amsterdam", "Santorini",
    "Phuket", "Kuala Lumpur", "Hong Kong", "Seoul", "Los Angeles",
    "San Francisco", "Prague", "Vienna", "Athens", "Cape Town", "Mauritius",
    "Sri Lanka", "Nepal", "Bhutan", "Eiffel Tower", "Machu Picchu",
    "Rio de Janeiro", "Bora Bora", "Iceland", "Hanoi", "Vietnam", "Berlin",
    "Lisbon", "Budapest", "Dublin", "Toronto", "Vancouver", "Beijing",
    "Shanghai", "Great Wall of China", "Petra", "Marrakesh", "Zanzibar",
    "Fiji", "New Zealand", "Queenstown"
];


// ---------------------------------------------------------
// 3. PAGE ELEMENTS AND STATE
// ---------------------------------------------------------

const destinationSelect = document.getElementById("destinationSelect");
const searchInput = document.getElementById("destinationSearch");
const searchBtn = document.getElementById("searchBtn");
const searchStatus = document.getElementById("searchStatus");
const suggestionBox = document.getElementById("suggestions");
const startSelect = document.getElementById("startSelect");
const placesList = document.getElementById("placesList");
const mapFrame = document.getElementById("mapFrame");
const openMapLink = document.getElementById("openMapLink");
const routeLabel = document.getElementById("routeLabel");

let current = null;          // the destination being shown
let currentStart = null;     // the starting point for the road map
let currentPlaceIndex = 0;   // the selected place in the list
let searchToken = 0;         // used to ignore old search results

let suggestionItems = [];    // the suggestions currently shown
let activeSuggestion = -1;   // the suggestion highlighted with the arrow keys
let suggestTimer = null;     // waits a moment while you type
let suggestToken = 0;        // used to ignore old suggestion results


// Fill the dropdown (India and International groups)

function fillDropdown() {

    const first = document.createElement("option");
    first.value = "";
    first.textContent = "Choose a popular place";
    destinationSelect.appendChild(first);

    [
        { label: "India", list: indiaPlaces },
        { label: "International", list: worldPlaces }
    ].forEach(function (group) {

        const optgroup = document.createElement("optgroup");
        optgroup.label = group.label;

        group.list.forEach(function (name) {
            const option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            optgroup.appendChild(option);
        });

        destinationSelect.appendChild(optgroup);

    });

}

fillDropdown();


// ---------------------------------------------------------
// 4. SMALL HELPERS
// ---------------------------------------------------------

function makeEl(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
        element.className = className;
    }
    if (text !== undefined) {
        element.textContent = text;
    }
    return element;
}

function titleCase(text) {
    return text.replace(/\w\S*/g, function (word) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
}

function uniqueJoin(parts) {
    const result = [];
    parts.forEach(function (part) {
        if (part && result.indexOf(part) === -1) {
            result.push(part);
        }
    });
    return result.join(", ");
}

function findCurated(term) {
    const wanted = term.trim().toLowerCase();
    return Object.values(curated).find(function (item) {
        return item.name.toLowerCase() === wanted;
    });
}

// Keep the dropdown in step with what was searched
function syncDropdown(term) {
    const match = Array.from(destinationSelect.options).find(function (option) {
        return option.value.toLowerCase() === term.toLowerCase();
    });
    destinationSelect.value = match ? match.value : "";
}


// ---------------------------------------------------------
// 5. SEARCH SUGGESTIONS (like Google Maps)
// ---------------------------------------------------------

// Instant matches from the popular place lists
function localMatches(text) {

    const wanted = text.toLowerCase();
    const results = [];

    function add(list, label) {
        list.forEach(function (name) {
            if (name.toLowerCase().indexOf(wanted) !== -1) {
                results.push({
                    title: name,
                    description: label,
                    starts: name.toLowerCase().indexOf(wanted) === 0
                });
            }
        });
    }

    add(indiaPlaces, "Popular place in India");
    add(worldPlaces, "Popular international place");

    // Names that start with the typed text come first
    results.sort(function (a, b) {
        return Number(b.starts) - Number(a.starts);
    });

    return results.slice(0, 4);

}

// Matches from all over the world (free OpenStreetMap-based search)
async function fetchPlaceSuggestions(text) {

    const response = await fetch(
        "https://photon.komoot.io/api/?q=" + encodeURIComponent(text) +
        "&limit=8&lang=en"
    );

    const data = await response.json();
    const seen = {};
    const results = [];

    (data.features || []).forEach(function (feature) {

        const p = feature.properties || {};

        if (!p.name || !feature.geometry) {
            return;
        }

        const area = p.city || p.county || p.district;

        const parts = [];
        [area, p.state, p.country].forEach(function (part) {
            if (part && part !== p.name && parts.indexOf(part) === -1) {
                parts.push(part);
            }
        });

        const description = parts.join(", ");
        const key = (p.name + "|" + description).toLowerCase();

        if (seen[key]) {
            return;
        }
        seen[key] = true;

        results.push({
            title: p.name,
            description: description,
            state: p.state || "",
            country: p.country || "",
            lat: feature.geometry.coordinates[1],
            lon: feature.geometry.coordinates[0]
        });

    });

    return results;

}

function mergeSuggestions(local, online) {

    const onlineTitles = online.map(function (item) {
        return item.title.toLowerCase();
    });

    // Online results first, then popular places not already listed
    const extra = local.filter(function (item) {
        return onlineTitles.indexOf(item.title.toLowerCase()) === -1;
    });

    return online.concat(extra).slice(0, 8);

}

function renderSuggestions(items) {

    suggestionItems = items;
    activeSuggestion = -1;
    suggestionBox.innerHTML = "";

    if (items.length === 0) {
        hideSuggestions();
        return;
    }

    items.forEach(function (item, index) {

        const row = makeEl("li", "suggestion");

        row.appendChild(makeEl("div", "sugg-icon", "📍"));

        const text = makeEl("div", "sugg-text");
        text.appendChild(makeEl("div", "sugg-title", item.title));

        if (item.description) {
            text.appendChild(makeEl("div", "sugg-desc", item.description));
        }

        row.appendChild(text);

        // mousedown keeps the typing box from losing focus before the click
        row.addEventListener("mousedown", function (event) {
            event.preventDefault();
            chooseSuggestion(index);
        });

        suggestionBox.appendChild(row);

    });

    suggestionBox.classList.add("show");

}

function hideSuggestions() {
    suggestionBox.classList.remove("show");
    activeSuggestion = -1;
}

function highlightSuggestion(index) {

    const rows = suggestionBox.querySelectorAll(".suggestion");

    if (rows.length === 0) {
        return;
    }

    if (index < 0) {
        index = rows.length - 1;
    }
    if (index >= rows.length) {
        index = 0;
    }

    rows.forEach(function (row) {
        row.classList.remove("active");
    });

    rows[index].classList.add("active");
    rows[index].scrollIntoView({ block: "nearest" });

    activeSuggestion = index;

}

function chooseSuggestion(index) {

    const item = suggestionItems[index];

    if (!item) {
        return;
    }

    hideSuggestions();
    searchPlace(item.title, true, item);

}


// ---------------------------------------------------------
// 6. FIND FAMOUS PLACES FOR ANY SEARCH (uses Wikipedia)
// ---------------------------------------------------------

const pageFields = "&prop=pageimages%7Cextracts" +
    "&piprop=thumbnail&pithumbsize=600" +
    "&exintro=1&explaintext=1&exsentences=1&exlimit=max" +
    "&format=json&origin=*";

async function fetchPages(url) {

    const response = await fetch(url);
    const data = await response.json();

    if (!data.query || !data.query.pages) {
        return [];
    }

    return Object.values(data.query.pages).sort(function (a, b) {
        return a.index - b.index;
    });

}

function isUsefulPage(page, placeName) {

    if (!page.thumbnail) {
        return false;
    }

    if (page.title.toLowerCase() === placeName.toLowerCase()) {
        return false;
    }

    // Skip general articles that are not places to visit
    return !/^(list of|tourism in|transport|economy|demographics|history of|culture of|geography of|climate of)/i
        .test(page.title);

}

async function getPlaceInfo(term, hint) {

    const info = {
        found: false,
        name: hint ? hint.title : titleCase(term),
        mapName: hint
            ? uniqueJoin([hint.title, hint.state, hint.country])
            : term,
        location: hint ? hint.description || "" : "",
        description: "Here are the famous places in " +
            (hint ? hint.title : titleCase(term)) +
            ". Use the road map below to see them on the map and plan your route.",
        image: "",
        imageFallback: "",
        bestTime: "Check the season before you travel",
        season: "Weather and crowds change through the year, so check a local forecast and the latest travel advice before booking.",
        attractions: [],
        starts: [{ name: (hint ? hint.title : titleCase(term)) + " (centre)", query: term }],
        places: []
    };

    let coords = null;

    // A place chosen from the suggestions already has coordinates
    if (hint && hint.lat !== undefined) {
        coords = { lat: hint.lat, lon: hint.lon };
        info.found = true;
    }

    // Step 1: details and photo. Try the name, then name + state/country
    const titles = [term];

    if (hint && hint.state) {
        titles.push(term + ", " + hint.state);
    }
    if (hint && hint.country) {
        titles.push(term + ", " + hint.country);
    }

    for (const title of titles) {

        try {
            const response = await fetch(
                "https://en.wikipedia.org/api/rest_v1/page/summary/" +
                encodeURIComponent(title.trim().replace(/ /g, "_"))
            );

            if (!response.ok) {
                continue;
            }

            const data = await response.json();

            if (data.type === "disambiguation") {
                continue;
            }

            info.found = true;
            info.name = data.title || info.name;

            if (data.description) {
                info.location = data.description;
            }

            if (data.extract) {
                info.description = data.extract;
            }

            if (data.thumbnail && data.thumbnail.source) {
                info.imageFallback = data.thumbnail.source;
                info.image = data.thumbnail.source.replace(/\/\d+px-/, "/1000px-");
            }

            if (!coords && data.coordinates) {
                coords = data.coordinates;
            }

            break;

        } catch (error) {
            // No internet or blocked: try the next name
        }

    }

    if (coords) {
        info.starts = [{
            name: info.name + " (centre)",
            query: coords.lat + "," + coords.lon
        }];
    }

    const seen = {};

    function addPages(pages) {
        pages.forEach(function (page) {

            if (info.attractions.length >= 8) {
                return;
            }

            if (!isUsefulPage(page, info.name) || seen[page.title]) {
                return;
            }

            seen[page.title] = true;

            const text = (page.extract || "").slice(0, 140);

            info.attractions.push({
                name: page.title,
                description: text,
                image: page.thumbnail.source
            });

            info.places.push({
                name: page.title,
                description: text || "Famous place",
                query: page.title + ", " + info.name
            });

        });
    }

    // Step 2: famous places close to this spot (good for cities and landmarks)
    if (coords) {
        try {
            const nearby = await fetchPages(
                "https://en.wikipedia.org/w/api.php?action=query" +
                "&generator=geosearch" +
                "&ggscoord=" + coords.lat + "%7C" + coords.lon +
                "&ggsradius=10000&ggslimit=30" + pageFields
            );
            addPages(nearby);
        } catch (error) {
            // continue with step 3
        }
    }

    // Step 3: for big areas (countries, states, islands) add famous places by search
    if (info.attractions.length < 6) {
        try {
            const searched = await fetchPages(
                "https://en.wikipedia.org/w/api.php?action=query" +
                "&generator=search" +
                "&gsrsearch=" + encodeURIComponent(info.name + " tourist attractions") +
                "&gsrlimit=15" + pageFields
            );
            addPages(searched);
        } catch (error) {
            // The "All famous places" map still works
        }
    }

    // Step 4: yearly weather, used for the "Best Time to Visit" section
    if (coords) {
        try {
            info.climate = await fetchClimate(coords);
        } catch (error) {
            // the Best Time section will say the data is not available
        }
    }

    // Used for sunrise, sunset and the "Best Time of Day" section
    info.coords = coords;

    return info;
}

async function searchPlace(term, scrollToResult, hint) {

    term = term.trim();

    if (term === "") {
        searchStatus.textContent = "Please type a place name.";
        return;
    }

    searchInput.value = term;
    syncDropdown(term);

    // Stop any suggestion request that is still waiting
    hideSuggestions();
    clearTimeout(suggestTimer);
    suggestToken++;

    const token = ++searchToken;
    const known = findCurated(term);

    if (known) {

        searchStatus.textContent = "";
        displayDestination(known);

    } else {

        searchStatus.textContent = "Searching famous places in " + term + "...";

        let info = await getPlaceInfo(term, hint);

        // Typed a name and pressed Search: use the best matching place
        if (!info.found && !hint) {
            try {
                const options = await fetchPlaceSuggestions(term);
                if (options.length > 0) {
                    info = await getPlaceInfo(options[0].title, options[0]);
                }
            } catch (error) {
                // keep the first result
            }
        }

        if (token !== searchToken) {
            return;   // a newer search was started
        }

        displayDestination(info);

        searchStatus.textContent = info.found
            ? ""
            : "Could not find details for \"" + term + "\". Check the spelling or try a nearby city. The map below still works.";

    }

    if (scrollToResult) {
        document.getElementById("destination").scrollIntoView({ behavior: "smooth" });
    }

}


// ---------------------------------------------------------
// 7. SHOW THE DESTINATION ON THE PAGE
// ---------------------------------------------------------

function setHeroImage(src, fallback) {

    const img = document.getElementById("destinationImage");

    if (!src) {
        img.style.display = "none";
        return;
    }

    let triedFallback = false;

    img.style.display = "block";
    img.alt = current.name;

    img.onerror = function () {
        if (!triedFallback && fallback && img.src !== fallback) {
            triedFallback = true;
            img.src = fallback;
        } else {
            img.style.display = "none";
        }
    };

    img.src = src;
}

function displayDestination(data) {

    current = data;

    document.getElementById("destinationName").textContent = data.name;

    document.getElementById("destinationLocation").textContent =
        data.location ? "📍 " + data.location : "";

    document.getElementById("destinationDescription").textContent =
        data.description;

    setHeroImage(data.image, data.imageFallback);

    renderSeason(data);
    renderDayTime(data);


    // Display attractions

    const container = document.getElementById("attractionContainer");

    container.innerHTML = "";

    data.attractions.forEach(function (place) {

        const card = makeEl("div", "attraction-card");

        if (place.image) {
            const img = document.createElement("img");
            img.src = place.image;
            img.alt = place.name;
            img.onerror = function () {
                img.remove();
            };
            card.appendChild(img);
        }

        card.appendChild(makeEl("h3", "", place.name));

        if (place.description) {
            card.appendChild(makeEl("p", "", place.description));
        }

        container.appendChild(card);

    });

    if (data.attractions.length === 0) {
        container.appendChild(makeEl(
            "p",
            "no-results",
            "Use the road map below to see the famous places in " + data.name + "."
        ));
    }

    setupMap();

}


// ---------------------------------------------------------
// 8. NEARBY PLACES AND ROAD MAP
// ---------------------------------------------------------

function setupMap() {

    // Fill the starting point list
    startSelect.innerHTML = "";

    current.starts.forEach(function (start, index) {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = start.name;
        startSelect.appendChild(option);
    });

    const currentOption = document.createElement("option");
    currentOption.value = "current";
    currentOption.textContent = "📍 My current location";
    startSelect.appendChild(currentOption);

    currentStart = current.starts[0];
    currentPlaceIndex = 0;

    renderPlaces();
    updateMap();

}

function getMapPlaces() {

    // The first button always shows all famous places on the map
    const all = {
        name: "🗺️ All famous places",
        description: "See the top attractions on the map",
        explore: true
    };

    return [all].concat(current.places);

}

function renderPlaces() {

    placesList.innerHTML = "";

    getMapPlaces().forEach(function (place, index) {

        const button = makeEl("button", "place-btn");

        if (index === currentPlaceIndex) {
            button.classList.add("active");
        }

        button.appendChild(makeEl("strong", "", place.name));
        button.appendChild(makeEl("span", "", place.description));

        button.addEventListener("click", function () {
            currentPlaceIndex = index;
            renderPlaces();
            updateMap();
        });

        placesList.appendChild(button);

    });

}

function updateMap() {

    const place = getMapPlaces()[currentPlaceIndex];

    let embedUrl;
    let linkUrl;

    if (place.explore) {

        // Show the famous places of the destination on the map
        const search = "tourist attractions in " + current.mapName;

        embedUrl = "https://www.google.com/maps?q=" +
            encodeURIComponent(search) + "&output=embed";

        linkUrl = "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(search);

        routeLabel.textContent = "Famous places in " + current.name;

    } else if (currentStart.query === place.query) {

        // Start and destination are the same: show only the place
        embedUrl = "https://www.google.com/maps?q=" +
            encodeURIComponent(place.query) + "&output=embed";

        linkUrl = "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(place.query);

        routeLabel.textContent = place.name;

    } else {

        embedUrl = "https://www.google.com/maps?saddr=" +
            encodeURIComponent(currentStart.query) +
            "&daddr=" + encodeURIComponent(place.query) +
            "&output=embed";

        linkUrl = "https://www.google.com/maps/dir/?api=1&origin=" +
            encodeURIComponent(currentStart.query) +
            "&destination=" + encodeURIComponent(place.query) +
            "&travelmode=driving";

        routeLabel.textContent =
            "Route: " + currentStart.name + " → " + place.name;

    }

    mapFrame.src = embedUrl;
    openMapLink.href = linkUrl;

}

function changeStart() {

    if (startSelect.value === "current") {

        if (!navigator.geolocation) {
            alert("Your browser does not support location access. Please choose a starting point from the list.");
            resetStartSelect();
            return;
        }

        navigator.geolocation.getCurrentPosition(
            function (position) {
                currentStart = {
                    name: "Your current location",
                    query: position.coords.latitude + "," + position.coords.longitude
                };
                updateMap();
            },
            function () {
                alert("Could not get your location. Please allow location access, or choose a starting point from the list.");
                resetStartSelect();
            }
        );

    } else {

        currentStart = current.starts[Number(startSelect.value)];
        updateMap();

    }

}

function resetStartSelect() {

    const index = current.starts.indexOf(currentStart);

    startSelect.value = index === -1 ? "current" : index;

}


// ---------------------------------------------------------
// 9. EVENT LISTENERS
// ---------------------------------------------------------

// Choosing a place from the dropdown
destinationSelect.addEventListener("change", function () {
    if (destinationSelect.value !== "") {
        searchPlace(destinationSelect.value, true);
    }
});

// Typing in the search box shows suggestions
searchInput.addEventListener("input", function () {

    const text = searchInput.value.trim();

    clearTimeout(suggestTimer);

    if (text.length < 2) {
        suggestToken++;
        hideSuggestions();
        return;
    }

    // Show popular places instantly
    const local = localMatches(text);
    renderSuggestions(local);

    // Then add matches from all over the world
    const token = ++suggestToken;

    suggestTimer = setTimeout(async function () {

        try {
            const online = await fetchPlaceSuggestions(text);

            if (token !== suggestToken) {
                return;   // you kept typing, so ignore this result
            }

            renderSuggestions(mergeSuggestions(local, online));

        } catch (error) {
            // No internet: the popular places above are still shown
        }

    }, 300);

});

// Arrow keys, Enter and Escape
searchInput.addEventListener("keydown", function (event) {

    const isOpen = suggestionBox.classList.contains("show");

    if (event.key === "ArrowDown" && isOpen) {
        event.preventDefault();
        highlightSuggestion(activeSuggestion + 1);
    } else if (event.key === "ArrowUp" && isOpen) {
        event.preventDefault();
        highlightSuggestion(activeSuggestion - 1);
    } else if (event.key === "Enter") {
        if (isOpen && activeSuggestion >= 0) {
            chooseSuggestion(activeSuggestion);
        } else {
            searchPlace(searchInput.value, true);
        }
    } else if (event.key === "Escape") {
        hideSuggestions();
    }

});

// Show the suggestions again when you click back into the box
searchInput.addEventListener("focus", function () {
    if (suggestionItems.length > 0 && searchInput.value.trim().length >= 2) {
        suggestionBox.classList.add("show");
    }
});

// Clicking anywhere else closes the suggestions
document.addEventListener("click", function (event) {
    if (!event.target.closest(".search-wrap")) {
        hideSuggestions();
    }
});

// Search button
searchBtn.addEventListener("click", function () {
    searchPlace(searchInput.value, true);
});

startSelect.addEventListener("change", changeStart);


// ---------------------------------------------------------
// 10. BEST TIME TO VISIT (changes with today's date)
// ---------------------------------------------------------

const MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

const ratingLabels = [
    "",
    "Poor time to visit",
    "Not the best time to visit",
    "Average time to visit",
    "Good time to visit",
    "Excellent time to visit"
];

// Month scores for your own places: 1 = poor ... 5 = excellent (January to December)
const curatedSeason = {
    "Goa": {
        scores: [5, 5, 3, 3, 2, 2, 2, 2, 3, 3, 5, 5],
        high: "Clear blue skies, calm seas and lively beaches make Goa look its best.",
        mid: "Warm and humid with fewer crowds. The beaches are still enjoyable, but some shacks start to close.",
        low: "Heavy monsoon rain turns Goa lush green, but the seas are rough and many beach shacks are closed."
    },
    "Manali": {
        scores: [4, 4, 4, 5, 5, 4, 2, 2, 3, 3, 3, 4],
        high: "Clear mountain views, pleasant weather or fresh snow make Manali look its prettiest.",
        mid: "The weather is mixed, with some cold or rain. The views are still good on clear days.",
        low: "Monsoon rain can cause landslides and road closures, and clouds often hide the views."
    },
    "Jaipur": {
        scores: [5, 5, 4, 2, 1, 1, 2, 3, 3, 4, 5, 5],
        high: "Cool, clear days make the forts and palaces of Jaipur perfect for sightseeing and photos.",
        mid: "It is warmer or more humid, so plan your sightseeing for mornings and evenings.",
        low: "Very hot weather makes sightseeing tiring, so visit early in the morning or in the evening."
    }
};

// Weather of the last full year for any place (free Open-Meteo service)
async function fetchClimate(coords) {

    const year = new Date().getFullYear() - 1;

    const response = await fetch(
        "https://archive-api.open-meteo.com/v1/archive?latitude=" + coords.lat +
        "&longitude=" + coords.lon +
        "&start_date=" + year + "-01-01&end_date=" + year + "-12-31" +
        "&daily=temperature_2m_mean,precipitation_sum&timezone=GMT"
    );

    const data = await response.json();

    if (!data.daily || !data.daily.time) {
        return null;
    }

    const temp = [];
    const rain = [];
    const count = [];

    for (let i = 0; i < 12; i++) {
        temp.push(0);
        rain.push(0);
        count.push(0);
    }

    data.daily.time.forEach(function (day, i) {

        const m = Number(day.slice(5, 7)) - 1;
        const t = data.daily.temperature_2m_mean[i];
        const r = data.daily.precipitation_sum[i];

        if (t === null || t === undefined) {
            return;
        }

        temp[m] += t;
        rain[m] += r || 0;
        count[m]++;

    });

    const months = temp.map(function (sum, m) {
        return count[m] ? { temp: sum / count[m], rain: rain[m] } : null;
    });

    return months.indexOf(null) === -1 ? months : null;

}

// Score a month from 1 to 5: comfortable temperature and little rain score highest
function scoreMonth(c) {

    let tempPenalty = 0;

    if (c.temp < 18) {
        tempPenalty = (18 - c.temp) / 5;
    } else if (c.temp > 27) {
        tempPenalty = (c.temp - 27) / 5;
    }

    tempPenalty = Math.min(tempPenalty, 3);

    let rainPenalty = 0;

    if (c.rain > 300) {
        rainPenalty = 3;
    } else if (c.rain > 150) {
        rainPenalty = 2;
    } else if (c.rain > 60) {
        rainPenalty = 1;
    }

    return Math.max(1, Math.round(5 - tempPenalty - rainPenalty));

}

function getSeasonInfo(data) {

    const own = curatedSeason[data.name];

    if (own) {
        return {
            scores: own.scores,
            scenery: own,
            climate: null,
            note: "Based on the typical weather through the year."
        };
    }

    if (data.climate) {
        return {
            scores: data.climate.map(scoreMonth),
            scenery: null,
            climate: data.climate,
            note: "Estimated from last year's weather data for this place (Open-Meteo). Check a local forecast before you travel."
        };
    }

    return null;

}

// "November to February" style text for the best months
function bestMonthsText(scores) {

    const top = Math.max.apply(null, scores);
    const limit = top >= 4 ? 4 : top;
    const good = scores.map(function (s) {
        return s >= limit;
    });

    if (good.every(Boolean)) {
        return "All year round";
    }

    const ranges = [];

    for (let i = 0; i < 12; i++) {
        if (good[i] && !good[(i + 11) % 12]) {

            let end = i;

            while (good[(end + 1) % 12]) {
                end++;
            }

            ranges.push(
                end === i
                    ? MONTHS[i]
                    : MONTHS[i] + " to " + MONTHS[end % 12]
            );
        }
    }

    return ranges.join(" and ");

}

function sceneryText(score, name, scenery) {

    if (scenery) {
        return score >= 4 ? scenery.high : score === 3 ? scenery.mid : scenery.low;
    }

    if (score >= 4) {
        return "Comfortable weather and clear conditions, so " + name + " looks its best.";
    }

    if (score === 3) {
        return "The conditions are fair. You can still enjoy " + name + ", but the weather may not be ideal.";
    }

    return "The weather is usually uncomfortable (very hot, cold or rainy), so " + name + " may not look its best.";

}

function renderSeason(data) {

    const now = new Date();
    const month = now.getMonth();
    const info = getSeasonInfo(data);

    const label = document.getElementById("seasonNowLabel");
    const status = document.getElementById("seasonNowStatus");
    const text = document.getElementById("seasonNowText");
    const chart = document.getElementById("seasonChart");
    const bar = document.getElementById("monthBar");
    const best = document.getElementById("bestTime");
    const desc = document.getElementById("seasonDescription");
    const next = document.getElementById("seasonNext");
    const note = document.getElementById("seasonNote");

    label.textContent = "RIGHT NOW · " + MONTHS[month].toUpperCase() + " " + now.getFullYear();
    bar.innerHTML = "";

    if (!info) {

        status.textContent = "Seasonal data not available";
        status.className = "season-status";
        text.textContent = "Weather and crowds change through the year, so check a local forecast before you book.";
        chart.style.display = "none";
        best.textContent = "";
        desc.textContent = "";
        next.textContent = "";
        note.textContent = "";
        return;

    }

    chart.style.display = "block";

    // Rating for the current month
    const score = info.scores[month];

    status.textContent = ratingLabels[score];
    status.className = "season-status s" + score;

    let line = sceneryText(score, data.name, info.scenery);

    if (info.climate) {
        const c = info.climate[month];
        line += " Typically about " + Math.round(c.temp) + "°C with " +
            Math.round(c.rain) + " mm of rain this month.";
    }

    text.textContent = line;

    // Twelve month bars
    info.scores.forEach(function (s, i) {

        const col = makeEl("div", "month-col" + (i === month ? " now" : ""));
        col.title = MONTHS[i] + ": " + ratingLabels[s];

        const fill = makeEl("div", "month-fill s" + s);
        fill.style.height = (s * 18) + "px";

        col.appendChild(fill);
        col.appendChild(makeEl("span", "", MONTHS[i].slice(0, 3)));

        bar.appendChild(col);

    });

    // Best months
    const own = curatedSeason[data.name];

    best.textContent = "Best time to visit: " +
        (own ? data.bestTime : bestMonthsText(info.scores));

    desc.textContent = own
        ? data.season
        : "These months usually have comfortable temperatures and less rain, so the place looks its best.";

    // How long until (or how long) the best time
    const top = Math.max.apply(null, info.scores);
    const limit = top >= 4 ? 4 : top;

    if (info.scores[month] >= limit) {

        let end = month;

        while (info.scores[(end + 1) % 12] >= limit && end - month < 11) {
            end++;
        }

        next.textContent = end - month >= 11
            ? "This place is lovely all year round."
            : "You are in the best window right now. It lasts until the end of " +
              MONTHS[end % 12] + ".";

    } else {

        let k = 1;

        while (info.scores[(month + k) % 12] < limit) {
            k++;
        }

        next.textContent = "The next best time starts in " + MONTHS[(month + k) % 12] +
            " (" + k + (k === 1 ? " month" : " months") + " from now).";

    }

    note.textContent = info.note;

}


// ---------------------------------------------------------
// 11. BEST TIME OF DAY (morning, afternoon, evening, night)
// ---------------------------------------------------------

const slotMeta = [
    { name: "Morning", range: "5 AM – 11 AM", start: "5 AM", icon: "🌅" },
    { name: "Afternoon", range: "11 AM – 4 PM", start: "11 AM", icon: "☀️" },
    { name: "Evening", range: "4 PM – 7 PM", start: "4 PM", icon: "🌇" },
    { name: "Night", range: "After 7 PM", start: "7 PM", icon: "🌙" }
];

const slotRatings = ["", "Poor", "Not ideal", "Fair", "Good", "Best"];

// Where your own places are (used for sunrise and sunset)
const curatedCoords = {
    "Goa": { lat: 15.4909, lon: 73.8278 },
    "Manali": { lat: 32.2396, lon: 77.1887 },
    "Jaipur": { lat: 26.9124, lon: 75.7873 }
};

// Hand-written timing tips: [score 1-5, tip] for morning, afternoon, evening, night
const dayTips = {
    "goa": [
        [4, "Calm beaches and quiet shacks make it easy to swim and relax."],
        [3, "Strong sun. Good for water sports, then rest or visit the churches."],
        [5, "Sunset on the beach (Baga, Anjuna) with golden light."],
        [5, "Beach shacks, music and nightlife are at their liveliest."]
    ],
    "manali": [
        [5, "Clear mountain views before the clouds roll in. Best for Solang and Rohtang trips."],
        [4, "Good for sightseeing and activities, though it can turn cloudy."],
        [3, "Mall Road and cafes are pleasant, but it gets cold."],
        [2, "Cold, and most activities have stopped."]
    ],
    "jaipur": [
        [5, "Cool and quiet. Amber Fort and Hawa Mahal glow in the morning light."],
        [2, "Hot and bright. Take a break or visit a museum."],
        [4, "Cooler air, busy bazaars and sunset views from the hill forts."],
        [4, "Forts are lit up, bazaars are lively, and Amber Fort has a light-and-sound show."]
    ],
    "charminar": [
        [3, "Quiet and good for photos, but most shops open later."],
        [2, "Hot and crowded, with harsh light."],
        [4, "Softer light, and the bazaar fills up."],
        [5, "Lit up after dark, with the bazaar and food stalls at their liveliest."]
    ],
    "taj mahal": [
        [5, "Sunrise gives soft light and the thinnest crowds."],
        [2, "Hot, bright and crowded."],
        [3, "Golden light for photos, but check the closing time. Entry stops before sunset."],
        [1, "Closed after sunset on regular days."]
    ],
    "eiffel tower": [
        [4, "Shorter queues and clear views from the top."],
        [3, "Busy, with long queues."],
        [5, "Sunset views over Paris from the top."],
        [5, "The tower sparkles for a few minutes at the top of every hour after dark."]
    ],
    "golden temple": [
        [5, "Peaceful early morning, with soft light on the golden dome and the pool."],
        [3, "Hot, but the community kitchen (langar) serves all day."],
        [4, "The lights come on as the sun sets."],
        [5, "The temple glows against the dark water."]
    ],
    "varanasi": [
        [5, "Sunrise boat rides on the Ganga and the ghats."],
        [2, "Hot, with crowded lanes."],
        [5, "The Ganga aarti at Dashashwamedh Ghat."],
        [3, "Quieter ghats, but take care in the narrow lanes."]
    ],
    "darjeeling": [
        [5, "Sunrise at Tiger Hill, with views of Kanchenjunga on clear days."],
        [3, "Clouds and mist often cover the peaks."],
        [3, "Cool, and Mall Road is lively."],
        [2, "Cold and quiet."]
    ],
    "bali": [
        [5, "Sunrise treks like Mount Batur and quiet beaches."],
        [3, "Hot. Good for pools, beach clubs and indoor spots."],
        [5, "Sunset at Uluwatu, Tanah Lot and Jimbaran."],
        [4, "Beach clubs, night markets and dinner by the sea."]
    ],
    "dubai": [
        [4, "Cooler and quiet outdoors."],
        [2, "Very hot for much of the year. Stay in malls and indoor attractions."],
        [5, "Sunset views and desert evening trips."],
        [5, "Skyline lights and the Dubai Fountain show."]
    ],
    "hampi": [
        [5, "Sunrise from the hills and cool walks among the temples."],
        [1, "Very hot among the rocks, with little shade."],
        [5, "Sunset from Hemakuta Hill over the boulders and the Virupaksha Temple."],
        [2, "Monuments close at sunset."]
    ]
};

// Guess the type of place for places without hand-written tips
const typeTips = {
    beach: [
        [4, "Calm sea, soft light and fewer people."],
        [3, "Strong sun and heat. Good for swimming and shade."],
        [5, "Sunset and golden light. The most popular time."],
        [3, "Dark and usually quiet. Stay in lit, busy areas."]
    ],
    religious: [
        [5, "Quieter and cooler, and often when prayers happen."],
        [3, "Busy and hot, with harsh light."],
        [4, "Soft light and evening prayers at many places."],
        [4, "Lit up at many places. Check visiting hours."]
    ],
    monument: [
        [5, "Soft light, cooler air and fewer crowds."],
        [2, "Hot, bright and crowded, with harsh photo light."],
        [4, "Golden light and cooler air. Check closing times."],
        [3, "Some monuments are lit up after dark. Check opening hours first."]
    ],
    nature: [
        [5, "Clear views, fresh air and active wildlife."],
        [4, "Good light for photos, but warmer."],
        [3, "Cooler and calm. Leave time to get back before dark."],
        [1, "Usually closed or unsafe after dark. Plan to be back before sunset."]
    ],
    museum: [
        [4, "Quieter right after opening."],
        [5, "Everything is open, with guides and all exhibits."],
        [3, "Fewer visitors, but check the closing time."],
        [1, "Usually closed."]
    ],
    city: [
        [3, "Quiet streets and cafes, but some shops open later."],
        [3, "Hot and busy. Good for museums and indoor spots."],
        [5, "Cooler, and markets and street food come alive."],
        [5, "Lights, dining and nightlife are at their best."]
    ],
    general: [
        [5, "Cooler, quieter and the best light for photos."],
        [3, "The warmest and busiest part of the day."],
        [4, "Golden light and cooler air."],
        [3, "Quieter. Check opening hours and safety first."]
    ]
};

function classifyPlace(text) {

    text = text.toLowerCase();

    if (/\b(beach|coast|island|bay|seaside|lagoon)\b/.test(text)) { return "beach"; }
    if (/\b(temple|mosque|church|cathedral|shrine|gurdwara|monastery|ghat)\b/.test(text)) { return "religious"; }
    if (/\b(fort|palace|castle|monument|tomb|mausoleum|minar|gate)\b/.test(text)) { return "monument"; }
    if (/\b(waterfall|national park|wildlife|lake|valley|mountain|hill station|trek|forest|glacier|volcano)\b/.test(text)) { return "nature"; }
    if (/\b(museum|gallery)\b/.test(text)) { return "museum"; }
    if (/\b(city|town|capital|village|metropolis|municipality)\b/.test(text)) { return "city"; }

    return null;

}

function getDayTimes(data) {

    const own = dayTips[data.name.toLowerCase()];

    if (own) {
        return {
            slots: own.map(function (s) { return { score: s[0], text: s[1] }; }),
            note: "Based on local knowledge of this place. Check opening hours before you go."
        };
    }

    const type = classifyPlace(data.name + " " + (data.location || "")) ||
        classifyPlace(data.description || "") ||
        "general";

    return {
        slots: typeTips[type].map(function (s) { return { score: s[0], text: s[1] }; }),
        note: "Estimated from the type of place. Check opening hours before you go."
    };

}

// Sunrise, sunset and the local time zone (free Open-Meteo service)
async function fetchSun(c) {

    const response = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=" + c.lat +
        "&longitude=" + c.lon +
        "&daily=sunrise,sunset&timezone=auto&forecast_days=1"
    );

    const data = await response.json();

    if (!data.daily || !data.daily.sunrise || !data.daily.sunrise[0] || !data.daily.sunset[0]) {
        return null;
    }

    return {
        rise: data.daily.sunrise[0].slice(11, 16),
        set: data.daily.sunset[0].slice(11, 16),
        offset: data.utc_offset_seconds
    };

}

function toMinutes(hhmm) {
    const parts = hhmm.split(":");
    return Number(parts[0]) * 60 + Number(parts[1]);
}

function formatMinutes(total) {

    total = ((total % 1440) + 1440) % 1440;

    const h = Math.floor(total / 60);
    const m = total % 60;
    const hour = h % 12 === 0 ? 12 : h % 12;

    return hour + ":" + String(m).padStart(2, "0") + " " + (h < 12 ? "AM" : "PM");

}

function slotOfHour(h) {

    if (h >= 5 && h < 11) { return 0; }
    if (h >= 11 && h < 16) { return 1; }
    if (h >= 16 && h < 19) { return 2; }

    return 3;

}

function drawDayTime(data) {

    const info = getDayTimes(data);
    const slots = info.slots;
    const sun = data.sun;

    const top = Math.max.apply(null, slots.map(function (s) { return s.score; }));
    const bestIndexes = [];

    slots.forEach(function (s, i) {
        if (s.score === top) {
            bestIndexes.push(i);
        }
    });

    // The time slot you are in right now, at that place
    let nowIndex = -1;
    let clock = "";

    if (sun && sun.offset !== undefined) {
        const local = new Date(Date.now() + sun.offset * 1000);
        const h = local.getUTCHours();
        const m = local.getUTCMinutes();

        nowIndex = slotOfHour(h);
        clock = formatMinutes(h * 60 + m);
    }

    document.getElementById("dayNowLabel").textContent = nowIndex >= 0
        ? "RIGHT NOW AT THIS PLACE · " + clock + " (LOCAL TIME)"
        : "TIME OF DAY";

    document.getElementById("dayBest").textContent =
        "Best time of day: " + bestIndexes.map(function (i) { return slotMeta[i].name; }).join(" and ");

    document.getElementById("dayBestText").textContent = bestIndexes.map(function (i) {
        return slotMeta[i].name + ": " + slots[i].text;
    }).join(" ");

    // What it means right now
    const nowLine = document.getElementById("dayNowLine");

    if (nowIndex >= 0) {

        if (slots[nowIndex].score === top) {
            nowLine.textContent = "Right now it's " + slotMeta[nowIndex].name.toLowerCase() +
                " here, which is the best time of day.";
        } else {

            let k = (nowIndex + 1) % 4;

            while (slots[k].score !== top) {
                k = (k + 1) % 4;
            }

            nowLine.textContent = "Right now it's " + slotMeta[nowIndex].name.toLowerCase() +
                " here (" + slotRatings[slots[nowIndex].score].toLowerCase() +
                "). The best time (" + slotMeta[k].name.toLowerCase() +
                ") starts around " + slotMeta[k].start + ".";
        }

    } else {
        nowLine.textContent = "";
    }

    // Sunrise, sunset and golden light
    const sunLine = document.getElementById("sunLine");

    if (sun) {
        const setMin = toMinutes(sun.set);

        sunLine.textContent = "🌅 Sunrise " + formatMinutes(toMinutes(sun.rise)) +
            "  ·  🌇 Sunset " + formatMinutes(setMin) +
            "  ·  Golden light about " + formatMinutes(setMin - 60) +
            " – " + formatMinutes(setMin);
    } else {
        sunLine.textContent = "";
    }

    // The four time slots
    const grid = document.getElementById("dayGrid");
    grid.innerHTML = "";

    slots.forEach(function (slot, i) {

        const card = makeEl(
            "div",
            "day-slot" + (i === nowIndex ? " now" : "") + (slot.score === top ? " is-best" : "")
        );

        if (i === nowIndex) {
            card.appendChild(makeEl("span", "day-tag", slot.score === top ? "NOW · BEST" : "NOW"));
        }

        card.appendChild(makeEl("div", "day-icon", slotMeta[i].icon));
        card.appendChild(makeEl("h4", "", slotMeta[i].name));
        card.appendChild(makeEl("div", "day-range", slotMeta[i].range));
        card.appendChild(makeEl("div", "day-badge s" + slot.score, slotRatings[slot.score]));
        card.appendChild(makeEl("p", "", slot.text));

        grid.appendChild(card);

    });

    document.getElementById("dayNote").textContent = info.note;

}

function renderDayTime(data) {

    drawDayTime(data);

    const coords = data.coords || curatedCoords[data.name];

    // Load sunrise, sunset and local time once for each place
    if (coords && !data.sunLoaded) {

        data.sunLoaded = true;

        fetchSun(coords).then(function (sun) {
            data.sun = sun;

            if (current === data) {
                drawDayTime(data);
            }
        }).catch(function () {
            // No internet: the time slots are still shown
        });

    }

}

// Keep the "NOW" slot up to date while the page stays open
setInterval(function () {
    if (current) {
        drawDayTime(current);
    }
}, 60000);


// ---------------------------------------------------------
// 12. INITIAL PAGE LOADING
// ---------------------------------------------------------

destinationSelect.value = "Goa";
displayDestination(curated.goa);