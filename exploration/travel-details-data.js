// Generated from Notion Trips and Places properties. See skills/sync-notion-website/SKILL.md.

const NOTION_TRIP_DETAILS = new Map(Object.entries({
    "bangalore-2020-01": {
        "places": [
            "bangalore"
        ]
    },
    "bhimavaram-2019-03": {
        "places": [
            "bhimavaram"
        ]
    },
    "chakrata-2025-11": {
        "places": [
            "chakrata"
        ]
    },
    "darjeeling-2024-11": {
        "places": [
            "darjeeling"
        ]
    },
    "east-nepal-2026-01": {
        "places": [
            "kanyam",
            "mirik",
            "shree-antu"
        ]
    },
    "goa-2023-11": {
        "places": [
            "goa"
        ]
    },
    "jammu-region-2024-09": {
        "places": [
            "udhampur",
            "patnitop",
            "jammu"
        ]
    },
    "janakpur-2026-02": {
        "places": [
            "janakpur"
        ]
    },
    "jodhpur-2024-01": {
        "places": [
            "jodhpur"
        ],
        "experiences": [
            "Zip Lining at Mehrangarh",
            "Malai Roti",
            "GulabJamun ki Sabji"
        ]
    },
    "magadha-2026-12": {
        "places": [
            "bodh-gaya",
            "nalanda",
            "pawapuri"
        ]
    },
    "mathura-vrindavan-agra-2024-03": {
        "places": [
            "vrindavan",
            "agra"
        ]
    },
    "mumbai-2025-01": {
        "places": [
            "mumbai"
        ]
    },
    "munsiyari-2026-10": {
        "places": [
            "munsiyari"
        ]
    },
    "nainital-2025-09": {
        "places": [
            "delhi-ncr",
            "ramnagar-jim-corbett",
            "nainital"
        ]
    },
    "phuket-phi-phi-islands-2024-10": {
        "places": [
            "phuket",
            "phi-phi-islands"
        ]
    },
    "puri-konark-2018-04": {
        "places": [
            "puri",
            "konark"
        ]
    },
    "rajgir-2018-09": {
        "places": [
            "rajgir"
        ]
    },
    "riding-bike-in-rajasthan-2025-07": {
        "places": [
            "delhi-ncr",
            "tijara",
            "alwar",
            "bhangarh"
        ]
    },
    "rishikesh-2026-10": {
        "places": [
            "rishikesh"
        ],
        "activities": [
            "White River Rafting"
        ],
        "experiences": [
            "Sandhya aarti and kirtan at Triveni Ghat",
            "Sandhya aarti at Parmarth Niketan"
        ]
    },
    "rishikesh-and-dev-prayag-2025-10": {
        "places": [
            "rishikesh",
            "devprayag"
        ],
        "experiences": [
            "Bungee Jumping",
            "White River Rafting",
            "Sandhya aarti and kirtan at Triveni Ghat",
            "Sandhya aarti at Parmarth Niketan"
        ]
    },
    "shimla-2023-06": {
        "places": [
            "shimla"
        ]
    },
    "singapore-kuala-lumpur-2025-08": {
        "places": [
            "kuala-lumpur",
            "singapore"
        ]
    },
    "udaipur-2026-08": {
        "places": [
            "delhi-ncr",
            "chittorgarh",
            "udaipur"
        ]
    },
    "varanasi-2023-12": {
        "places": [
            "varanasi"
        ]
    }
}));

const NOTION_PLACE_DETAILS = new Map(Object.entries({
    "agra": {
        "name": "Agra",
        "attractions": [
            "Taj Mahal",
            "Agra Fort"
        ]
    },
    "alwar": {
        "name": "Alwar"
    },
    "bangalore": {
        "name": "Bangalore",
        "attractions": [
            "Cubon Park",
            "Food Street",
            "ISCON temple",
            "WTC",
            "HAL Museum"
        ]
    },
    "bhagalpur": {
        "name": "Bhagalpur"
    },
    "bhangarh": {
        "name": "Bhangarh"
    },
    "bhimavaram": {
        "name": "Bhimavaram"
    },
    "bhimtal": {
        "name": "Bhimtal"
    },
    "biratnagar": {
        "name": "Biratnagar"
    },
    "bodh-gaya": {
        "name": "Bodh Gaya",
        "attractions": [
            "Mahabodhi Temple",
            "Great Buddha Statue",
            "Archaeological Museum, Bodh Gaya",
            "Metta Buddharam Temple",
            "Royal Bhutanese Monastery",
            "Daijokyo Buddhist Temple",
            "Karma Temple",
            "Indosan Nipponji Temple",
            "Cambodian Monastery",
            "Wat Thai Buddhagaya Temple",
            "Mongolian Temple"
        ]
    },
    "brijghat": {
        "name": "Brijghat"
    },
    "chakrata": {
        "name": "Chakrata"
    },
    "chennai": {
        "name": "Chennai",
        "attractions": [
            "Marina beach"
        ]
    },
    "chittorgarh": {
        "name": "Chittorgarh"
    },
    "darbhanga": {
        "name": "Darbhanga"
    },
    "darjeeling": {
        "name": "Darjiling"
    },
    "delhi-ncr": {
        "name": "Delhi NCR",
        "attractions": [
            "Akshardham (17 Sep)",
            "India Gate",
            "Lotus temple",
            "Lal Qila",
            "Humayun’s Tomb",
            "Sundar Nursery",
            "Hazrat Nizamuddin Aulia Dargah",
            "National Rail Museum",
            "Rashtrapati Bhavan C1, C2, Change of Guard Ceremony",
            "Kutub Minar Complex",
            "Rajghat",
            "National Museum"
        ]
    },
    "devprayag": {
        "name": "Dev Prayag"
    },
    "goa": {
        "name": "Goa",
        "attractions": [
            "Boat party from Old Goa",
            "Fort Aguada",
            "Fort Chapora",
            "Anjuna Beach",
            "Baga Beach",
            "Tito’s lane"
        ]
    },
    "haldighati-mountain": {
        "name": "Haldighati Mountain"
    },
    "itahari": {
        "name": "Itahari"
    },
    "jammu": {
        "name": "Jammu"
    },
    "janakpur": {
        "name": "Janakpur"
    },
    "jodhpur": {
        "name": "Jodhpur",
        "experiences": [
            "Zip Lining at Mehrangarh",
            "Malai Roti",
            "GulabJamun ki Sabji"
        ]
    },
    "kanyam": {
        "name": "Kanyam",
        "attractions": [
            "Kanyam",
            "Suryoday",
            "Mirik",
            "Shree Antu",
            "Antu Pokhri"
        ]
    },
    "kolkata": {
        "name": "Kolkata",
        "attractions": [
            "Kali Ghat kali mandir",
            "Victoria Memorial"
        ]
    },
    "konark": {
        "name": "Konark"
    },
    "kuala-lumpur": {
        "name": "Kuala Lumpur"
    },
    "kumbhalgarh": {
        "name": "Kumbhalgarh"
    },
    "mathura": {
        "name": "Mathura"
    },
    "meerut": {
        "name": "Meerut"
    },
    "mirik": {
        "name": "Mirik"
    },
    "mumbai": {
        "name": "Mumbai"
    },
    "munsiyari": {
        "name": "Munsyari"
    },
    "nainital": {
        "name": "Nainital"
    },
    "nalanda": {
        "name": "Nalanda",
        "attractions": [
            "Archaeological Site of Nalanda Mahavihara",
            "Nalanda Museum (Archaeological Site Museum)"
        ]
    },
    "patna": {
        "name": "Patna",
        "attractions": [
            "NIT Ghat",
            "Gandhi Maidan",
            "Patna Zoo",
            "Golghar",
            "Sabhyata Dwar",
            "Biscoman Bhavan",
            "Patna Museum",
            "Bihar Museum",
            "Buddha Smriti Park",
            "Eco Park",
            "Sri Krishna Singh Science Center",
            "Planetarium",
            "Badi Patan Devi mandir"
        ]
    },
    "patnitop": {
        "name": "Patnitop"
    },
    "pawapuri": {
        "name": "Pawapuri",
        "attractions": [
            "Pawapuri Jal Mandir"
        ]
    },
    "phi-phi-islands": {
        "name": "Phi Phi Islands"
    },
    "phuket": {
        "name": "Phuket"
    },
    "pithoragarh": {
        "name": "Pithoragarh"
    },
    "puri": {
        "name": "Puri"
    },
    "rajgir": {
        "name": "Rajgir"
    },
    "ramnagar-jim-corbett": {
        "name": "Ramnagar (Jim Corbett)"
    },
    "rishikesh": {
        "name": "Rishikesh",
        "activities": [
            "Bungee Jumping",
            "River Rafting"
        ],
        "experiences": [
            "Sandhya aarti and kirtan at Triveni Ghat",
            "Sandhya aarti at Parmarth Niketan"
        ],
        "attractions": [
            "Beatles Ashram"
        ]
    },
    "shimla": {
        "name": "Shimla",
        "attractions": [
            "Mall Road",
            "The Ridge",
            "The Christ church",
            "Town hall (Scandal Point)",
            "Lakkar Bazar",
            "Jakhu Mandir",
            "Toy train"
        ]
    },
    "shirdi": {
        "name": "Shirdi"
    },
    "shree-antu": {
        "name": "Shree Antu"
    },
    "singapore": {
        "name": "Singapore"
    },
    "siwan": {
        "name": "Siwan"
    },
    "tijara": {
        "name": "Tijara"
    },
    "udaipur": {
        "name": "Udaipur",
        "activities": [
            "Lake Pichola sunset boat ride",
            "Old City walk",
            "cultural show at Bagore Ki Haveli",
            "sunset at Monsoon Palace",
            "Badi Lake / Bahubali Hill",
            "Kumbhalgarh day trip"
        ],
        "attractions": [
            "City Palace",
            "Jagdish Temple",
            "Old City & Hathi Pol",
            "Bagore Ki Haveli",
            "Gangaur Ghat",
            "Lake Pichola",
            "Fateh Sagar Lake",
            "Saheliyon Ki Bari",
            "Moti Magri",
            "Shilpgram",
            "Monsoon Palace",
            "Badi Lake",
            "Vintage & Classic Car Museum",
            "Dudh Talai / Karni Mata Ropeway",
            "Kumbhalgarh Fort",
            "Ranakpur Jain Temple"
        ]
    },
    "udhampur": {
        "name": "Udhampur"
    },
    "varanasi": {
        "name": "Varanasi",
        "activities": [
            "Sandhya aarti at Dashashwamedh ghat",
            "Pratah aarti at Assi ghat",
            "Subah-e-Banaras",
            "Yoga at Assi ghat",
            "Boat ride"
        ],
        "attractions": [
            "Kashi Vishwanath Mandir",
            "Assi Ghat",
            "New Vishwanath Temple, BHU",
            "Tridev Mandir",
            "Tulsi Manas Mandir",
            "Durga Mandir"
        ]
    },
    "vrindavan": {
        "name": "Vrindavan"
    }
}));
