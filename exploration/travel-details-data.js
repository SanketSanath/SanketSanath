// Destination records from the travel log and the saved destination directory.
// Guide entries are places or activities to explore, regardless of visit status.
const kumbhalgarhFort = { name: "Kumbhalgarh Fort", type: "Fort", status: "Visited", location: "Kumbhalgarh", tripId: "udaipur-2026-08" };

const DESTINATION_DETAILS = {
    "Agra": {
        sights: [
            { name: "Taj Mahal", type: "Monument", status: "Visited" },
            { name: "Agra Fort", type: "Fort", status: "Visited" },
        ],
    },
    "Bodh Gaya": {
        region: "Bihar", listVisible: false, lat: 24.6963, lng: 84.9938,
        sights: [{ name: "Mahabodhi Temple Complex at Bodh Gaya", type: "Heritage site" }],
        guide: { "Attractions": ["Mahabodhi Temple", "Great Buddha Statue", "Archaeological Museum, Bodh Gaya", "Metta Buddharam Temple", "Royal Bhutanese Monastery", "Daijokyo Buddhist Temple", "Karma Temple", "Indosan Nipponji Temple", "Cambodian Monastery", "Wat Thai Buddhagaya Temple", "Mongolian Temple"] },
    },
    "Nalanda": {
        region: "Bihar", listVisible: false, lat: 25.1, lng: 85.45,
        sights: [{ name: "Archaeological Site of Nalanda Mahavihara at Nalanda, Bihar", type: "Heritage site" }],
        guide: { "Attractions": ["Archaeological Site of Nalanda Mahavihara", "Nalanda Museum (Archaeological Site Museum)"] },
    },
    "Pawapuri": {
        region: "Bihar", listVisible: false, lat: 25.089, lng: 85.5339,
        guide: { "Attractions": ["Pawapuri Jal Mandir"] },
    },
    "Bangalore": {
        guide: {
            "Attractions": ["Cubbon Park", "Food Street", "ISKCON Temple", "World Trade Center", "HAL Museum"],
            "Shopping": ["UB City Mall"],
        },
    },
    "Chittorgarh": {
        sights: [{ name: "Chittorgarh Fort", type: "Fort", status: "Visited", tripId: "udaipur-2026-08" }],
    },
    "Chennai": {
        guide: { "Attractions": ["Marina Beach"] },
    },
    "Darjeeling": {
        mapName: "Darjiling",
        sights: [{ name: "Darjeeling Himalayan Railway", type: "Heritage railway", status: "Visited" }],
    },
    "Delhi NCR": {
        sights: [
            { name: "Red Fort Complex", type: "Heritage site", status: "Visited" },
            { name: "Humayun’s Tomb, Delhi", type: "Heritage site", status: "Visited" },
            { name: "Qutb Minar and its Monuments, Delhi", type: "Heritage site", status: "Visited" },
        ],
        guide: {
            "Attractions & monuments": ["Akshardham", "India Gate", "Lotus Temple", "Red Fort", "Humayun’s Tomb", "Sundar Nursery", "Hazrat Nizamuddin Aulia Dargah", "National Rail Museum", "Rashtrapati Bhavan", "Qutb Minar Complex", "Rajghat", "National Museum"],
            "Activities": ["Change of Guard Ceremony at Rashtrapati Bhavan", "Worlds of Wonder Water Park", "Snow World", "Glued Reloaded"],
            "Dining & nightlife": ["Imperfecto, Gardens Galleria", "The Barbeque Company, Gardens Galleria", "Rustique by Essex Farms", "Pind Balluchi, Connaught Place", "My Bar, Connaught Place", "Mafioso, Hauz Khas", "Aviary, DLF Avenue", "Maruchi", "The Piano Man, Malviya Nagar"],
            "Shopping": ["Indirapuram Habitat Centre", "Connaught Place", "DLF Mall", "GIP", "Noida City Centre", "Shipra Mall", "DLF Avenue"],
        },
    },
    "Goa": {
        sights: [{ name: "Churches and Convents of Goa", type: "Heritage site", status: "Partially visited" }],
        guide: {
            "Attractions": ["Fort Aguada", "Fort Chapora", "Anjuna Beach", "Baga Beach"],
            "Activities": ["Boat party from Old Goa"],
            "Dining & nightlife": ["Tito’s Lane", "Grand Hyatt"],
        },
    },
    "Jammu": {
        guide: {
            "Attractions": ["Amar Mahal", "Mubarak Mandi Palace and Dogra Art Museum", "Peerkho Caves", "Bahu Fort and Bagh-e-Bahu", "Aquarium", "Har ki Pauri", "Raghunath Temple"],
        },
    },
    "Jodhpur": {
        sights: [{ name: "Mehrangarh Fort", type: "Fort", status: "Visited" }],
        experiences: [{ name: "Zip Lining", note: "Mehrangarh Fort" }],
    },
    "Kanyam": {
        guide: { "Attractions": ["Kanyam", "Suryoday", "Mirik", "Shree Antu", "Antu Pokhri"] },
    },
    "Kolkata": {
        guide: { "Attractions": ["Kalighat Kali Temple", "Victoria Memorial"] },
    },
    "Konark": {
        sights: [{ name: "Sun Temple, Konark", type: "Heritage site", status: "Visited" }],
    },
    "Kuala Lumpur": { region: "Malaysia" },
    "Kumbhalgarh": {
        region: "Rajasthan",
        sights: [kumbhalgarhFort],
    },
    "Mumbai": {
        sights: [
            { name: "Elephanta Caves", type: "Heritage site", status: "Visited" },
            { name: "Chhatrapati Shivaji Terminus", type: "Heritage site", status: "Visited" },
            { name: "Victorian Gothic and Art Deco Ensembles of Mumbai", type: "Heritage site", status: "Visited" },
        ],
    },
    "Munsiyari": {
        mapName: "Munsyari",
        sights: [{ name: "Khaliya Top", type: "Trek", status: "Partially visited", tripId: "munsiyari-2026-10" }],
        experiences: [{
            name: "Trekking to Khaliya bugyal", date: "2026-10", tripId: "munsiyari-2026-10",
            note: "Reached the bugyal before rain. Zero Point is still on the bucket list.",
        }],
        goals: [{ name: "Reach Khaliya Top Zero Point", status: "In progress" }],
    },
    "Nainital": {
        sights: [{ name: "Naina Peak", type: "Trek", status: "Visited" }],
    },
    "Patna": {
        guide: {
            "Attractions": ["NIT Ghat", "Gandhi Maidan", "Patna Zoo", "Golghar", "Sabhyata Dwar", "Biscoman Bhavan", "Patna Museum", "Bihar Museum", "Buddha Smriti Park", "Eco Park", "Sri Krishna Science Centre", "Planetarium", "Badi Patan Devi Temple"],
            "Shopping": ["P&M Mall", "Central Mall", "V-Mart, Boring Road", "Vishal Mega Mart"],
            "Activities": ["Water Park"],
        },
    },
    "Patnitop": {
        region: "Jammu and Kashmir",
        guide: { "Attractions": ["Nathatop"] },
    },
    "Phuket": {
        region: "Thailand",
        experiences: [{ name: "Jet Ski" }],
    },
    "Phi Phi Islands": {
        region: "Thailand",
        experiences: [{ name: "Snorkelling" }],
    },
    "Rishikesh": {
        experiences: [
            { name: "Bungee Jumping", date: "2025-10", tripId: "rishikesh-and-dev-prayag-2025-10" },
            { name: "White River Rafting", date: "2025-10", tripId: "rishikesh-and-dev-prayag-2025-10" },
        ],
    },
    "Shimla": {
        sights: [{ name: "Kalka–Shimla Railway", type: "Heritage railway", status: "Visited" }],
        experiences: [{ name: "Paragliding" }],
        guide: {
            "Attractions": ["Mall Road", "The Ridge", "Christ Church", "Town Hall (Scandal Point)", "Lakkar Bazar", "Jakhu Mandir", "Toy train"],
            "Nearby places": ["The Glide Inn, Junga", "Marina Waterfall"],
        },
    },
    "Shree Antu": { region: "Nepal" },
    "Singapore": { region: "Singapore" },
    "Udaipur": {
        sights: [kumbhalgarhFort],
        guide: {
            "Attractions & monuments": ["City Palace", "Jagdish Temple", "Old City and Hathi Pol", "Bagore Ki Haveli", "Gangaur Ghat", "Lake Pichola", "Fateh Sagar Lake", "Saheliyon Ki Bari", "Moti Magri", "Shilpgram", "Monsoon Palace", "Badi Lake", "Vintage & Classic Car Museum", "Dudh Talai / Karni Mata Ropeway", "Kumbhalgarh Fort", "Ranakpur Jain Temple"],
            "Activities": ["Lake Pichola sunset boat ride", "Old City walk", "Cultural show at Bagore Ki Haveli", "Sunset at Monsoon Palace", "Badi Lake / Bahubali Hill", "Kumbhalgarh day trip"],
            "Dining & nightlife": ["Lake Pichola / Lal Ghat / Gangaur Ghat rooftop restaurants and cafés"],
            "Shopping": ["Hathi Pol", "Bada Bazaar"],
            "Nearby places": ["Kumbhalgarh", "Ranakpur"],
        },
    },
    "Udhampur": {
        guide: { "Attractions": ["Kiramchi"] },
    },
    "Vaishno Devi": {
        region: "Jammu and Kashmir",
        sights: [{ name: "Vaishno Devi", type: "Pilgrimage trek", status: "Visited", tripId: "jammu-region-2024-09" }],
    },
    "Varanasi": {
        aliases: ["Banaras"],
        sights: [{ name: "Kashi Vishwanath", type: "Temple", status: "Visited" }],
        guide: {
            "Attractions & temples": ["Kashi Vishwanath Mandir", "Assi Ghat", "New Vishwanath Temple, BHU", "Tridev Mandir", "Tulsi Manas Mandir", "Durga Mandir", "Rani Lakshmi Bai Janmsthali"],
            "Activities": ["Sandhya aarti at Dashashwamedh Ghat", "Pratah aarti at Assi Ghat", "Subah-e-Banaras", "Yoga at Assi Ghat", "Boat ride"],
        },
    },
};
