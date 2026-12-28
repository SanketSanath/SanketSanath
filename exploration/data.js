/**
 * data.js — Exploration content
 *
 * Edit this file to update the map and trip stories. No HTML or CSS changes
 * are needed when adding a place or a trip.
 *
 * VISITED_PLACES entry:
 *   name  {string} Place name
 *   state {string} State or country
 *   lat   {number} Latitude
 *   lng   {number} Longitude
 *   visitDates {string[]} Optional dates, one per visit, in YYYY-MM or YYYY-MM-DD format
 *                        depending on the precision recorded in the travel log.
 *
 * VISITED_AREAS entry:
 *   name   {string} Short label shown when the revealed area is hovered
 *   state  {string} State or country shown when the revealed area is hovered
 *   points {{ lat: number, lng: number }[]} Four or more boundary points,
 *          listed in perimeter order (clockwise or anticlockwise). The
 *          polygon they form is revealed.
 *          Use an area instead of several nearby VISITED_PLACES markers when
 *          you want one clean reveal rather than cramped hover targets.
 *
 * TRIPS entry:
 *   id         {string} Stable link identifier for trip details
 *   title      {string} Trip heading
 *   label      {string} Short trip category or location label
 *   date       {string} Month visited in YYYY-MM format; use "" until known
 *   route      {string[]} Stops in travel order
 *   destinations {string[]} Optional visited destinations, excluding transit stops
 *   transport  {string} Optional mode of travel
 *   story      {string} Short personal memory; use "" until ready
 */

const VISITED_PLACES = [
    { name: "Bhimavaram", state: "Andhra Pradesh", lat: 16.53, lng: 81.50, visitDates: ["2019-03"] },
//    { name: "Araria", state: "Bihar", lat: 26.15, lng: 87.45 },
    { name: "Bhagalpur", state: "Bihar", lat: 25.25, lng: 87.00 },
    { name: "Bodh Gaya", state: "Bihar", lat: 24.6963, lng: 84.9938, visitDates: ["2026-12-25"] },
    { name: "Nalanda", state: "Bihar", lat: 25.1, lng: 85.45, visitDates: ["2026-12-27"] },
    { name: "Pawapuri", state: "Bihar", lat: 25.089, lng: 85.5339, visitDates: ["2026-12-28"] },
    { name: "Darbhanga", state: "Bihar", lat: 26.15, lng: 85.90 },
//    { name: "Madhepura", state: "Bihar", lat: 25.92, lng: 87.00 },
    { name: "Rajgir", state: "Bihar", lat: 25.00, lng: 85.40, visitDates: ["2018-09"] },
    { name: "Patna", state: "Bihar", lat: 25.60, lng: 85.15 },
//    { name: "Saharsa", state: "Bihar", lat: 25.88, lng: 86.60 },
    { name: "Siwan", state: "Bihar", lat: 26.22, lng: 84.36 },
//    { name: "Supaul", state: "Bihar", lat: 26.12, lng: 86.60 },
//    { name: "Home", state: "Bihar", lat: 26.41, lng: 87.02 },

//    { name: "Delhi", state: "Delhi", lat: 28.65, lng: 77.23 },
    { name: "Goa", state: "Goa", lat: 15.25, lng: 73.90, visitDates: ["2023-11"] },
//    { name: "Gurugram", state: "Haryana", lat: 28.46, lng: 77.03 },
    { name: "Shimla", state: "Himachal Pradesh", lat: 31.10, lng: 77.17, visitDates: ["2023-06"] },
    { name: "Jammu", state: "Jammu and Kashmir", lat: 32.73, lng: 74.87, visitDates: ["2024-09"] },
    { name: "Udhampur", state: "Jammu and Kashmir", lat: 32.92, lng: 75.14, visitDates: ["2024-09"] },
    { name: "Bangalore", state: "Karnataka", lat: 12.97, lng: 77.59, visitDates: ["2020-01"] },
    { name: "Mumbai", state: "Maharashtra", lat: 19.08, lng: 72.88, visitDates: ["2025-01"] },
    { name: "Shirdi", state: "Maharashtra", lat: 19.76, lng: 74.46 },
    { name: "Konark", state: "Odisha", lat: 19.89, lng: 86.08, visitDates: ["2018-04"] },
    { name: "Puri", state: "Odisha", lat: 19.81, lng: 85.83, visitDates: ["2018-04"] },
    { name: "Tijara", state: "Rajasthan", lat: 27.95, lng: 76.81, visitDates: ["2025-07"] },
    { name: "Alwar", state: "Rajasthan", lat: 27.56, lng: 76.62, visitDates: ["2025-07"] },
    { name: "Jodhpur", state: "Rajasthan", lat: 26.30, lng: 73.02, visitDates: ["2024-01"] },
    { name: "Bhangarh", state: "Rajasthan", lat: 27.09, lng: 76.29, visitDates: ["2025-07"] },
    { name: "Chittorgarh", state: "Rajasthan", lat: 24.88, lng: 74.64, visitDates: ["2026-08"] },
    { name: "Kumbhalgarh", state: "Rajasthan", lat: 25.15, lng: 73.58, visitDates: ["2026-08"] },
    { name: "Udaipur", state: "Rajasthan", lat: 24.58, lng: 73.68, visitDates: ["2026-08"] },
    { name: "Haldighati Mountain", state: "Rajasthan", lat: 24.892869, lng: 73.7024123 },
    { name: "Chennai", state: "Tamil Nadu", lat: 13.08, lng: 80.27 },

    { name: "Chakrata", state: "Uttarakhand", lat: 30.70, lng: 77.86, visitDates: ["2025-11"] },
    { name: "Ramnagar (Jim Corbett)", state: "Uttarakhand", lat: 29.41, lng: 79.13, visitDates: ["2025-09"] },
    { name: "Rishikesh", state: "Uttarakhand", lat: 30.08, lng: 78.22, visitDates: ["2025-10", "2026-10"] },
    { name: "Nainital", state: "Uttarakhand", lat: 29.39, lng: 79.45, visitDates: ["2025-09"] },
    { name: "Bhimtal", state: "Uttarakhand", lat: 29.35, lng: 79.556 },
    { name: "Pithoragarh", state: "Uttarakhand", lat: 29.5904843, lng: 80.2102588, visitDates: ["2026-10"] },
    { name: "Munsyari", state: "Uttarakhand", lat: 30.0702815, lng: 80.2265238, visitDates: ["2026-10"] },
    { name: "Devprayag", state: "Uttarakhand", lat: 30.1458785, lng: 78.5953224, visitDates: ["2025-10"] },

    { name: "Agra", state: "Uttar Pradesh", lat: 27.18, lng: 78.01, visitDates: ["2024-03"] },
    { name: "Brijghat", state: "Uttar Pradesh", lat: 28.76, lng: 78.14 },
    { name: "Mathura", state: "Uttar Pradesh", lat: 27.49, lng: 77.67, visitDates: ["2024-03"] },
    { name: "Meerut", state: "Uttar Pradesh", lat: 28.98, lng: 77.71 },
    { name: "Varanasi", state: "Uttar Pradesh", lat: 25.32, lng: 83.00, visitDates: ["2023-12"] },

    { name: "Darjiling", state: "West Bengal", lat: 27.04, lng: 88.26, visitDates: ["2024-11"] },
    { name: "Mirik", state: "West Bengal", lat: 26.89, lng: 88.18, visitDates: ["2026-01"] },
    { name: "Kolkata", state: "West Bengal", lat: 22.57, lng: 88.36 },

    { name: "Itahari", state: "Nepal", lat: 26.66, lng: 87.27 },
    { name: "Kanyam", state: "Nepal", lat: 26.86, lng: 88.08, visitDates: ["2026-01"] },
//    { name: "Shree Antu", state: "Nepal", lat: 26.87, lng: 88.14 },
    { name: "Janakpur", state: "Nepal", lat: 26.75, lng: 85.85, visitDates: ["2026-02"] },
    { name: "Biratnagar", state: "Nepal", lat: 26.50, lng: 87.28 }
];

const VISITED_AREAS = [
    {
        name: "Home", state: "Bihar",
        points: [
            { lat: 26.65, lng: 86.45 }, // tl - Raj Biraj
            { lat: 26.65, lng: 87.50 },  // tr - Belwari
            { lat: 25.70, lng: 87.50 }, // br - Araria
            { lat: 25.70, lng: 86.45 }, // bl - Saharsa
        ]
    },
    {
        name: "Delhi NCR", state: "Delhi & Haryana",
        points: [
            { lat: 28.90, lng: 76.70 },
            { lat: 28.90, lng: 77.60 },
            { lat: 28.20, lng: 77.60 },
            { lat: 28.20, lng: 76.70 },
        ]
    }
];

const TRIPS = [
    {
        id: "magadha-2026-12",
        title: "Magadha Heritage Trip, Bihar",
        label: "Bihar",
        date: "2026-12-25",
        endDate: "2026-12-28",
        route: ["Bodh Gaya", "Nalanda", "Pawapuri"],
    },
    {
        id: "udaipur-2026-08",
        title: "Udaipur",
        label: "Rajasthan",
        date: "2026-08",
        route: ["Delhi", "Chittorgarh", "Kumbhalgarh", "Udaipur", "Delhi"],
        destinations: ["Chittorgarh", "Kumbhalgarh", "Udaipur"],
        transport: "Train",
    },
    {
        id: "janakpur-2026-02",
        title: "Janakpur",
        label: "Nepal",
        date: "2026-02",
    },
    {
        id: "east-nepal-2026-01",
        title: "East Nepal",
        label: "Nepal",
        date: "2026-01",
        route: ["Kanyam", "Mirik", "Shree Antu"],
    },
    {
        id: "chakrata-2025-11",
        title: "Chakrata",
        label: "Uttarakhand",
        date: "2025-11",
    },
    {
        id: "rishikesh-and-dev-prayag-2025-10",
        title: "Rishikesh and Dev Prayag",
        label: "Uttarakhand",
        date: "2025-10",
        route: ["Delhi", "Rishikesh", "Dev Prayag", "Delhi"],
        destinations: ["Rishikesh", "Devprayag"],
        story: "A trip full on adventure."
    },
    {
        id: "nainital-2025-09",
        title: "Nainital",
        label: "Uttarakhand",
        date: "2025-09",
        route: ["Delhi", "Jim Corbett", "Nainital", "Delhi"],
        destinations: ["Ramnagar (Jim Corbett)", "Nainital"],
    },
    {
        id: "singapore-kuala-lumpur-2025-08",
        title: "Singapore & Kuala Lumpur",
        label: "Southeast Asia",
        date: "2025-08",
        route: ["Kuala Lumpur", "Singapore"],
        story: "First self managed international trip"
    },
    {
        id: "riding-bike-in-rajasthan-2025-07",
        title: "Riding Bike in Rajasthan",
        label: "Rajasthan",
        date: "2025-07",
        route: ["Delhi", "Tijara", "Alwar", "Bhangarh", "Delhi"],
        destinations: ["Tijara", "Alwar", "Bhangarh"],
        transport: "Motorcycle",
        story: "This was an unexpected trip."
    },
    {
        id: "goa-2023-11",
        title: "Goa",
        label: "Goa",
        date: "2023-11",
        route: ["Goa"],
        story: ""
    },
    {
        id: "varanasi-2023-12",
        title: "Varanasi",
        label: "Uttar Pradesh",
        date: "2023-12",
        route: ["Varanasi"],
        story: ""
    },
    {
        id: "shimla-2023-06",
        title: "Shimla",
        label: "Himachal Pradesh",
        date: "2023-06",
        route: ["Shimla"],
        story: ""
    },
    {
        id: "puri-konark-2018-04",
        title: "Puri & Konark",
        label: "Odisha",
        date: "2018-04",
        route: ["Puri", "Konark"],
        story: ""
    },
    {
        id: "rajgir-2018-09",
        title: "Rajgir",
        label: "Bihar",
        date: "2018-09",
        route: ["Rajgir"],
        story: ""
    },
    {
        id: "bhimavaram-2019-03",
        title: "Bhimavaram",
        label: "Andhra Pradesh",
        date: "2019-03",
        route: ["Bhimavaram"],
        story: ""
    },
    {
        id: "bangalore-2020-01",
        title: "Bangalore",
        label: "Karnataka",
        date: "2020-01",
        route: ["Bangalore"],
        story: ""
    },
    {
        id: "jodhpur-2024-01",
        title: "Jodhpur",
        label: "Rajasthan",
        date: "2024-01",
        route: ["Jodhpur"],
        story: ""
    },
    {
        id: "mathura-vrindavan-agra-2024-03",
        title: "Mathura, Vrindavan & Agra",
        label: "Uttar Pradesh",
        date: "2024-03",
        route: ["Mathura", "Vrindavan", "Agra"],
        story: ""
    },
    {
        id: "jammu-region-2024-09",
        title: "Jammu Region",
        label: "Jammu & Kashmir",
        date: "2024-09",
        route: ["Udhampur", "Vaishno Devi", "Patnitop", "Jammu"],
        story: ""
    },
    {
        id: "phuket-phi-phi-islands-2024-10",
        title: "Phuket & Phi Phi Islands",
        label: "Thailand",
        date: "2024-10",
        route: ["Phuket", "Phi Phi Islands"],
        story: ""
    },
    {
        id: "darjeeling-2024-11",
        title: "Darjeeling",
        label: "West Bengal",
        date: "2024-11",
        route: ["Darjeeling"],
        story: ""
    },
    {
        id: "mumbai-2025-01",
        title: "Mumbai",
        label: "Maharashtra",
        date: "2025-01",
        route: ["Mumbai"],
        story: ""
    },
    {
        id: "munsiyari-2026-10",
        title: "Munsiyari",
        label: "Uttarakhand",
        date: "2026-10",
        route: ["Pithoragarh", "Munsiyari"],
        transport: "Motorcycle",
    },
    {
        id: "rishikesh-2026-10",
        title: "Rishikesh",
        label: "Uttarakhand",
        date: "2026-10",
        route: ["Rishikesh"],
        transport: "Motorcycle",
    },
];

/**
 * World destinations grouped by visit status.
 * Each item has a flag emoji, country name, and optional `next: true` badge.
 */
const WORLD_FLAGS = [
    {
        title: "🏅 Flags Collected",
        countries: [
            { flag: "🇮🇳", name: "India" }, { flag: "🇳🇵", name: "Nepal" },
            { flag: "🇹🇭", name: "Thailand" }, { flag: "🇲🇾", name: "Malaysia" },
            { flag: "🇸🇬", name: "Singapore" }
        ]
    },
    {
        title: "🗺️ Next on the List",
        countries: [
            { flag: "🇻🇳", name: "Vietnam", next: true },
            { flag: "🇴🇲", name: "Oman", next: true }
        ]
    }
];

/**
 * Bucket-list groups. Each item uses an emoji, title, and optional location.
 */
const BUCKET_LIST = [
    {
        title: "Completed", status: "done",
        items: [
            { emoji: "🪢", name: "Bungee Jumping", place: "Rishikesh, Uttarakhand" },
            { emoji: "🚣", name: "White River Rafting", place: "Rishikesh, Uttarakhand" },
            { emoji: "🪂", name: "Paragliding", place: "Shimla, Himachal Pradesh" },
            { emoji: "⛓️", name: "Zip Lining", place: "Mehrangarh Fort, Jodhpur" },
            { emoji: "🚤", name: "Jet Ski", place: "Phuket, Thailand" },
            { emoji: "🤿", name: "Snorkelling", place: "Phi Phi Islands, Thailand" },
            { emoji: "🥾", name: "Trekking", place: "Himalayas" }
        ]
    },
    {
        title: "Next Up", status: "todo",
        items: [
            { emoji: "🛶", name: "Kayaking", place: "Somewhere scenic" },
            { emoji: "🪂", name: "Sky Diving", place: "Someday, somewhere high" },
            { emoji: "🪂", name: "Parasailing", place: "Over the ocean" },
            { emoji: "🤿", name: "Scuba Diving", place: "Deep sea" },
            { emoji: "🎿", name: "Skiing", place: "Snow-capped mountains" }
        ]
    }
];
