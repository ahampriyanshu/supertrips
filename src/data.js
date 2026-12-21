import { PUBLIC_TRIP_DEFS } from './publicTrips.js';

// The ten personal journeys below are source/archive material only (see
// plan.md). The public catalogue is PUBLIC_TRIP_DEFS in publicTrips.js,
// expanded into TRIPS after CITIES below.
export const RAW_TRIPS = [
  {
    "name": "Braj, Kashi & Kalinga",
    "cities": [
      {
        "code": "gurugram",
        "dur": "2 Weeks"
      },
      {
        "code": "mathura",
        "dur": "2 Days"
      },
      {
        "code": "agra",
        "dur": "1 Day"
      },
      {
        "code": "varanasi",
        "dur": "3 Days"
      },
      {
        "code": "kolkata",
        "dur": "2 Days"
      },
      {
        "code": "puri-konark",
        "dur": "2 Days"
      },
      {
        "code": "noida",
        "dur": "2 Days"
      }
    ],
    "distanceKm": 3041
  },
  {
    "name": "Mewar & Saurashtra",
    "cities": [
      {
        "code": "delhi",
        "dur": "2 Day"
      },
      {
        "code": "jaipur",
        "dur": "3 Days"
      },
      {
        "code": "chittorgarh",
        "dur": "1 Day"
      },
      {
        "code": "udaipur",
        "dur": "3 Days"
      },
      {
        "code": "kumbhalgarh",
        "dur": "1 Day"
      },
      {
        "code": "ahmedabad-gandhinagar",
        "dur": "3 Days"
      },
      {
        "code": "kevadiya",
        "dur": "1 Day"
      },
      {
        "code": "surat",
        "dur": "1 Day"
      },
      {
        "code": "vadodara",
        "dur": "1 Day"
      },
      {
        "code": "somnath",
        "dur": "1 Day"
      },
      {
        "code": "dwarka",
        "dur": "2 Days"
      },
      {
        "code": "rajkot",
        "dur": "1 Day"
      },
      {
        "code": "delhi",
        "dur": "2 Days"
      }
    ],
    "distanceKm": 3024
  },
  {
    "name": "Punjab, Jammu & Kashmir",
    "cities": [
      {
        "code": "ludhiana",
        "dur": "1 Month"
      },
      {
        "code": "jalandhar",
        "dur": "1 Day"
      },
      {
        "code": "amritsar",
        "dur": "2 Days"
      },
      {
        "code": "pathankot",
        "dur": "0.5 Day"
      },
      {
        "code": "katra",
        "dur": "2 Days"
      },
      {
        "code": "jammu",
        "dur": "1 Day"
      },
      {
        "code": "banihar-qazigund",
        "dur": "1 Day"
      },
      {
        "code": "srinagar",
        "dur": "3 Days"
      },
      {
        "code": "gulmarg",
        "dur": "1 Day"
      },
      {
        "code": "kargil",
        "dur": "1 Day"
      },
      {
        "code": "leh",
        "dur": "3 Days"
      },
      {
        "code": "keylong",
        "dur": "1 Day"
      },
      {
        "code": "manali",
        "dur": "3 Days"
      },
      {
        "code": "kullu",
        "dur": "1 Day"
      },
      {
        "code": "chandigarh",
        "dur": "3 Days"
      },
      {
        "code": "ludhiana",
        "dur": "2 Months"
      }
    ],
    "distanceKm": 1367
  },
  {
    "name": "Thar, Deccan & Cochin",
    "cities": [
      {
        "code": "gurugram",
        "dur": "1 Week"
      },
      {
        "code": "bikaner",
        "dur": "1 Day"
      },
      {
        "code": "sam",
        "dur": "2 Days"
      },
      {
        "code": "jaisalmer",
        "dur": "4 Days"
      },
      {
        "code": "jodhpur",
        "dur": "4 Days"
      },
      {
        "code": "ajmer-pushkar",
        "dur": "2 Days"
      },
      {
        "code": "ahmedabad-gandhinagar",
        "dur": "1 Week"
      },
      {
        "code": "indore",
        "dur": "1 Day"
      },
      {
        "code": "omkareshwar",
        "dur": "1 Day"
      },
      {
        "code": "nashik",
        "dur": "2 Days"
      },
      {
        "code": "shirdi",
        "dur": "2 Days"
      },
      {
        "code": "sambhajinagar",
        "dur": "1 Week"
      },
      {
        "code": "pune",
        "dur": "1 Week"
      },
      {
        "code": "mumbai",
        "dur": "2 Weeks"
      },
      {
        "code": "goa",
        "dur": "1 Week"
      },
      {
        "code": "kochi",
        "dur": "3 Days"
      },
      {
        "code": "alleppey",
        "dur": "2 Day"
      },
      {
        "code": "varkala",
        "dur": "1 Week"
      },
      {
        "code": "trivandrum",
        "dur": "1 Week"
      },
      {
        "code": "vagamon",
        "dur": "1 Day"
      },
      {
        "code": "coimbatore",
        "dur": "1 Week"
      },
      {
        "code": "ooty",
        "dur": "4 Days"
      },
      {
        "code": "mysore",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "2 Weeks"
      },
      {
        "code": "gurugram",
        "dur": "4 Weeks"
      }
    ],
    "distanceKm": 6305
  },
  {
    "name": "Malabar, Northeast & Sikkim",
    "cities": [
      {
        "code": "gurugram",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "3 Days"
      },
      {
        "code": "wayanad",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "3 Days"
      },
      {
        "code": "rameshwaram",
        "dur": "2 Days"
      },
      {
        "code": "madurai",
        "dur": "3 Days"
      },
      {
        "code": "coimbatore",
        "dur": "1 Week"
      },
      {
        "code": "guwahati",
        "dur": "3 Days"
      },
      {
        "code": "shillong",
        "dur": "3 Days"
      },
      {
        "code": "dawki",
        "dur": "2 Days"
      },
      {
        "code": "silchar",
        "dur": "2 Days"
      },
      {
        "code": "dimapur",
        "dur": "3 Days"
      },
      {
        "code": "kohima",
        "dur": "1 Week"
      },
      {
        "code": "tinsukia",
        "dur": "2 Days"
      },
      {
        "code": "itanagar",
        "dur": "1 Day"
      },
      {
        "code": "tawang",
        "dur": "1 Week"
      },
      {
        "code": "guwahati",
        "dur": "2 Days"
      },
      {
        "code": "darjeeling",
        "dur": "5 Days"
      },
      {
        "code": "pelling",
        "dur": "4 Days"
      },
      {
        "code": "gangtok",
        "dur": "1 Week"
      },
      {
        "code": "siliguri",
        "dur": "1 Day"
      },
      {
        "code": "kolkata",
        "dur": "1 Week"
      },
      {
        "code": "varanasi",
        "dur": "1 Week"
      },
      {
        "code": "gurugram",
        "dur": "3 Weeks"
      },
      {
        "code": "noida",
        "dur": "1 Month"
      }
    ],
    "distanceKm": 8646
  },
  {
    "name": "Deccan, Rayalaseema & Kashmir",
    "cities": [
      {
        "code": "gurugram",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "2 Weeks"
      },
      {
        "code": "kanchipuram",
        "dur": "2 Days"
      },
      {
        "code": "tirupati",
        "dur": "1 Day"
      },
      {
        "code": "srisailam",
        "dur": "1 Day"
      },
      {
        "code": "hyderabad",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "shivamogga",
        "dur": "3 Days"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "pondicherry",
        "dur": "5 Days"
      },
      {
        "code": "chennai",
        "dur": "3 Days"
      },
      {
        "code": "srinagar",
        "dur": "1 Week"
      },
      {
        "code": "sonmarg",
        "dur": "1 Day"
      },
      {
        "code": "baltal",
        "dur": "1 Day"
      },
      {
        "code": "srinagar",
        "dur": "1 Day"
      },
      {
        "code": "banihal-udhampur",
        "dur": "1 Day"
      },
      {
        "code": "ludhiana",
        "dur": "1 Week"
      },
      {
        "code": "gurugram",
        "dur": "2 Weeks"
      }
    ],
    "distanceKm": 7065
  },
  {
    "name": "Bundelkhand, Puravanchal & Travancore",
    "cities": [
      {
        "code": "gurugram",
        "dur": "1 Week"
      },
      {
        "code": "orchha",
        "dur": "2 Days"
      },
      {
        "code": "jhansi",
        "dur": "1 Day"
      },
      {
        "code": "khajuraho",
        "dur": "2 Days"
      },
      {
        "code": "prayagraj",
        "dur": "2 Days"
      },
      {
        "code": "ayodhya",
        "dur": "2 Days"
      },
      {
        "code": "lucknow",
        "dur": "1 Day"
      },
      {
        "code": "varanasi",
        "dur": "2 Days"
      },
      {
        "code": "bodh-gaya",
        "dur": "2 Days"
      },
      {
        "code": "deoghar",
        "dur": "1 Day"
      },
      {
        "code": "kolkata",
        "dur": "2 Weeks"
      },
      {
        "code": "digha",
        "dur": "1 Day"
      },
      {
        "code": "kharagpur",
        "dur": "1 Day"
      },
      {
        "code": "cuttack",
        "dur": "1 Day"
      },
      {
        "code": "visakhapatnam",
        "dur": "1 Week"
      },
      {
        "code": "araku",
        "dur": "1 Day"
      },
      {
        "code": "hyderabad",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "mysore",
        "dur": "2 Days"
      },
      {
        "code": "coorg",
        "dur": "2 Days"
      },
      {
        "code": "chikkamagaluru",
        "dur": "3 Days"
      },
      {
        "code": "hampi",
        "dur": "2 Days"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "madurai",
        "dur": "1 Day"
      },
      {
        "code": "kodaikanal",
        "dur": "1 Week"
      },
      {
        "code": "poombarai",
        "dur": "1 Day"
      },
      {
        "code": "theni",
        "dur": "1 Day"
      },
      {
        "code": "munnar",
        "dur": "3 Days"
      },
      {
        "code": "trivandrum",
        "dur": "1 Day"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "thrissur",
        "dur": "1 Day"
      },
      {
        "code": "palakkad",
        "dur": "1 Day"
      },
      {
        "code": "coimbatore",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "gurugram",
        "dur": "1 Week"
      }
    ],
    "distanceKm": 8350
  },
  {
    "name": "Vidarbha, Konkan & Kutch",
    "cities": [
      {
        "code": "delhi",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "gwalior",
        "dur": "3 Days"
      },
      {
        "code": "nagpur",
        "dur": "4 Days"
      },
      {
        "code": "hyderabad",
        "dur": "2 Week"
      },
      {
        "code": "bengaluru",
        "dur": "3 Weeks"
      },
      {
        "code": "gokarna",
        "dur": "1 Week"
      },
      {
        "code": "goa",
        "dur": "2 Weeks"
      },
      {
        "code": "ahmedabad-gandhinagar",
        "dur": "1 Week"
      },
      {
        "code": "bhuj",
        "dur": "2 Days"
      },
      {
        "code": "kutchh",
        "dur": "5 Days"
      },
      {
        "code": "surat",
        "dur": "2 Days"
      },
      {
        "code": "mumbai",
        "dur": "1 Month"
      },
      {
        "code": "gurugram",
        "dur": "4 Months"
      }
    ],
    "distanceKm": 8133
  },
  {
    "name": "Coastal Karnataka, MP & Himachal",
    "cities": [
      {
        "code": "gurugram",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "delhi",
        "dur": "2 Days"
      },
      {
        "code": "bhopal",
        "dur": "2 Days"
      },
      {
        "code": "hyderabad",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "gokarna",
        "dur": "1 Week"
      },
      {
        "code": "udupi",
        "dur": "2 Days"
      },
      {
        "code": "mangalore",
        "dur": "2 Days"
      },
      {
        "code": "kannur",
        "dur": "1 Week"
      },
      {
        "code": "kozhikode",
        "dur": "2 Days"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "gurugram",
        "dur": "2 Weeks"
      },
      {
        "code": "amritsar",
        "dur": "3 Days"
      },
      {
        "code": "dalhousie",
        "dur": "3 Days"
      },
      {
        "code": "dharamshala-mcleod-ganj",
        "dur": "1 Week"
      },
      {
        "code": "bir",
        "dur": "5 Days"
      },
      {
        "code": "gurugram",
        "dur": "2 Weeks"
      }
    ],
    "distanceKm": 9070
  },
  {
    "name": "Coromandel, Malabar & Bengal",
    "cities": [
      {
        "code": "gurugram",
        "dur": "1 Week"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "wayanad-vyithri",
        "dur": "3 Days"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "chennai",
        "dur": "1 Day"
      },
      {
        "code": "mahabalipuram",
        "dur": "1 Day"
      },
      {
        "code": "thanjavur",
        "dur": "2 Days"
      },
      {
        "code": "tiruchirappalli",
        "dur": "2 Days"
      },
      {
        "code": "kanyakumari",
        "dur": "2 Days"
      },
      {
        "code": "kochi",
        "dur": "1 Week"
      },
      {
        "code": "kozhikode",
        "dur": "2 Days"
      },
      {
        "code": "bengaluru",
        "dur": "1 Week"
      },
      {
        "code": "kolkata",
        "dur": "2 Months"
      },
      {
        "code": "mayapur",
        "dur": "1 Day"
      },
      {
        "code": "mirik",
        "dur": "1 Week"
      },
      {
        "code": "kurseong",
        "dur": "2 Days"
      },
      {
        "code": "ghoom",
        "dur": "2 Days"
      },
      {
        "code": "darjeeling",
        "dur": "2 Days"
      },
      {
        "code": "kalimpong",
        "dur": "1 Week"
      },
      {
        "code": "kolkata",
        "dur": "3 Days"
      },
      {
        "code": "patna",
        "dur": "1 Week"
      },
      {
        "code": "gurugram",
        "dur": "1 Month"
      }
    ],
    "distanceKm": 7698
  }
];

export const CITIES = {
  "gurugram": {
    "city": "Gurugram",
    "lat": 28.4601,
    "lng": 77.02635,
    "state": "haryana",
    "region": "northern",
    "category": [
      "metro",
      "in_transit"
    ],
    "must_visit": [
      "Sultanpur Bird Sanctuary",
    ],
    "must_try": [
      "Biryani at Cyber Hub",
      "Re-releases of 50s-70s movies at Ambience PVR (Wednesday and Saturday)"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "More of a layover city than a destination — the food scene around Cyber Hub genuinely surprised me.",
      // "Traffic is brutal after 6pm, plan your evenings inside Cyber Hub or near your hotel.",
      // "If you are working remotely, the co-working culture here is top-notch — cafes everywhere."
    // ]
  },
  "mathura": {
    "city": "Mathura",
    "lat": 27.4924,
    "lng": 77.6737,
    "state": "uttar_pradesh",
    "region": "northern",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Krishna Janmabhoomi Temple",
      "Dwarkadhish Temple",
      "Vishram Ghat",
      "Kusum Sarovar",
      "Govardhan Hill"
    ],
    "must_try": [
      "Peda from Brijwasi sweets",
      "Bedai and jalebi breakfast",
      "Evening aarti at Vishram Ghat",
      "Holi celebration (if in season)",
      "Parikrama of Govardhan",
      "Rabri and malpua"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The Vishram Ghat evening aarti is genuinely moving — smaller and more intimate than Varanasi.",
      // "Holi here is the real deal — if you can handle the crowd, nothing else comes close.",
      // "The peda here is legitimately different from anywhere else, stock up before leaving."
    // ]
  },
  "agra": {
    "city": "Agra",
    "lat": 27.1767,
    "lng": 78.0081,
    "state": "uttar_pradesh",
    "region": "northern",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Taj Mahal",
      "Agra Fort",
      "Fatehpur Sikri",
      "Itmad-ud-Daula Tomb",
      "Mehtab Bagh"
    ],
    "must_try": [
      "Petha from Panchhi Petha",
      "Bedai and aloo sabzi breakfast",
      "Mughlai biryani at local restaurants",
      "Sunrise view of Taj from Mehtab Bagh",
      "Dalmoth and namkeen from street vendors"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The Taj at sunrise from Mehtab Bagh across the Yamuna is far better than fighting the main gate crowd.",
      // "Fatehpur Sikri is criminally underrated — go on a weekday for a near-empty experience.",
      // "Agra is a 1-night city max — do it efficiently and move on."
    // ]
  },
  "varanasi": {
    "city": "Varanasi",
    "lat": 25.3176,
    "lng": 82.9739,
    "state": "uttar_pradesh",
    "region": "northern",
    "category": [
      "pilgrimage",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Dashashwamedh Ghat",
      "Kashi Vishwanath Temple",
      "Manikarnika Ghat",
      "Sarnath",
      "Assi Ghat"
    ],
    "must_try": [
      "Banarasi chai in kullad",
      "Malaiyo in winter mornings",
      "Thandai at Blue Lassi shop",
      "Tamatar chaat at Kachori Gali",
      "Ganga aarti at Dashashwamedh",
      "Boat ride at dawn",
      "Banarasi paan"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Varanasi doesn't reveal itself on day one — you need at least two full days to stop feeling overwhelmed and start feeling it.",
      // "The pre-dawn boat ride is non-negotiable, no matter how cold it gets.",
      // "Manikarnika is confronting and profound — approach with respect, no camera."
    // ]
  },
  "kolkata": {
    "city": "Kolkata",
    "lat": 22.5726,
    "lng": 88.3639,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "metro",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Victoria Memorial",
      "Howrah Bridge",
      "Dakshineswar Kali Temple",
      "Park Street",
      "Kumartuli",
      "Indian Museum"
    ],
    "must_try": [
      "Kathi roll from Nizam's",
      "Mishti doi & sandesh from local mishti shops",
      "Puchka at College Street",
      "Kosha mangsho",
      "Ride a hand-pulled rickshaw in Shyambazar",
      "Evening adda at a chai stall",
      "Book-hunting at College Street"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 4,
    // "notes": [
      // "Kolkata hits different in winter — the city slows down just enough to let you breathe it in.",
      // "Every lane has a story and every stranger has an opinion — embrace it.",
      // "The food here will ruin you for everywhere else, and that's perfectly fine."
    // ]
  },
  "puri-konark": {
    "city": "Puri & Konark",
    "lat": 19.8135,
    "lng": 85.8312,
    "state": "odisha",
    "region": "eastern",
    "category": [
      "pilgrimage",
      "coastal",
      "heritage"
    ],
    "must_visit": [
      "Jagannath Temple Puri",
      "Puri Beach",
      "Konark Sun Temple",
      "Chandrabhaga Beach",
      "Raghurajpur Craft Village",
      "Chilika Lake (day trip)"
    ],
    "must_try": [
      "Mahaprasad from Ananda Bazaar",
      "Chhena poda",
      "Dalma dal",
      "Sea-side macha (fish) fry at Puri beach shacks",
      "Watch Rath Yatra procession route if timing allows",
      "Sunrise at Konark"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Konark at sunrise with almost no one around is one of those images you carry forever.",
      // "Mahaprasad at Ananda Bazaar feels sacred even if you're not religious — eat it sitting on the floor.",
      // "Puri beach is noisy and touristy but the sunset still delivers, every single time."
    // ]
  },
  "noida": {
    "city": "Noida",
    "lat": 28.58,
    "lng": 77.33,
    "state": "uttar_pradesh",
    "region": "northern",
    "category": [
      "metro",
      "in_transit"
    ],
    "must_visit": [
      "Worlds of Wonder",
      "Botanical Garden",
      "Okhla Bird Sanctuary",
    ],
    "must_try": [
      "Kulfi from Sector 18 market",
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Noida is the quieter, more planned twin of Delhi — useful base for exploring UP heritage sites.",
      // "The metro connectivity to Delhi is genuinely seamless, best way to get around.",
      // "Sector 18 after dark has decent street food energy but nothing particularly unique."
    // ]
  },
  "delhi": {
    "city": "Delhi",
    "lat": 28.65195,
    "lng": 77.23149,
    "state": "delhi",
    "region": "northern",
    "category": [
      "metro",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Red Fort",
      "Qutub Minar",
      "Humayun's Tomb",
      "Jama Masjid",
      "Lodhi Garden",
      "Old Fort",
      "Akshardham Temple",
      "India Gate",
      "Lotus Temple"
    ],
    "must_try": [
      "Chole bhature at Sitaram Diwan Chand",
      "Street food at Chandni Chowk",
      "Daulat ki chaat",
      "Museum Tour: National Museum, Modern Art Gallery, President's Museum, PM's Museum",
      "Walk through Mehrauli Archaeological Park or Lodhi Garden",
      "Tour at Rashtrapati Bhawan"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Old Delhi is sensory overload in the best possible way — Chandni Chowk at 7am before the crowds is magic.",
      // "The sheer density of Mughal and pre-Mughal monuments here rivals any world capital.",
      // "Pollution in November-January is real — carry a mask if you plan outdoor sightseeing."
    // ]
  },
  "jaipur": {
    "city": "Jaipur",
    "lat": 26.91962,
    "lng": 75.78781,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "metro",
      "heritage"
    ],
    "must_visit": [
      "Amber Fort",
      "Hawa Mahal",
      "City Palace",
      "Jantar Mantar",
      "Nahargarh Fort",
      "Jal Mahal"
    ],
    "must_try": [
      "Dal Baati Churma",
      "Ghewar",
      "Laal Maas",
      "Pyaaz Kachori",
      "Chai at Lassiwala",
      "Elephant ride at Amer",
      "Shopping on Johari Bazaar"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "The pink city really earns its name at dusk when the sandstone turns gold — Amber Fort at sunrise is worth the early wake-up call.",
      // "Johari Bazaar is absolute chaos and I loved every second of it — bargaining for blue pottery and silver jewellery is half the fun.",
      // "Auto-rickshaw drivers will try every trick in the book — settle the price before you get in, always."
    // ]
  },
  "chittorgarh": {
    "city": "Chittorgarh",
    "lat": 24.88963,
    "lng": 74.62403,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Chittorgarh Fort",
      "Vijay Stambha",
      "Kirti Stambha",
      "Padmini Palace",
      "Meera Temple"
    ],
    "must_try": [
      "Dal Baati Churma",
      "Mawa Kachori",
      "Cycling around the fort",
      "Sunset at Vijay Stambha",
      "Local bazaar walk"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The fort is massive — bigger than most Indian cities — and the weight of history hits you the moment you pass through the first gate.",
      // "Most tourists skip Chittorgarh for Udaipur but honestly the stories of Rani Padmini and Maharana Pratap make this the more emotionally resonant stop.",
      // "Hire a local guide, not a tourist agency one — the difference in storytelling quality is night and day."
    // ]
  },
  "udaipur": {
    "city": "Udaipur",
    "lat": 24.5854,
    "lng": 73.7125,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Lake Pichola",
      "City Palace",
      "Jag Mandir",
      "Saheliyon ki Bari",
      "Fateh Sagar Lake",
      "Jagdish Temple"
    ],
    "must_try": [
      "Dal Baati Churma",
      "Mawa Kachori",
      "Boat ride on Lake Pichola",
      "Rooftop dinner overlooking the lake",
      "Puppet show",
      "Bagore Ki Haveli evening show"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Every rooftop restaurant in the old city has a view that makes you feel like you're in a painting — I didn't want to leave.",
      // "Rent a scooter for a day, drive around Fateh Sagar in the evening, stop for corn on the lakeside — perfection.",
      // "Monsoon Udaipur is secretly magical if you don't mind some rain — the hills turn green and the lakes fill up spectacularly."
    // ]
  },
  "kumbhalgarh": {
    "city": "Kumbhalgarh",
    "lat": 25.1473,
    "lng": 73.5858,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Kumbhalgarh Fort",
      "The Great Wall of India (fort walls)",
      "Badal Mahal",
      "Kumbhalgarh Wildlife Sanctuary",
      "Neelkanth Mahadev Temple"
    ],
    "must_try": [
      "Dal Baati at a dhaba",
      "Jeep safari in wildlife sanctuary",
      "Sunrise from the fort battlements",
      "Trek along the fort walls"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Standing on those 36-kilometre walls at sunrise with mist rolling through the Aravalli valleys — this is the image that stays with you long after you leave Rajasthan.",
      // "It's a day-trip from Udaipur for most but staying overnight in the forest means you get the fort completely to yourself at dawn.",
      // "The wildlife sanctuary is underrated — sloth bears and leopards live here and the forest drive is genuinely thrilling."
    // ]
  },
  "kevadiya": {
    "city": "Kevadiya",
    "lat": 21.838,
    "lng": 73.7193,
    "state": "gujarat",
    "region": "western",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Statue of Unity",
      "Valley of Flowers",
      "Cactus Garden",
      "Butterfly Garden",
      "Zarwani Waterfall",
      "Jungle Safari"
    ],
    "must_try": [
      "Viewing deck at the Statue of Unity",
      "Seaplane experience",
      "Local tribal cuisine",
      "Tent resort stay"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "The statue is genuinely staggering in scale — nothing prepares you for how enormous it is until you're standing at the base looking up.",
      // "Beyond the statue, the surrounding eco-tourism zone is well-designed and surprisingly green — not the dusty construction-site vibe I expected.",
      // "It's a government project so it's all very organised and a bit theme-park-y, but worth a day trip from Vadodara or Surat."
    // ]
  },
  "surat": {
    "city": "Surat",
    "lat": 21.1702,
    "lng": 72.8311,
    "state": "gujarat",
    "region": "western",
    "category": [
      "metro",
      "in_transit"
    ],
    "must_visit": [
      "Surat Castle",
      "Dutch Cemetery",
      "Sardar Patel Museum",
      "Dumas Beach",
      "Swaminarayan Temple",
      "Gopi Talav"
    ],
    "must_try": [
      "Surti Locho",
      "Ghari Mithai",
      "Undhiyu",
      "Ponk (winter season)",
      "Sev Khamani",
      "Diamond industry tour"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Surat is primarily a food city — if you're not eating every two hours you're doing it wrong.",
      // "The textile and diamond markets are fascinating to walk through even if you're not buying — the scale of trade happening in narrow lanes is mind-boggling.",
      // "Not a typical tourist destination but has a certain unpretentious energy that's refreshing after Rajasthan's tourism machinery."
    // ]
  },
  "vadodara": {
    "city": "Vadodara",
    "lat": 22.29941,
    "lng": 73.20812,
    "state": "gujarat",
    "region": "western",
    "category": [
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Laxmi Vilas Palace",
      "Sayaji Bagh (Kamati Baug)",
      "Maharaja Fateh Singh Museum",
      "EME Temple",
      "Champaner-Pavagadh"
    ],
    "must_try": [
      "Sev Usal",
      "Dabeli",
      "Surti Undhiyu",
      "Baroda Museum visit",
      "Navratri garba (if in season)"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Laxmi Vilas Palace is four times the size of Buckingham Palace and still a royal residence — that alone makes Vadodara worth a stop.",
      // "The Baroda Museum inside the park is one of those old colonial-era institutions where time has stopped in the best possible way.",
      // "Day trip to Champaner-Pavagadh is essential — a UNESCO site that most tourists completely skip."
    // ]
  },
  "somnath": {
    "city": "Somnath",
    "lat": 20.888,
    "lng": 70.4012,
    "state": "gujarat",
    "region": "western",
    "category": [
      "pilgrimage",
      "coastal"
    ],
    "must_visit": [
      "Somnath Temple",
      "Triveni Sangam",
      "Bhalka Tirth",
      "Dehotsarg Tirth",
      "Somnath Beach"
    ],
    "must_try": [
      "Evening aarti at the temple",
      "Prabhavati Prasad",
      "Seafood at Veraval harbour",
      "Sunset at the arrow pillar (baan stambh)",
      "Morning darshan at 7am"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The arrow pillar at the ocean edge — pointing into the sea with 'there is no land between here and Antarctica' — gave me chills I didn't expect from a pilgrimage site.",
      // "The evening sound and light show is surprisingly well-produced and puts the temple's history of destruction and rebuilding into stark relief.",
      // "Very crowded on weekends and festival days — arrive on a Tuesday morning for a completely different experience."
    // ]
  },
  "dwarka": {
    "city": "Dwarka",
    "lat": 22.23944,
    "lng": 68.96778,
    "state": "gujarat",
    "region": "western",
    "category": [
      "pilgrimage",
      "coastal"
    ],
    "must_visit": [
      "Dwarkadhish Temple",
      "Bet Dwarka",
      "Nageshwar Jyotirlinga",
      "Rukmini Temple",
      "Lighthouse Beach"
    ],
    "must_try": [
      "Morning aarti at Dwarkadhish",
      "Boat trip to Bet Dwarka",
      "Panchkui well visit",
      "Sudarshan Chakra darshan from outside",
      "Seafood on the harbour"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Dwarka has a mythological weight that very few places carry — standing by the sea knowing this was supposedly Krishna's kingdom is unexpectedly moving even for a non-devotee.",
      // "Bet Dwarka island by boat is the more intimate part of the pilgrimage — the lanes of the island feel genuinely ancient.",
      // "The town itself is small and manageable unlike the chaos of most pilgrimage towns — easier to be present and unhurried here."
    // ]
  },
  "rajkot": {
    "city": "Rajkot",
    "lat": 22.29161,
    "lng": 70.79322,
    "state": "gujarat",
    "region": "western",
    "category": [
      "metro",
      "in_transit"
    ],
    "must_visit": [
      "Watson Museum",
      "Jubilee Garden",
      "Rotary Doll Museum",
      "Kaba Gandhi No Delo",
      "Rajkumar College"
    ],
    "must_try": [
      "Sev Khamani",
      "Chevdo",
      "Bhajiya at roadside stalls",
      "Gujarati thali",
      "Visit to Gondal (day trip)"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Rajkot is Gandhi's childhood city and the museum there does a good job of showing the domestic side of his early life — intimate rather than monumental.",
      // "Saurashtra's business hub isn't glamorous but is a useful base for exploring the Kathiawar peninsula.",
      // "Watson Museum is genuinely one of the better colonial-era district museums in India — worth an hour of your time."
    // ]
  },
  "ludhiana": {
    "city": "Ludhiana",
    "lat": 30.91204,
    "lng": 75.85379,
    "state": "punjab",
    "region": "northern",
    "category": [
      "in_transit"
    ],
    "must_visit": [
      "Lodhi Fort",
      "Punjab Agricultural University Museum",
      "War Museum",
    ],
    "must_try": [
      "Punjabi dhaba meal"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Ludhiana is the industrial heartland of Punjab — not a tourist city but the dhabas on the GT Road are exceptional.",
      // "Best used as an overnight stop between Chandigarh and Amritsar rather than a destination.",
      // "The Punjabi hospitality is real here — any local you ask will overfeed you."
    // ]
  },
  "jalandhar": {
    "city": "Jalandhar",
    "lat": 31.32556,
    "lng": 75.57917,
    "state": "punjab",
    "region": "northern",
    "category": [
      "in_transit"
    ],
    "must_visit": [
      "Devi Talab Mandir",
      "Imam Nasir Mosque",
      "Company Bagh",
      "Rangla Punjab Haveli",
      "Sports goods market"
    ],
    "must_try": [
      "Jalandhari lassi",
      "Desi ghee parathas",
      "Amritsari fish tikka",
      "Pinni from halwai shops",
      "Visiting the famous sports goods district"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1 day",
    "rating": 2,
    // "notes": [
      // "Jalandhar is primarily a transit point on the Delhi-Amritsar highway — the sports goods market is genuinely worth a browse.",
      // "Not a stand-alone destination but worth a half-day stop if driving through.",
      // "Devi Talab temple has a certain old-world calm that contrasts nicely with the city's commercial vibe."
    // ]
  },
  "amritsar": {
    "city": "Amritsar",
    "lat": 31.62234,
    "lng": 74.87534,
    "state": "punjab",
    "region": "northern",
    "category": [
      "pilgrimage",
      "heritage",
      "border_town"
    ],
    "must_visit": [
      "Golden Temple (Harmandir Sahib)",
      "Jallianwala Bagh",
      "Partition Museum",
      "Gobindgarh Fort",
      "Wagah Border Ceremony",
      "Durgiana Temple"
    ],
    "must_try": [
      "Langar at Golden Temple",
      "Amritsari kulcha at Kulcha Land",
      "Amritsari fish at Hall Bazar",
      "Lassi at Brothers Dhaba",
      "Wagah Border Beating Retreat ceremony",
      "Evening at Golden Temple for illumination",
      "Makki di roti at a highway dhaba on the way back"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "The Golden Temple at 3am after the palki sahib procession is one of the most powerful things you can witness in India.",
      // "Langar feeds thousands every day for free — sitting on the floor and eating with strangers is a lesson in human dignity.",
      // "Wagah Border feels theatrical until the crowd emotion hits you — go for the last ceremony of the day.",
      // "The Partition Museum is essential, not optional — give it two full hours."
    // ]
  },
  "pathankot": {
    "city": "Pathankot",
    "lat": 32.27484,
    "lng": 75.65287,
    "state": "punjab",
    "region": "northern",
    "category": [
      "border_town",
      "in_transit"
    ],
    "must_visit": [
      "Mukteshwar Temple",
      "Shahpurkandi Fort",
      "Ranjit Sagar Dam",
      "Kathgarh Temple",
      "Triund viewpoint (day trip)"
    ],
    "must_try": [
      "Punjabi dhabas on the highway",
      "Fresh fish from Ravi river",
      "Rajma chawal at local joints",
      "Early morning chai at railway station stalls"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1 day",
    "rating": 2,
    // "notes": [
      // "Pathankot is purely a gateway city — you are here to catch a bus or train to Dharamshala, Dalhousie, or Jammu.",
      // "The Ranjit Sagar Dam reservoir is surprisingly scenic for a detour on your way through.",
      // "Stock up on supplies here before heading into the hills — last point of easy availability."
    // ]
  },
  "katra": {
    "city": "Katra",
    "lat": 32.99167,
    "lng": 74.93195,
    "state": "jammu_kashmir",
    "region": "northern",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Vaishno Devi Temple (trek)",
      "Ardhkuwari Cave",
      "Bhairon Mandir",
      "Banganga",
      "Shiv Khori (day trip)"
    ],
    "must_try": [
      "Vaishno Devi darshan and prasad",
      "Rajma and rice at dhaba near helipad",
      "Hot kahwa on the trek route",
      "Charan Paduka visit at dawn",
      "Pony or palanquin experience on the hill trail"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "The trek to Vaishno Devi is genuinely uplifting — the energy of tens of thousands walking together in the dark is unlike anything else.",
      // "Book your registration slip well in advance, especially for weekends and Navratri.",
      // "Katra town itself is very small — one full day is enough outside the pilgrimage itself."
    // ]
  },
  "jammu": {
    "city": "Jammu",
    "lat": 32.73569,
    "lng": 74.86911,
    "state": "jammu_kashmir",
    "region": "northern",
    "category": [
      "heritage",
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "Raghunath Temple",
      "Bahu Fort & Garden",
      "Amar Mahal Palace Museum",
      "Peer Kho Cave Temple",
      "Mubarak Mandi Palace"
    ],
    "must_try": [
      "Kaladi kulcha",
      "Dogri mutton curry",
      "Ambal (Dogri dish)",
      "Patisa and halwa from sweet shops",
      "Evening walk at Raghunath Bazaar",
      "Gondola ride over Tawi river"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Jammu is the forgotten half of J&K — the Dogri culture and food here are genuinely distinct from both Kashmir and Punjab.",
      // "Kaladi kulcha for breakfast is essential — it is the most unique thing you will eat on the whole J&K stretch.",
      // "Most people rush through Jammu towards Kashmir — slow down and spend a proper day here."
    // ]
  },
  "banihar-qazigund": {
    "city": "Qazigund",
    "lat": 33.5167,
    "lng": 75.2005,
    "state": "jammu_kashmir",
    "region": "northern",
    "category": ["nature", "in_transit"],
    "must_visit": [
      "Banihal Tunnel",
      "Banihal Pass viewpoint",
      "Qazigund railway station",
      "Himalayan landscapes along NH44",
      "Ramban gorge views"
    ],
    "must_try": [
      "Nun chai (pink salt tea) at roadside stalls",
      "Roti with local pickle from highway dhabas",
      "Watching the Pir Panjal range from the highway",
      "First snow experience at Banihal in early winter"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1 day",
    "rating": 2,
    // "notes": [
      // "This is a transit stretch, not a destination — but the drive through Ramban gorge is genuinely dramatic.",
      // "The Banihal Tunnel is a lifeline; check tunnel timings and traffic updates before you start.",
      // "Qazigund side feels distinctly Kashmiri — the air, the vegetation, the architecture all change suddenly."
    // ]
  },
  "srinagar": {
    "city": "Srinagar",
    "lat": 34.08565,
    "lng": 74.80555,
    "state": "jammu_kashmir",
    "region": "northern",
    "category": [
      "heritage",
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Dal Lake and Shikara ride",
      "Mughal Gardens (Shalimar, Nishat, Chashme Shahi)",
      "Shankaracharya Temple",
      "Hazratbal Shrine",
      "Lal Chowk"
    ],
    "must_try": [
      "Wazwan meal at a local home or traditional restaurant",
      "Noon chai and girda bread for breakfast",
      "Shikara ride at sunrise on Dal Lake",
      "Rogan josh and gushtaba",
      "Kashmiri kahwa",
      "Strolling the old city bazaar for saffron and dry fruits",
      "Houseboat stay on Dal Lake"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "summer",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "The Mughal Gardens are most beautiful in spring tulip season — late March to mid April is peak.",
      // "Staying in a houseboat even one night is worth the extra money — waking up to mist on Dal Lake is otherworldly.",
      // "The old city bazaar around Lal Chowk has the best saffron and dry fruits, negotiate hard."
    // ]
  },
  "gulmarg": {
    "city": "Gulmarg",
    "lat": 34.0485,
    "lng": 74.3806,
    "state": "jammu_kashmir",
    "region": "northern",
    "category": [
      "hill_station"
    ],
    "must_visit": [
      "Gondola Phase 1 & 2 (Apharwat Peak)",
      "Gulmarg Golf Course",
      "St. Mary's Church",
      "Alpather Lake",
      "Kongdori meadows"
    ],
    "must_try": [
      "Gondola ride to Apharwat Peak",
      "Skiing or snowboarding in winter",
      "Hot Kashmiri kahwa in the snow",
      "Sledding on the slopes",
      "Walking through the pine forest",
      "Noon chai with bakarkhani"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 5,
    // "notes": [
      // "In deep winter the gondola ride to Apharwat is genuinely world-class skiing terrain at a fraction of European prices.",
      // "Summer Gulmarg is underrated — vast green meadows with the snowline visible above are stunning.",
      // "Come for at least two nights — one day is not enough to absorb the altitude and atmosphere."
    // ]
  },
  "kargil": {
    "city": "Kargil",
    "lat": 34.55765,
    "lng": 76.12622,
    "state": "ladakh",
    "region": "northern",
    "category": [
      "border_town",
      "heritage"
    ],
    "must_visit": [
      "Kargil War Memorial (Dras)",
      "Suru Valley",
      "Mulbekh Monastery",
      "Rangdum Monastery",
      "Drass Village"
    ],
    "must_try": [
      "Butter tea (gurgur chai)",
      "Mutton thukpa at local dhabas",
      "Visiting Dras — coldest inhabited place in India",
      "Standing at LOC viewpoint",
      "Apricot picking in season (July-August)",
      "Stargazing at high altitude"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "summer",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Kargil War Memorial at Dras is deeply affecting — read the names on the wall and give it the silence it deserves.",
      // "Most people rush through Kargil on the Srinagar-Leh highway, which is a mistake — Suru Valley is spectacular.",
      // "The local apricots in July are some of the best you will ever eat — buy them from roadside sellers."
    // ]
  },
  "leh": {
    "city": "Leh",
    "lat": 34.16504,
    "lng": 77.58402,
    "state": "ladakh",
    "region": "northern",
    "category": [
      "heritage",
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "Leh Palace",
      "Thiksey Monastery",
      "Pangong Tso Lake",
      "Nubra Valley & Khardung La",
      "Hemis Monastery"
    ],
    "must_try": [
      "Thukpa and thenthuk (Ladakhi noodle soups)",
      "Butter tea at a monastery",
      "Skyu (traditional pasta stew)",
      "Motorcycle ride on Khardung La or Leh-Manali highway",
      "Sunrise at Pangong Tso",
      "Visit a local homestay in Nubra",
      "Camping under stars at Pangong"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "summer",
    "ideal_stay": "1 week",
    "rating": 5,
    // "notes": [
      // "Acclimatize for at least two full days in Leh before any high-altitude excursion — altitude sickness is real and serious.",
      // "Pangong Tso at first light with no other cars around is one of the most surreal experiences available in India.",
      // "Leh is expensive relative to the rest of India — budget accordingly, especially for taxis and permits."
    // ]
  },
  "keylong": {
    "city": "Keylong",
    "lat": 32.5681,
    "lng": 77.0241,
    "state": "himachal_pradesh",
    "region": "northern",
    "category": [],
    "must_visit": [
      "Keylong Monastery (Kardang Gompa)",
      "Triloknath Temple",
      "Shashur Monastery",
      "Bhaga River banks",
      "Baralacha La viewpoint"
    ],
    "must_try": [
      "Butter tea at a local guesthouse",
      "Tsampa (roasted barley meal)",
      "Trout from Bhaga river",
      "Walking to Kardang Gompa",
      "Night sky stargazing",
      "High mountain pass drive to Baralacha La"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "summer",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Keylong is a pit stop between Manali and Leh — but the Kardang Gompa is genuinely worth an hour's walk.",
      // "The town sits in a barren valley that looks almost Tibetan — the desolation is beautiful if you sit with it.",
      // "Temperatures drop sharply at night even in July — always carry warm layers."
    // ]
  },
  "manali": {
    "city": "Manali",
    "lat": 32.2396,
    "lng": 77.1887,
    "state": "himachal_pradesh",
    "region": "northern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Rohtang Pass",
      "Hadimba Devi Temple",
      "Solang Valley",
      "Old Manali",
      "Beas Kund Trek"
    ],
    "must_try": [
      "Siddu with ghee and dal",
      "Trout at riverside cafes in Old Manali",
      "Paragliding at Solang Valley",
      "Snow activities at Rohtang",
      "Apple cider from Kullu valley orchards",
      "Sunrise trek to Beas Kund base",
      "Evening bonfire in Old Manali"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "summer",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Old Manali has become a bit backpacker-touristy but it still has the best cafes and river-facing guesthouses.",
      // "Rohtang is worth the early 4am start — once crowds arrive after 9am, the magic evaporates.",
      // "Manali in October post-season is quieter, cheaper, and the autumn colours are extraordinary."
    // ]
  },
  "kullu": {
    "city": "Kullu",
    "lat": 31.95835,
    "lng": 77.10823,
    "state": "himachal_pradesh",
    "region": "northern",
    "category": [
      "hill_station"
    ],
    "must_visit": [
      "Raghunath Temple",
      "Great Himalayan National Park",
      "Bijli Mahadev Temple",
      "Kullu Dussehra ground",
      "Kasol day trip (Parvati Valley)"
    ],
    "must_try": [
      "Dham (traditional Kullu feast)",
      "River rafting on Beas",
      "Apple buying directly from orchards in season",
      "Trout fishing at Tirthan Valley",
      "Local wool shawl shopping at Akhara Bazaar"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "bike_rentals": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Kullu Dussehra is one of the most unique festivals in India — hundreds of local devtas (deities) are carried in procession.",
      // "Most travellers skip Kullu and go straight to Manali, which means you get the valley views without the crowd.",
      // "The Tirthan Valley nearby is genuinely off the radar — exactly what Manali used to be 15 years ago."
    // ]
  },
  "chandigarh": {
    "city": "Chandigarh",
    "lat": 30.73629,
    "lng": 76.7884,
    "state": "chandigarh",
    "region": "northern",
    "category": [
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Rock Garden (Nek Chand)",
      "Sukhna Lake",
      "Rose Garden (Zakir Hussain Garden)",
      "Capitol Complex (Le Corbusier)",
      "Government Museum & Art Gallery"
    ],
    "must_try": [
      "Butter chicken at any Sector 22 restaurant",
      "Chole kulche at Sector 22 chowk",
      "Lassi at Gopal's",
      "Evening cycling around Sukhna Lake",
      "Walk through Rock Garden — give it two full hours"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The Rock Garden is one of the most original outsider-art environments in the world — completely unexpected in a planned government city.",
      // "Chandigarh is the cleanest and most legible city in north India — it's genuinely pleasant just to walk around.",
      // "The Capitol Complex is a UNESCO site but often overlooked — Le Corbusier nerds will lose their minds here."
    // ]
  },
  "bikaner": {
    "city": "Bikaner",
    "lat": 28.01762,
    "lng": 73.31495,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "heritage",
      "desert"
    ],
    "must_visit": [
      "Junagarh Fort",
      "Karni Mata Temple (Deshnoke)",
      "Lalgarh Palace",
      "Bhandasar Jain Temple",
      "Ganga Government Museum"
    ],
    "must_try": [
      "Bikaneri Bhujia",
      "Rasgulla (local version)",
      "Camel safari",
      "Camel breeding farm visit",
      "Kote Gate bazaar walk"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Junagarh Fort is the real sleeper hit of Rajasthan — almost no tourists, insanely intricate interiors, and zero commercialisation.",
      // "The Rat Temple at Deshnoke is either the most disturbing or most fascinating thing you'll see in India — go early when the rats are most active.",
      // "Bikaneri bhujia from the original Haldiram's in town tastes completely different from anything you get in a packet — transformative."
    // ]
  },
  "sam": {
    "city": "Sam",
    "lat": 26.889,
    "lng": 70.7158,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "desert"
    ],
    "must_visit": [
      "Sam Sand Dunes",
      "Sunset point at the dunes",
      "Desert Camp",
      "Stargazing spot",
      "Camel safaris"
    ],
    "must_try": [
      "Camel ride at sunset",
      "Overnight desert camp stay",
      "Folk music and dance performance at camp",
      "Sleeping under open sky",
      "Rajasthani dal baati at camp"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The silence of the Sam dunes at 5am, before the camel touts arrive, is one of those rare moments that makes you understand why people travel.",
      // "Don't skip the overnight camp — watching the Milky Way from a Thar Desert dune is not something you can simulate anywhere else in India.",
      // "Avoid the peak tourist months of December-January if you want any solitude — the dunes get alarmingly crowded otherwise."
    // ]
  },
  "jaisalmer": {
    "city": "Jaisalmer",
    "lat": 26.91763,
    "lng": 70.90387,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "heritage",
      "desert"
    ],
    "must_visit": [
      "Jaisalmer Fort (Sonar Qila)",
      "Patwon Ki Haveli",
      "Salim Singh Ki Haveli",
      "Gadisar Lake",
      "Sam Sand Dunes"
    ],
    "must_try": [
      "Ker Sangri",
      "Mirchi Bada",
      "Rooftop chai overlooking the fort",
      "Desert jeep safari",
      "Camel trek to village",
      "Sunset at the dunes"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "Jaisalmer fort is a living fort — people still live, cook and run shops inside — and that makes it feel like a time machine rather than a museum.",
      // "The havelis here are the finest examples of sandstone carving you'll ever see, and most of the tourists walk right past them to get to the dunes.",
      // "Rent a bike and drive to the desert villages beyond Sam — that's where the real Rajasthan lives, not in the camel selfie zone."
    // ]
  },
  "jodhpur": {
    "city": "Jodhpur",
    "lat": 26.26841,
    "lng": 73.00594,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Mehrangarh Fort",
      "Jaswant Thada",
      "Umaid Bhawan Palace",
      "Ghanta Ghar (Clock Tower)",
      "Mandore Gardens"
    ],
    "must_try": [
      "Makhaniya Lassi",
      "Mirchi Vada",
      "Mawa Kachori",
      "Blue city walk in old town",
      "Mehrangarh sound and light show",
      "Breakfast at Shri Mishrilal Hotel"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "Mehrangarh is the most imposing fort in India — period. Standing at the top looking over the blue city is one of those views that rewires your brain.",
      // "The clock tower market at 8am, buying spices and sipping chai while the city wakes up — that's the real Jodhpur that Instagram misses.",
      // "The blue city is less uniformly blue than photos suggest but wandering those narrow lanes in the morning light is still completely magical."
    // ]
  },
  "ajmer-pushkar": {
    "city": "Ajmer & Pushkar",
    "lat": 26.4521,
    "lng": 74.63867,
    "state": "rajasthan",
    "region": "northern",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Dargah Sharif of Moinuddin Chishti",
      "Pushkar Lake",
      "Brahma Temple",
      "Ana Sagar Lake",
      "Taragarh Fort",
      "Savitri Mata Temple"
    ],
    "must_try": [
      "Pushkar malpua",
      "Lassi at a lakeside stall",
      "Sunset aarti at Pushkar Ghat",
      "Sufi qawwali at the Dargah",
      "Camel Fair (if in season)",
      "Shopping on Pushkar's main bazaar"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Ajmer's Dargah is one of the most powerful religious experiences in India regardless of your faith — the qawwali on Thursday nights is something else entirely.",
      // "Pushkar is Rajasthan's hippie town and the contrast with Ajmer's Islamic spiritual gravity just 11 km away is one of India's great juxtapositions.",
      // "The camel fair in November is absolute madness and absolutely worth planning your entire Rajasthan trip around."
    // ]
  },
  "ahmedabad-gandhinagar": {
    "city": "Ahmedabad & Gandhinagar",
    "lat": 23.02579,
    "lng": 72.58727,
    "state": "gujarat",
    "region": "western",
    "category": [
      "metro",
      "heritage"
    ],
    "must_visit": [
      "Sabarmati Ashram",
      "Adalaj Stepwell",
      "GIFT City",
      "Akshardham Temple Gandhinagar",
      "Sidi Saiyyed Mosque",
      "Science City Ahmedabad",
      "Calico Museum of Textiles",
      "Kankaria Lake",
      "Hutheesing Jain Temple"
    ],
    "must_try": [
      "Gujarati thali",
      "Fafda-Jalebi breakfast",
      "Khaman and Khandvi",
      "Undhiyu",
      "Heritage walk in pol area",
      "Kite festival experience (January)",
      "Manek Chowk night food market",
      "Sabarmati Riverfront evening walk"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 4,
    // "notes": [
      // "The UNESCO heritage walk through Ahmedabad's old city pols is genuinely one of the finest urban heritage experiences in all of India.",
      // "Gandhinagar is that rare Indian state capital that actually feels planned — clean, green, and oddly calming after Ahmedabad's intensity.",
      // "Manek Chowk transforms from a jewellery market by day to a street food paradise by night — don't make dinner plans, just go there.",
      // "Traffic is a nightmare but the metro has made getting around surprisingly easy now."
    // ]
  },
  "indore": {
    "city": "Indore",
    "lat": 22.71792,
    "lng": 75.8333,
    "state": "madhya_pradesh",
    "region": "central",
    "category": [
      "metro",
      "in_transit"
    ],
    "must_visit": [
      "Rajwada Palace",
      "Lal Bagh Palace",
      "Kanch Mandir",
      "Chappan Dukan (56 Shops)",
      "Central Museum",
      "Patalpani Waterfall"
    ],
    "must_try": [
      "Indori Poha with sev and jalebi",
      "Garadu chaat",
      "Sabudana khichdi",
      "Bhutte ka kees",
      "Sarafa Bazaar night food walk",
      "Chappan Dukan street food crawl"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Indore's Sarafa Bazaar at midnight — a jewellery market by day that becomes India's best night food market — is the most unique dining experience I've had in Central India.",
      // "The city is consistently ranked India's cleanest for a reason — Indori pride in their city is tangible and infectious.",
      // "Come hungry and plan no fixed itinerary — the best Indore experiences happen when you follow your nose through the lanes."
    // ]
  },
  "omkareshwar": {
    "city": "Omkareshwar",
    "lat": 22.2334,
    "lng": 76.1512,
    "state": "madhya_pradesh",
    "region": "central",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Omkareshwar Jyotirlinga Temple",
      "Mamleshwar Temple",
      "Island circumambulation (parikrama)",
      "Satmatrika Temple",
      "Narmada River ghats"
    ],
    "must_try": [
      "Morning aarti at the temple",
      "Boat ride on Narmada",
      "Narmada parikrama on foot",
      "Prasad thali",
      "Sunset meditation at the ghat"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The island itself is shaped like the OM symbol — something about knowing that as you walk the parikrama path above the Narmada gorge makes the whole experience quite otherworldly.",
      // "Far less crowded than Ujjain but just as spiritually charged — this is where you come if you want Narmada darshan without the tourist machinery.",
      // "The boat ride on the Narmada between the two temples at dawn, when the mist is still on the water, is genuinely serene."
    // ]
  },
  "nashik": {
    "city": "Nashik",
    "lat": 19.99727,
    "lng": 73.79096,
    "state": "maharashtra",
    "region": "western",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Trimbakeshwar Temple",
      "Panchvati (Sita Gufa, Kalaram Temple)",
      "Pandavleni Caves",
      "Nashik wineries (Sula, York)",
      "Ramkund"
    ],
    "must_try": [
      "Misal Pav",
      "Sabudana vada",
      "Wine tasting at Sula Vineyards",
      "Kumbh Mela darshan (if in cycle)",
      "Grape-stomping experience (February)",
      "Trimbakeshwar aarti"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "The bizarre combination of being a major Hindu pilgrimage town AND India's wine capital produces a uniquely schizophrenic energy — I love it.",
      // "Sula Vineyards at harvest time in February is legitimately world-class and totally unexpected in India's interior.",
      // "Trimbakeshwar has some of the most ornate temple architecture in Maharashtra and is always less mobbed than it deserves to be."
    // ]
  },
  "shirdi": {
    "city": "Shirdi",
    "lat": 19.76616,
    "lng": 74.47738,
    "state": "maharashtra",
    "region": "western",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Sai Baba Samadhi Mandir",
      "Dwarkamai Masjid",
      "Chavadi",
      "Gurusthan",
      "Shani Shingnapur (day trip)"
    ],
    "must_try": [
      "Temple prasad",
      "Breakfast at the prasadalaya",
      "Early morning darshan queue",
      "Palki procession",
      "Shej aarti"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "year_round",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "The devotional energy here is completely overwhelming in a way that's hard to prepare for — tens of thousands of people per day and yet the atmosphere is strangely calm.",
      // "Spend the night and catch the early morning Kakad aarti at 4:30am — the experience when the temple is half-lit and the bhajans echo off the stone is transformative.",
      // "The commercial zone around the temple is aggressively tacky — keep your eyes forward and walk straight to the complex."
    // ]
  },
  "sambhajinagar": {
    "city": "Sambhajinagar",
    "lat": 19.8762,
    "lng": 75.3433,
    "state": "maharashtra",
    "region": "western",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Ellora Caves",
      "Ajanta Caves",
      "Bibi Ka Maqbara",
      "Daulatabad Fort",
      "Panchakki"
    ],
    "must_try": [
      "Naan Qalia (Mughal-era mutton dish)",
      "Biryani at old city restaurants",
      "Full day at Ellora",
      "Sunrise at Ajanta",
      "Daulatabad fort climb"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Ellora's Kailasa Temple — carved downward from a single rock — is architecturally the most mind-bending structure I have ever stood inside.",
      // "Ajanta needs a dawn arrival; the painted caves in early light before the tourist buses arrive are exactly why people call this a world wonder.",
      // "Budget three full days minimum — Ellora, Ajanta, and Daulatabad each deserve a dedicated day and most tourists catastrophically underestimate this."
    // ]
  },
  "pune": {
    "city": "Pune",
    "lat": 18.51957,
    "lng": 73.85535,
    "state": "maharashtra",
    "region": "western",
    "category": [
      "metro",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Shaniwar Wada",
      "Aga Khan Palace",
      "Sinhagad Fort",
      "Osho International Meditation Resort",
      "Pataleshwar Cave Temple",
      "Dagdusheth Halwai Ganapati"
    ],
    "must_try": [
      "Misal Pav",
      "Vada Pav",
      "Pune Special Thali",
      "Koregaon Park café hopping",
      "Trekking to Sinhagad",
      "Pune FC football match (if in season)"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 4,
    // "notes": [
      // "Pune is one of the most liveable cities in India — the Sahyadri backdrop, the student energy, the café culture and the genuinely good weather makes you want to just stay.",
      // "Sinhagad at 5am before the weekend crowds hit — misty, silent, with tea and bhurji at the top — is one of Maharashtra's perfect mornings.",
      // "The city has gentrified rapidly but the old Peth areas still feel like 18th-century Maratha pulse — walk through Kasba and Mandai market."
    // ]
  },
  "mumbai": {
    "city": "Mumbai",
    "lat": 19.07283,
    "lng": 72.88261,
    "state": "maharashtra",
    "region": "western",
    "category": [
      "metro",
      "coastal",
      "in_transit"
    ],
    "must_visit": [
      "Gateway of India",
      "Marine Drive",
      "Elephanta Caves",
      "Dharavi",
      "Chhatrapati Shivaji Maharaj Terminus (CST)",
      "Bandra-Worli Sea Link"
    ],
    "must_try": [
      "Vada Pav at Kirti College",
      "Pav Bhaji at Juhu Beach",
      "Seafood at Gajalee or Trishna",
      "Local train experience",
      "Dharavi slum walk",
      "Sanjay Gandhi NP leopard safari",
      "Chowpatty beach bhel"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Mumbai is the only Indian city where the local train at rush hour feels like a rite of passage rather than an ordeal — do it at least once, it will teach you something.",
      // "Marine Drive at 6am, watching the city wake up over the Arabian Sea with a cutting chai from a nearby tapri — this is the real Mumbai.",
      // "The city never stops, never sleeps, never apologises for being itself — exhausting and completely intoxicating in equal measure."
    // ]
  },
  "goa": {
    "city": "Goa",
    "lat": 15.49574,
    "lng": 73.82624,
    "state": "goa",
    "region": "western",
    "category": [
      "coastal",
      "in_transit",
      "heritage"
    ],
    "must_visit": [
      "Calangute and Baga Beach",
      "Palolem Beach",
      "Basilica of Bom Jesus",
      "Se Cathedral",
      "Dudhsagar Falls",
      "Fort Aguada"
    ],
    "must_try": [
      "Fish curry rice",
      "Xacuti",
      "Bebinca",
      "Feni cocktail",
      "Cashew feni tasting",
      "Beach shack breakfast",
      "Spice plantation tour",
      "Saturday Night Market"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true,
      "taxis": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1 week",
    "rating": 5,
    // "notes": [
      // "South Goa is a completely different universe from North Goa — if your image of Goa is Baga-beach chaos, drive south and recalibrate entirely.",
      // "Rent a bike, ignore the beach shack raves, and just ride through the inland villages of Ponda and Divar island — that's where the real Goa magic lives.",
      // "Dudhsagar in monsoon is worth the muddy jeep trek — the waterfall in full force is one of those absurdly beautiful things."
    // ]
  },
  "kochi": {
    "city": "Kochi",
    "lat": 9.93988,
    "lng": 76.26022,
    "state": "kerala",
    "region": "southern",
    "category": [
      "metro",
      "heritage",
      "coastal",
      "in_transit"
    ],
    "must_visit": [
      "Fort Kochi",
      "Mattancherry Palace",
      "Jewish Synagogue",
      "Chinese Fishing Nets",
      "Marine Drive",
      "Cherai Beach"
    ],
    "must_try": [
      "Kerala fish curry with red rice",
      "prawn moilee",
      "duck roast",
      "appam with stew",
      "backwater ferry ride",
      "kathakali performance at Kerala Kathakali Centre",
      "Jew Town antique shopping",
      "sunset walk on Marine Drive"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "Fort Kochi at dusk felt like stepping into a Portuguese colonial painting — the spice smell and sea breeze hit differently here.",
      // "The ferry from Ernakulam to Fort Kochi is Rs 5 and gives you better views than any tourist boat.",
      // "Mattancherry's Jew Town is chaotic and crowded but the antique shops are genuinely fascinating — stumbled upon 200-year-old maps."
    // ]
  },
  "alleppey": {
    "city": "Alleppey",
    "lat": 9.49004,
    "lng": 76.3264,
    "state": "kerala",
    "region": "southern",
    "category": [
      "in_transit",
      "coastal"
    ],
    "must_visit": [
      "Alleppey Backwaters",
      "Vembanad Lake",
      "Alappuzha Beach",
      "Kuttanad (Venice of the East)",
      "Marari Beach",
      "Pathiramanal Bird Sanctuary"
    ],
    "must_try": [
      "overnight houseboat stay",
      "toddy with karimeen (pearl spot fish)",
      "crab curry at a local shack",
      "village canoe ride at dawn",
      "sunrise on the backwaters",
      "coconut prawn curry",
      "kayaking through narrow canals"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "The houseboat is overpriced if you book through hotels — find local operators at the jetty and negotiate directly for half the cost.",
      // "Woke up at 5am on the houseboat to complete silence and mist on the water — worth every rupee.",
      // "Kuttanad is rice farming below sea level; watching paddy fields surrounded by canals is genuinely surreal geography."
    // ]
  },
  "varkala": {
    "city": "Varkala",
    "lat": 8.7333,
    "lng": 76.7167,
    "state": "kerala",
    "region": "southern",
    "category": [
      "coastal",
      "in_transit",
      "pilgrimage"
    ],
    "must_visit": [
      "Varkala Cliff",
      "Papanasam Beach",
      "Janardana Swami Temple",
      "Black Beach",
      "Kappil Lake",
      "Sivagiri Mutt"
    ],
    "must_try": [
      "cliff-top café breakfast with sea view",
      "fresh seafood grilled to order on the cliff",
      "cliff paragliding",
      "sunset yoga session",
      "ayurvedic massage",
      "tender coconut on the beach",
      "Janardhana Swami Temple darshan at sunset"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Varkala cliff is Goa for people who've outgrown Goa — same vibe but quieter, cleaner, and with an actual temple.",
      // "The cliff path gets touristy fast but walk 10 minutes north of the main stretch and it's suddenly peaceful.",
      // "Avoid monsoon — the cliffs erode dangerously and most shacks shut down."
    // ]
  },
  "trivandrum": {
    "city": "Trivandrum",
    "lat": 8.4855,
    "lng": 76.94924,
    "state": "kerala",
    "region": "southern",
    "category": [
      "metro",
      "pilgrimage",
      "coastal"
    ],
    "must_visit": [
      "Padmanabhaswamy Temple",
      "Kovalam Beach",
      "Napier Museum",
      "Kuthiramalika Palace",
      "Ponmudi Hill Station",
      "Attukal Bhagavathy Temple"
    ],
    "must_try": [
      "puttu and kadala curry breakfast",
      "Kerala sadhya on banana leaf",
      "Padmanabhaswamy Temple darshan (queue early)",
      "Kovalam lighthouse climb",
      "Neyatinkara border market shopping",
      "fresh coconut water at Kovalam"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Padmanabhaswamy Temple has strict dress codes but the experience inside is genuinely spiritual — one of the richest temples in the world.",
      // "Kovalam is touristy but Lighthouse Beach at dawn before the crowds is lovely.",
      // "Trivandrum has surprisingly good café culture and a relaxed pace for a state capital."
    // ]
  },
  "vagamon": {
    "city": "Vagamon",
    "lat": 9.58692,
    "lng": 76.52132,
    "state": "kerala",
    "region": "southern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Vagamon Meadows",
      "Thangal Para",
      "Kurisumala Ashram",
      "Murugan Para",
      "Pine Forest",
      "Vagamon Lake"
    ],
    "must_try": [
      "paragliding over the meadows",
      "trekking to Thangal Para at sunrise",
      "fresh strawberries from local farms",
      "campfire night stay",
      "misty morning walk through pine forest",
      "local village chai"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Vagamon is what Munnar was 15 years ago — untouched, misty, and relatively unknown. Don't wait too long.",
      // "The paragliding here is genuinely thrilling — wide open meadows give you full sky views with no obstructions.",
      // "Roads are narrow and steep; a scooter rental makes exploring the surrounding hills much more fun."
    // ]
  },
  "coimbatore": {
    "city": "Coimbatore",
    "lat": 11.00555,
    "lng": 76.96612,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "in_transit"
    ],
    "must_visit": [
      "Isha Yoga Centre & Dhyanalinga",
      "Marudhamalai Temple",
      "VOC Park & Zoo",
      "Perur Pateeswarar Temple",
      "Black Thunder Water Park",
      "Siruvani Waterfalls"
    ],
    "must_try": [
      "Coimbatore idli-sambar breakfast at Annapoorna",
      "parotta with salna",
      "visit Dhyanalinga meditation dome",
      "evening at Brookefields mall",
      "Salem-style biryani",
      "filter coffee at any old-school mess",
      "Coimbatore banana chips"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Coimbatore is less a tourist city and more a gateway — to Ooty, Munnar, Wayanad, and Isha.",
      // "The Isha Yoga Centre alone justifies a stop here — the Dhyanalinga is one of the most energetically powerful spaces I've been in.",
      // "Great food city but not much to see beyond temples and the Isha campus."
    // ]
  },
  "ooty": {
    "city": "Ooty",
    "lat": 11.4102,
    "lng": 76.695,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "hill_station"
    ],
    "must_visit": [
      "Nilgiri Mountain Railway (Toy Train)",
      "Ooty Lake",
      "Botanical Gardens",
      "Doddabetta Peak",
      "Rose Garden",
      "Pykara Lake & Waterfalls"
    ],
    "must_try": [
      "toy train ride from Mettupalayam to Ooty",
      "Ooty homemade chocolate from local shops",
      "fresh eucalyptus oil buying",
      "horse riding at Ooty Lake",
      "lamb stew with bread at a local bakery",
      "varkey biscuits",
      "Nilgiri tea tasting"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "summer",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "The toy train is slow and rickety and absolutely magical — book months ahead for weekends.",
      // "Ooty gets brutally crowded in May-June school holidays; visit in March or September for the best experience.",
      // "The Botanical Gardens in full bloom during spring is genuinely worth the entry fee unlike most such places."
    // ]
  },
  "mysore": {
    "city": "Mysore",
    "lat": 12.29791,
    "lng": 76.63925,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "heritage",
      "pilgrimage"
    ],
    "must_visit": [
      "Mysore Palace",
      "Chamundeshwari Temple",
      "Brindavan Gardens",
      "St. Philomena's Cathedral",
      "Mysore Zoo",
      "Devaraja Market"
    ],
    "must_try": [
      "Mysore pak from Guru Sweet Mart",
      "Mysore masala dosa",
      "palace illumination on Sunday evenings",
      "royal dasara procession (Oct)",
      "Devaraja Market flower and spice shopping",
      "yoga class (Mysore is the ashtanga yoga capital)",
      "Mysore sandalwood soap buying"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "The palace on a Sunday evening with 100,000 bulbs lit up is one of the most dramatic sights in India — completely free.",
      // "Mysore is compact and walkable for a city; hired a cycle for a day and covered most of the old city.",
      // "Devaraja Market in the morning smells incredible — jasmine garlands stacked taller than people."
    // ]
  },
  "wayanad": {
    "city": "Wayanad",
    "lat": 11.6854,
    "lng": 76.132,
    "state": "kerala",
    "region": "southern",
    "category": [
      "hill_station",
      "heritage"
    ],
    "must_visit": [
      "Edakkal Caves",
      "Chembra Peak",
      "Banasura Sagar Dam",
      "Pookode Lake",
      "Soochipara Waterfalls",
      "Thirunelli Temple"
    ],
    "must_try": [
      "trek to Chembra Peak (heart-shaped lake at top)",
      "bamboo rafting at Pookode Lake",
      "Wayanad tribal village visit",
      "bamboo rice puttu",
      "jungle night safari",
      "coffee and pepper estate walk",
      "jackfruit halwa"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Chembra Peak trek is one of the best day treks in South India — the heart-shaped lake at the top is genuinely one of a kind.",
      // "Wayanad is misty, green, and tribal in character — the coffee estates here feel more authentic than Coorg.",
      // "Roads to Wayanad through the Ghat sections are genuinely beautiful — don't rush this drive."
    // ]
  },
  "rameshwaram": {
    "city": "Rameshwaram",
    "lat": 9.2885,
    "lng": 79.31271,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "pilgrimage",
      "coastal",
      "heritage"
    ],
    "must_visit": [
      "Ramanathaswamy Temple",
      "Dhanushkodi Ghost Town",
      "Pamban Bridge",
      "Adam's Bridge viewpoint",
      "Agni Theertham",
      "APJ Abdul Kalam Memorial"
    ],
    "must_try": [
      "22 theertham ritual bath (if you're up for it)",
      "sunrise at Agni Theertham beach",
      "fresh seafood at Dhanushkodi shacks",
      "Dhanushkodi ghost town walk at dawn",
      "Pamban rail bridge crossing by train",
      "pampering rice meals at local restaurants"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Dhanushkodi is one of the eeriest and most beautiful places in India — a ruined town at land's end facing Sri Lanka.",
      // "The Pamban Bridge at dawn, with fishing boats and pink sky, is a genuinely iconic image.",
      // "The temple corridor is 1.2km — the longest in the world — and it's absolutely hypnotic to walk through."
    // ]
  },
  "madurai": {
    "city": "Madurai",
    "lat": 9.919,
    "lng": 78.11953,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "heritage",
      "pilgrimage"
    ],
    "must_visit": [
      "Meenakshi Amman Temple",
      "Thirumalai Nayak Palace",
      "Gandhi Memorial Museum",
      "Koodal Azhagar Temple",
      "Vandiyur Mariamman Teppakulam",
      "Alagar Koil"
    ],
    "must_try": [
      "Meenakshi Temple corridor walk at night",
      "jigarthanda (local cooling drink)",
      "Madurai mutton biryani",
      "kari dosa at Murugan Idli Shop",
      "rooftop view of temple gopurams from nearby buildings",
      "parotta with Madurai-style salna",
      "jasmine garland buying at Nethaji market"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "Meenakshi Temple at night is other-worldly — the lit gopurams and the chanting create an atmosphere unlike anywhere else.",
      // "Jigarthanda is mandatory — it's a sweet, milky, nannari-flavoured cold drink unique to this city.",
      // "Madurai is hot, loud, and chaotic but has more concentrated temple architecture per square kilometre than almost anywhere."
    // ]
  },
  "guwahati": {
    "city": "Guwahati",
    "lat": 26.1844,
    "lng": 91.7458,
    "state": "assam",
    "region": "northeastern",
    "category": [
      "metro",
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "Kamakhya Temple",
      "Umananda Island Temple",
      "Assam State Museum",
      "Srimanta Sankardev Kalakshetra",
      "Brahmaputra River Cruise",
      "Pobitora Wildlife Sanctuary (day trip)"
    ],
    "must_try": [
      "Assamese thali with masor tenga",
      "Pitha (rice cakes) from street stalls",
      "Ou tenga amlaboroi",
      "Duck meat curry",
      "Ferry ride across the Brahmaputra at dusk",
      "Shop for Mekhela Chador at Pan Bazaar"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Guwahati is the obligatory hub — use it wisely as a launchpad, not a destination.",
      // "Kamakhya before 7am is genuinely powerful; after 9am it's a crowd management exercise.",
      // "The Brahmaputra at dusk from the ferry is one of those quiet moments that resets you."
    // ]
  },
  "shillong": {
    "city": "Shillong",
    "lat": 25.56892,
    "lng": 91.88313,
    "state": "meghalaya",
    "region": "northeastern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Elephant Falls",
      "Shillong Peak",
      "Ward's Lake",
      "Don Bosco Museum",
      "Umiam Lake",
      "Laitlum Canyons"
    ],
    "must_try": [
      "Jadoh (rice and pork)",
      "Dohneiong (pork with black sesame)",
      "Tungrymbai",
      "Kwai (betel nut) culture observation",
      "Live music at Police Bazaar cafes",
      "Drive to Cherrapunji (day trip)",
      "Local craft shopping at Police Bazaar"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Shillong has a vibe that's entirely its own — part hill town, part rock city, part rainforest.",
      // "The cloud ceiling drops in the evening and suddenly you're inside a painting.",
      // "Eat pork without guilt here — it's genuinely a cultural experience."
    // ]
  },
  "dawki": {
    "city": "Dawki",
    "lat": 25.1969,
    "lng": 92.0183,
    "state": "meghalaya",
    "region": "northeastern",
    "category": [
      "in_transit",
      "border_town"
    ],
    "must_visit": [
      "Umngot River",
      "Dawki Suspension Bridge",
      "Bangladesh Border Zero Point",
      "Shnongpdeng Village",
      "Tyrna Village (starting point for Nongriat trek)"
    ],
    "must_try": [
      "Boat ride on the Umngot river (mandatory)",
      "Camp on the riverbank overnight",
      "Cliff jumping at Shnongpdeng",
      "Kayaking on Umngot",
      "Cross-border market browsing"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true,
      "taxis": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 5,
    // "notes": [
      // "The Umngot river is so clear the boats look like they're floating on air — it genuinely looks photoshopped until you're there.",
      // "Come in November-December for the clearest water; monsoon turns it brown.",
      // "Shnongpdeng is where you stay if you want the real experience — not a hotel in Dawki town."
    // ]
  },
  "silchar": {
    "city": "Silchar",
    "lat": 24.82733,
    "lng": 92.79787,
    "state": "assam",
    "region": "northeastern",
    "category": [
      "in_transit",
      "heritage"
    ],
    "must_visit": [
      "Khaspur Ruins",
      "Maniharan Tunnel",
      "Bhubaneswari Temple",
      "Silchar Railway Station (historic)",
      "Barak River Ghat"
    ],
    "must_try": [
      "Barak Valley fish curry",
      "Shidol shutki (fermented fish chutney)",
      "Sour mustard greens with dal",
      "Boat ride on Barak river",
      "Evening walk at Silchar town market"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 2,
    // "notes": [
      // "Silchar is overlooked but has a quiet, unhurried Bengali-Assamese cultural blend that's genuinely interesting.",
      // "It's more of a base than a destination — but the food will catch you off guard.",
      // "The town runs at half-speed and that's its charm if you let yourself slow down."
    // ]
  },
  "dimapur": {
    "city": "Dimapur",
    "lat": 25.91174,
    "lng": 93.7217,
    "state": "nagaland",
    "region": "northeastern",
    "category": [
      "in_transit",
      "heritage",
      "border_town"
    ],
    "must_visit": [
      "Kachari Ruins",
      "Dimapur Ao Baptist Church",
      "Nagaland Zoological Park",
      "Triple Falls",
      "Herbs & Crafts Market"
    ],
    "must_try": [
      "Naga pork with bamboo shoot",
      "Smoked meat at local stalls",
      "Anishi (taro leaf dried)",
      "Try Naga chilli (Raja Mirchi) if you dare",
      "Explore Night Market for tribal crafts"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1 day",
    "rating": 2,
    // "notes": [
      // "Dimapur is Nagaland's ugly commercial face — a necessary stop, not a destination.",
      // "The Kachari ruins in the middle of the city are strangely haunting between all the traffic.",
      // "Stock up on smoked meats here before heading to Kohima — better variety and cheaper."
    // ]
  },
  "kohima": {
    "city": "Kohima",
    "lat": 25.67467,
    "lng": 94.11099,
    "state": "nagaland",
    "region": "northeastern",
    "category": [
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Kohima War Cemetery",
      "Nagaland State Museum",
      "Kisama Heritage Village",
      "Dzukou Valley",
      "Japfu Peak",
      "Kohima Cathedral"
    ],
    "must_try": [
      "Akini chokibo (steamed rice with vegetables)",
      "Fermented soybean (akhuni) dishes",
      "Galho (rice porridge)",
      "Naga tea (black with ginger and herbs)",
      "Hornbill Festival if visiting December",
      "Trek to Dzukou Valley"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Kohima War Cemetery is one of the most moving WWII sites in Asia — budget at least an hour of silence here.",
      // "The Hornbill Festival in December is one of India's most authentic cultural fests — worth planning a trip around.",
      // "Dzukou Valley feels like a different planet — do the overnight trek if your knees allow."
    // ]
  },
  "tinsukia": {
    "city": "Tinsukia",
    "lat": 27.48905,
    "lng": 95.35992,
    "state": "assam",
    "region": "northeastern",
    "category": [
      "in_transit"
    ],
    "must_visit": [
      "Dibru-Saikhowa National Park",
      "Maguri-Motapung Beel (wetland)",
      "Stilwell Road memorial",
      "Dehing Patkai Elephant Festival site",
      "Bordumsa Reserve Forest"
    ],
    "must_try": [
      "River dolphin watching at Maguri beel",
      "Jeep safari into Dibru-Saikhowa",
      "Feral horse watching (only place in India)",
      "Local Mishing tribe food",
      "Boat ride on the Brahmaputra tributaries"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true,
      "taxis": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 3,
    // "notes": [
      // "Tinsukia is for people who mean business about wildlife — the feral horses of Dibru-Saikhowa are something out of a dream.",
      // "The wetlands at Maguri beel at dawn are quiet enough to hear your own heartbeat.",
      // "Don't come expecting tourist infrastructure — come expecting untouched Assam."
    // ]
  },
  "itanagar": {
    "city": "Itanagar",
    "lat": 27.08694,
    "lng": 93.60987,
    "state": "arunachal_pradesh",
    "region": "northeastern",
    "category": [
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Ita Fort",
      "Jawaharlal Nehru State Museum",
      "Ganga Lake",
      "Buddhist Temple (Golden Pagoda)",
      "Namdapha National Park (accessible from here)"
    ],
    "must_try": [
      "Apong (rice beer)",
      "Bamboo shoot curry with pork",
      "Thukpa noodle soup",
      "Local tribal market at Naharlagun",
      "Hike around Ganga Lake at sunrise"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Itanagar requires an Inner Line Permit — get it sorted in advance or you'll waste your first day.",
      // "The state museum is genuinely excellent; more depth on Arunachali tribes than you'd expect.",
      // "It's a functional capital more than a tourist city, but the surrounding hills make up for it."
    // ]
  },
  "tawang": {
    "city": "Tawang",
    "lat": 27.57417,
    "lng": 91.92437,
    "state": "arunachal_pradesh",
    "region": "northeastern",
    "category": [
      "pilgrimage",
      "hill_station",
      "border_town"
    ],
    "must_visit": [
      "Tawang Monastery",
      "Sela Pass",
      "Madhuri Lake (Shungetser Lake)",
      "Bum La Pass",
      "Nuranang Waterfall",
      "War Memorial Tawang"
    ],
    "must_try": [
      "Butter tea (po cha)",
      "Thukpa with yak meat",
      "Cheese from local yak farms",
      "Drive over Sela Pass at 13,700 ft",
      "Visit Bum La Pass with army escort (permits needed)",
      "Evening prayer ceremony at Tawang Monastery"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Tawang Monastery at golden hour with the valley below is the kind of view that makes you reconsider everything.",
      // "The road via Sela Pass is terrifying and magnificent — go with a local driver who knows every blind curve.",
      // "Inner Line Permit and Protected Area Permit both needed — bureaucracy is annoying but the destination earns it."
    // ]
  },
  "dirang": {
    "city": "Dirang",
    "lat": 27.3547,
    "lng": 92.2397,
    "state": "arunachal_pradesh",
    "region": "northeastern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Dirang Dzong",
      "Thupsung Dhargye Ling Monastery",
      "Sangti Valley",
      "Dirang hot water spring"
    ],
    "must_try": [
      "Thukpa at a local eatery",
      "Momos with spicy chutney",
      "Walk along the Dirang River in Old Dirang",
      "Kiwi and apples from local orchards (in season)"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1-2 days",
    "rating": 3
  },
  "darjeeling": {
    "city": "Darjeeling",
    "lat": 27.03333,
    "lng": 88.26667,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "hill_station",
      "heritage"
    ],
    "must_visit": [
      "Tiger Hill sunrise",
      "Batasia Loop",
      "Darjeeling Himalayan Railway (Toy Train)",
      "Happy Valley Tea Estate",
      "Padmaja Naidu Himalayan Zoological Park",
      "Peace Pagoda"
    ],
    "must_try": [
      "First flush Darjeeling tea at a tea garden",
      "Momos from Chowrasta",
      "Thukpa at local eateries",
      "Ride the Toy Train between Darjeeling and Ghoom",
      "Dawn drive to Tiger Hill for Kanchenjunga views",
      "Browse Chowrasta market for woolen goods"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "Tiger Hill at 4am is a rite of passage — stand in the freezing dark and watch Kanchenjunga turn gold.",
      // "The Toy Train is slow, smoky, and absolutely perfect — do not skip it.",
      // "Darjeeling tea tastes different when you drink it at the estate where it's grown. That's not marketing, that's fact."
    // ]
  },
  "pelling": {
    "city": "Pelling",
    "lat": 27.2946,
    "lng": 88.6008,
    "state": "sikkim",
    "region": "northeastern",
    "category": [
      "hill_station",
      "pilgrimage"
    ],
    "must_visit": [
      "Pemayangtse Monastery",
      "Rabdentse Ruins",
      "Skywalk Pelling",
      "Singshore Bridge",
      "Kanchenjunga Falls",
      "Khecheopalri Lake"
    ],
    "must_try": [
      "Gundruk (fermented leafy greens)",
      "Chang (millet beer)",
      "Sel roti",
      "Dawn view of Kanchenjunga from your room window",
      "Skywalk over the valley",
      "Trek to Khecheopalri lake"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Pelling has arguably the best unobstructed Kanchenjunga view in the region — Gangtok can't compete on this front.",
      // "The Skywalk is touristy but gives you a genuine perspective on the scale of the valleys below.",
      // "Khecheopalri lake has a serenity that's hard to explain — the locals say birds remove every fallen leaf from the surface."
    // ]
  },
  "gangtok": {
    "city": "Gangtok",
    "lat": 27.32574,
    "lng": 88.61216,
    "state": "sikkim",
    "region": "northeastern",
    "category": [
      "hill_station",
      "heritage"
    ],
    "must_visit": [
      "Rumtek Monastery",
      "MG Marg",
      "Tsomgo Lake (Changu Lake)",
      "Nathu La Pass",
      "Enchey Monastery",
      "Namgyal Institute of Tibetology"
    ],
    "must_try": [
      "Phagshapa (pork with radish)",
      "Momos at MG Marg stalls",
      "Tongba (millet beer with bamboo straw)",
      "Chhurpi (hard yak cheese snack)",
      "Drive to Nathu La Pass at 14,140 ft",
      "Ropeway ride over the city"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Gangtok is more polished than most hill stations — MG Marg at night feels almost European, which is either charming or uncanny.",
      // "Nathu La Pass requires a permit and often closes — check weather and book well in advance.",
      // "The monastery circuit here is understated; you can feel the Tibetan Buddhist influence without it being performance."
    // ]
  },
  "siliguri": {
    "city": "Siliguri",
    "lat": 26.71004,
    "lng": 88.42851,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "in_transit"
    ],
    "must_visit": [
      "North Bengal State Zoo (Bengal Safari)",
      "ISKCON Temple Siliguri",
      "Kali Mandir",
      "Hong Kong Market",
      "Coronation Bridge (Sevoke Bridge)"
    ],
    "must_try": [
      "Momo at Hong Kong Market",
      "Thukpa at Nepali dhabas",
      "Darjeeling tea shopping at bulk vendors",
      "Day trip to Jaldapara or Gorumara",
      "Night street food at Junction area"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1 day",
    "rating": 2,
    // "notes": [
      // "Siliguri is a junction city — treat it as a logistics hub, not a destination, and it'll serve you well.",
      // "The Bengal Safari is actually worth 3 hours if you have time to spare.",
      // "Hong Kong Market for cheap electronics and the momo stalls around it are the two reasons to actually stop here."
    // ]
  },
  "bengaluru": {
    "city": "Bengaluru",
    "lat": 12.97194,
    "lng": 77.59369,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "metro",
      "in_transit"
    ],
    "must_visit": [
      "Cubbon Park",
      "Lalbagh Botanical Garden",
      "Bangalore Palace",
      "ISKCON Temple",
      "UB City",
      "Nandi Hills (day trip)"
    ],
    "must_try": [
      "masala dosa at MTR or Vidyarthi Bhavan",
      "craft beer at Toit or Arbor",
      "Bangalore breakfast trail",
      "Sunday antique market at Shivajinagar",
      "evening at Church Street",
      "filter coffee at Indian Coffee House",
      "biryani at Shivaji Military Hotel"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "year_round",
    "ideal_stay": "3-4 days",
    "rating": 4,
    // "notes": [
      // "Bangalore is best experienced as a resident, not a tourist — the city's soul is in its neighbourhood cafés and pub culture.",
      // "Traffic is genuinely terrible; always use the metro for cross-city travel and save auto for last miles.",
      // "Nandi Hills at sunrise is a classic Bangalore escape — leave by 4:30am to beat the mist and the crowds."
    // ]
  },
  "kanchipuram": {
    "city": "Kanchipuram",
    "lat": 12.83515,
    "lng": 79.70006,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "heritage",
      "pilgrimage"
    ],
    "must_visit": [
      "Kailasanathar Temple",
      "Ekambareswarar Temple",
      "Kamakshi Amman Temple",
      "Varadharaja Perumal Temple",
      "Vaikunta Perumal Temple",
      "Silk weaving workshops"
    ],
    "must_try": [
      "silk saree weaving unit visit",
      "Kailasanathar Temple sunrise visit",
      "Ekambareswarar mango tree (said to be 3500 years old)",
      "idli-sambar at local mess",
      "silk shopping directly from weavers",
      "Kamakshi Temple darshan"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Kanchipuram's Kailasanathar Temple is the oldest in Tamil Nadu and one of the best-preserved Pallava structures — genuinely underrated.",
      // "The silk weaving units let you watch the process up close — buying directly here saves significantly over Chennai.",
      // "Can be done as a day trip from Chennai but staying overnight gives you the temples without tourist crowds."
    // ]
  },
  "tirupati": {
    "city": "Tirupati",
    "lat": 13.63551,
    "lng": 79.41989,
    "state": "andhra_pradesh",
    "region": "southern",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Tirumala Venkateswara Temple",
      "Silathoranam (natural rock arch)",
      "Akasaganga Teertham",
      "Govindharaja Swamy Temple",
      "Sri Kapileswara Swamy Temple",
      "Chandragiri Fort"
    ],
    "must_try": [
      "Tirupati ladoo (prasadam)",
      "temple darshan (book special entry well in advance)",
      "hair tonsuring ritual if inclined",
      "Chandragiri Fort morning visit",
      "Tirupati local meals at Anna canteen",
      "dada hobbies bazaar shopping"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "The Tirumala temple at dawn with no crowd is a divine experience — book the Rs 300 special darshan online a month in advance.",
      // "Tirupati ladoos are genuinely different from reproductions — get them fresh from the official counters only.",
      // "The serpentine queue for general darshan can be 18+ hours; plan smart unless you have special entry."
    // ]
  },
  "srisailam": {
    "city": "Srisailam",
    "lat": 16.07217,
    "lng": 78.86816,
    "state": "andhra_pradesh",
    "region": "southern",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Mallikarjuna Jyotirlinga Temple",
      "Nagarjuna Sagar Dam viewpoint",
      "Srisailam Wildlife Sanctuary",
      "Shakti Peetha (Bhramaramba Devi)",
      "Patal Ganga Ropeway",
      "Srisailam Dam"
    ],
    "must_try": [
      "Mallikarjuna lingam abhishekam darshan",
      "ropeway ride to Patal Ganga on Krishna river",
      "jungle safari through Nagarjunasagar Srisailam Tiger Reserve",
      "village-style Andhra thali",
      "dam viewpoint at sunrise",
      "trek through the Nallamala forest"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Srisailam combines a Jyotirlinga with a massive dam and dense tiger forest — one of the most underrated religious-nature combos in India.",
      // "The ropeway over the Krishna gorge is vertiginous and spectacular — don't skip it.",
      // "The roads through Nallamala forest after dark can be risky; plan to arrive before sunset."
    // ]
  },
  "hyderabad": {
    "city": "Hyderabad",
    "lat": 17.38405,
    "lng": 78.45636,
    "state": "telangana",
    "region": "southern",
    "category": [
      "metro",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Charminar",
      "Golconda Fort",
      "Hussain Sagar Lake",
      "Qutb Shahi Tombs",
      "Salar Jung Museum",
      "Ramoji Film City"
    ],
    "must_try": [
      "Hyderabadi dum biryani at Paradise or Bawarchi",
      "Irani chai with Osmania biscuits",
      "haleem (especially during Ramadan)",
      "Charminar laad bazaar bangle shopping",
      "Golconda Fort light and sound show",
      "paya and nihari at Old City",
      "Karachi Bakery fruit biscuits"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Hyderabadi biryani is not a tourist dish — it's a cultural institution, and every local has a sworn loyalty to one shop.",
      // "Golconda Fort's acoustics test is genuinely clever; a clap at the entrance gate can be heard at the top of the fort.",
      // "Old Hyderabad near Charminar is a completely different world from Hitech City — don't leave without spending time in the bazaars."
    // ]
  },
  "shivamogga": {
    "city": "Shivamogga",
    "lat": 13.93157,
    "lng": 75.56791,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Jog Falls",
      "Sharavathi Wildlife Sanctuary",
      "Tyavarekoppa Lion & Tiger Reserve",
      "Keladi Temple",
      "Shivappa Nayaka Palace",
      "Kodachadri Peak (via Hosanagara)"
    ],
    "must_try": [
      "Jog Falls viewpoint trek (walk down to base)",
      "river rafting on Sharavathi",
      "Kodachadri peak trek overnight",
      "local akki rotti with chicken",
      "arecanut plantation walks",
      "fishing villages along Linganamakki reservoir"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Jog Falls in monsoon is one of the most powerful natural sights in India — the force of water is humbling.",
      // "Most people visit Jog Falls and leave the same day; staying in Shivamogga lets you explore the wildlife sanctuary and Kodachadri.",
      // "Shivamogga is a classic underrated Karnataka gem — lush, cheap, and barely touristy."
    // ]
  },
  "pondicherry": {
    "city": "Pondicherry",
    "lat": 11.93381,
    "lng": 79.82979,
    "state": "pondicherry",
    "region": "southern",
    "category": [
      "coastal",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "French Quarter (White Town)",
      "Auroville",
      "Sri Aurobindo Ashram",
      "Promenade Beach",
      "Basilica of the Sacred Heart of Jesus",
      "Paradise Beach"
    ],
    "must_try": [
      "French bakery breakfast in White Town",
      "crêpes and espresso at Café des Arts",
      "Auroville Matrimandir meditation (book ahead)",
      "sunrise at Promenade Beach",
      "cycling White Town streets at 7am before traffic",
      "fresh seafood at Seagulls restaurant",
      "Pondicherry-style fish curry"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "White Town at dawn on a rented bicycle is one of my favourite things to do in South India — bougainvillea walls and French villas before the scooters arrive.",
      // "Auroville Matrimandir requires advance registration — don't show up without it expecting to get in.",
      // "The French Quarter is genuinely pleasant but gets overrun by Chennai weekenders on Saturdays — arrive Sunday morning."
    // ]
  },
  "chennai": {
    "city": "Chennai",
    "lat": 13.08784,
    "lng": 80.27847,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "metro",
      "coastal",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Marina Beach",
      "Kapaleeshwarar Temple",
      "Government Museum & Egmore",
      "Fort St. George",
      "Mahabalipuram (day trip)",
      "San Thome Basilica"
    ],
    "must_try": [
      "chettinad chicken curry at Anjappar",
      "filter coffee at Saravana Bhavan",
      "Marina Beach sundal (boiled chickpeas snack)",
      "Mylapore street walk at dawn",
      "Parotta and egg curry at local mess",
      "Besant Nagar beach evening",
      "Kothu parotta at 1am"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": true,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Chennai doesn't show off — it's a working city, and you have to seek out its pleasures rather than have them presented.",
      // "The Mylapore neighbourhood around Kapaleeshwarar Temple is the real Chennai — flower sellers, silk saree shops, and kolam drawings on every doorstep.",
      // "Marina Beach at 6am is serene; by 9am it's one of the most densely packed beaches in the world."
    // ]
  },
  "sonmarg": {
    "city": "Sonmarg",
    "lat": 34.3027,
    "lng": 75.2948,
    "state": "jammu_kashmir",
    "region": "northern",
    "category": [
      "hill_station"
    ],
    "must_visit": [
      "Thajiwas Glacier",
      "Vishansar Lake trek",
      "Krishnasar Lake",
      "Zoji La Pass",
      "Baltal side valley"
    ],
    "must_try": [
      "Glacial snow activities at Thajiwas",
      "Trout from Sindh river",
      "Noon chai in meadow camps",
      "Pony ride to the glacier",
      "Camping in the high meadows",
      "Drive towards Zoji La for sunrise views"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "summer",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Sonmarg's meadows in June when the snow is still on the peaks and the wildflowers are out is as beautiful as Kashmir gets.",
      // "The road to Zoji La is hair-raising but worth it for the views — only attempt in good weather.",
      // "Thajiwas Glacier is just a 2km walk from the main meadow — you don't need a pony unless you want one."
    // ]
  },
  "baltal": {
    "city": "Baltal",
    "lat": 34.2139,
    "lng": 75.4767,
    "state": "jammu_kashmir",
    "region": "northern",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Amarnath Cave Temple (trek from Baltal)",
      "Baltal base camp",
      "Sindh river crossing",
      "Zoji La pass view",
      "High altitude meadow walks"
    ],
    "must_try": [
      "Amarnath Yatra darshan (if in season)",
      "High altitude langar at base camp",
      "Glacial stream crossing experience",
      "Watching the yatra procession from the valley",
      "Camping at 9,000 ft under stars"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "summer",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Baltal is the shorter and steeper route to Amarnath — 14km versus 36km from Pahalgam, but more demanding.",
      // "The Yatra season is July-August only — outside that window Baltal is just a beautiful but basic camp site.",
      // "Physical fitness and acclimatization matter here — altitude and gradient together catch many people off guard."
    // ]
  },
  "banihal-udhampur": {
    "city": "Udhampur",
    "lat": 33.43647,
    "lng": 75.19684,
    "state": "jammu_kashmir",
    "region": "northern",
    "category": ["in_transit", "hill_station"],
    "must_visit": [
      "Banihal Railway Station (highest broad-gauge section)",
      "Patnitop Hill Station",
      "Sudh Mahadev Temple",
      "Nathatop viewpoint",
      "Chenab Bridge viewpoint (world's highest railway bridge)"
    ],
    "must_try": [
      "Rajma chawal at Patnitop dhabas",
      "Snow at Patnitop in winter",
      "Hot pakoras at highway stalls",
      "Viewpoint stop at Chenab gorge",
      "Drive through the Banihal-Udhampur mountain stretch at dawn"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "summer",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "The Chenab Railway Bridge under construction (now complete) is an engineering marvel — worth a dedicated stop.",
      // "Patnitop is a pleasant, undiscovered Himalayan meadow town that deserves more attention than it gets.",
      // "This corridor has transformed with the Udhampur-Srinagar-Baramulla Rail Link — train travel here is now possible."
    // ]
  },
  "orchha": {
    "city": "Orchha",
    "lat": 25.35192,
    "lng": 78.64033,
    "state": "madhya_pradesh",
    "region": "central",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Orchha Fort Complex",
      "Raja Ram Temple",
      "Chaturbhuj Temple",
      "Laxminarayan Temple (murals)",
      "Jahangir Mahal",
      "Orchha cenotaphs on Betwa river"
    ],
    "must_try": [
      "Peda at the temple",
      "Betwa river boat ride",
      "Sunrise at the cenotaphs",
      "Cycling between temples",
      "Sunset from the fort ramparts"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 5,
    // "notes": [
      // "Orchha is one of those rare places that feels completely frozen in time — 17th-century cenotaphs standing in the river with vultures overhead and almost no other tourists.",
      // "The Raja Ram Temple is the only place in India where Lord Ram is worshipped as a king rather than a god and carries a unique military tradition — fascinating.",
      // "Stay overnight to get the town to yourself after the day-trippers leave — the morning light on the Betwa ghats is extraordinary."
    // ]
  },
  "jhansi": {
    "city": "Jhansi",
    "lat": 25.45887,
    "lng": 78.57994,
    "state": "madhya_pradesh",
    "region": "central",
    "category": [
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Jhansi Fort",
      "Rani Mahal",
      "Government Museum",
      "Shiv Mandir Khandagiri",
      "St. Jude's Shrine"
    ],
    "must_try": [
      "Bedai-kachori breakfast",
      "Tehri (saffron rice)",
      "Jhansi ki Rani son et lumière show",
      "Local bazaar walk",
      "Day trip to Orchha"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Jhansi is primarily a gateway city rather than a destination but the fort carries genuine weight — standing where Lakshmibai made her last stand is powerful.",
      // "Most people rush through on the way to Orchha or Khajuraho but the Government Museum has an excellent collection of local sculpture worth an hour.",
      // "The town's Bundeli food — particularly the tehri and bedai — is distinct from both UP and MP cuisines and should not be missed."
    // ]
  },
  "khajuraho": {
    "city": "Khajuraho",
    "lat": 24.8318,
    "lng": 79.9229,
    "state": "madhya_pradesh",
    "region": "central",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Western Temple Group (Kandariya Mahadeva)",
      "Eastern Temple Group",
      "Southern Group",
      "Archaeological Museum",
      "Raneh Falls (day trip)",
      "Ken Gharial Sanctuary"
    ],
    "must_try": [
      "Sound and light show at Western Temples",
      "Cycling between temple groups",
      "Sunrise at Kandariya Mahadeva",
      "Tribal art shopping",
      "Local thali at dhabas"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "The sculptures here are not what the internet's obsession with the erotic panels suggests — the temple complexes are among the finest examples of Chandela architecture and the cosmic iconography is genuinely complex.",
      // "Most tourists do a three-hour walk and leave — rent a cycle, slow down, and spend a full day in the western group alone, it rewards patience enormously.",
      // "Raneh Falls nearby — red and grey volcanic gorge cut by the Ken river — is one of Madhya Pradesh's best kept natural secrets."
    // ]
  },
  "prayagraj": {
    "city": "Prayagraj",
    "lat": 25.4358,
    "lng": 81.8463,
    "state": "uttar_pradesh",
    "region": "northern",
    "category": [
      "pilgrimage",
      "heritage"
    ],
    "must_visit": [
      "Triveni Sangam",
      "Allahabad Fort",
      "Anand Bhavan",
      "Khusro Bagh",
      "Hanuman Mandir (inverted idol)"
    ],
    "must_try": [
      "Triveni Sangam holy dip",
      "Tehri and kachori at Civil Lines",
      "Aloo tikki chaat near Sangam",
      "Chai at old bazaar stalls",
      "Maha Kumbh experience (if timing allows)",
      "Boat ride to Sangam confluence"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The Sangam at dawn when the mist sits on the water feels genuinely sacred regardless of belief.",
      // "Kumbh Mela here is once in a lifetime if you can handle the scale — otherwise the city is a calm two-day stop.",
      // "Anand Bhavan gives you a real window into the freedom movement that textbooks miss."
    // ]
  },
  "ayodhya": {
    "city": "Ayodhya",
    "lat": 26.79909,
    "lng": 82.2047,
    "state": "uttar_pradesh",
    "region": "northern",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Ram Mandir",
      "Hanuman Garhi",
      "Kanak Bhawan",
      "Saryu Ghat",
      "Ram Ki Paidi"
    ],
    "must_try": [
      "Evening aarti at Saryu Ghat",
      "Prasad at Ram Mandir",
      "Peda and ladoo from local sweet shops",
      "Boat ride on Saryu river",
      "Chaat near Hanuman Garhi steps",
      "Parikrama of the main temple complex"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The new Ram Mandir is architecturally stunning — the scale of devotion around it is something you can only feel in person.",
      // "Saryu Ghat at dusk with the aarti is a quieter, more personal version of the Varanasi experience.",
      // "Crowds during Ram Navami and Diwali are immense — plan accordingly or avoid peak days."
    // ]
  },
  "lucknow": {
    "city": "Lucknow",
    "lat": 26.83928,
    "lng": 80.92313,
    "state": "uttar_pradesh",
    "region": "northern",
    "category": [
      "heritage"
    ],
    "must_visit": [
      "Bara Imambara",
      "Chota Imambara",
      "Rumi Darwaza",
      "Hazratganj",
      "Residency Ruins"
    ],
    "must_try": [
      "Tunday Kababi galouti kebab",
      "Lucknowi biryani at Wahid or Idris",
      "Kulfi at Prakash Kulfi",
      "Basket chaat at Chowk",
      "Sheermal and malaai gilori paan",
      "Walking tour of Aminabad bazaar"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "The food alone justifies the trip — Tunde Kababi is not hype, it genuinely melts.",
      // "Bara Imambara's bhul-bhulaiya maze is one of the most underrated architectural experiences in India.",
      // "Lucknow has a slowness and grace to it that most north Indian cities have lost — lean into it."
    // ]
  },
  "bodh-gaya": {
    "city": "Bodh Gaya",
    "lat": 24.69808,
    "lng": 84.9869,
    "state": "bihar",
    "region": "eastern",
    "category": [
      "pilgrimage",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Mahabodhi Temple",
      "Bodhi Tree",
      "Great Buddha Statue",
      "Thai Monastery",
      "Japanese Temple",
      "Dungeshwari Cave (Sujata Stupa)"
    ],
    "must_try": [
      "Sit under the Bodhi Tree in meditation (even if you're not Buddhist)",
      "Visit Mahabodhi at 5am for the morning prayer",
      "Tibetan food at monasteries",
      "Witness the international Buddhist prayer congregation",
      "Walk the Chakramarana (walking meditation path)",
      "Bodhgaya Market for Buddhist artifacts"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "The Mahabodhi Temple complex at dawn, with monks chanting from every direction, is genuinely transcendent.",
      // "Buddhists from Thailand, Japan, Sri Lanka, Tibet all share this space — the diversity of devotion is the attraction.",
      // "It's a pilgrimage site, not a tourist attraction — carry that energy into how you move through it."
    // ]
  },
  "deoghar": {
    "city": "Deoghar",
    "lat": 24.4802,
    "lng": 86.6919,
    "state": "jharkhand",
    "region": "eastern",
    "category": [
      "pilgrimage"
    ],
    "must_visit": [
      "Baidyanath Dham Temple (Jyotirlinga)",
      "Basukinath Temple",
      "Nandan Pahar",
      "Tapovan Cave",
      "Trikuta Hills Ropeway",
      "Satsang Ashram"
    ],
    "must_try": [
      "Prasad from temple (Pedha)",
      "Shravani Mela if visiting during August",
      "Evening Aarti at Baidyanath Dham",
      "Litti chokha",
      "Local peda sweets from Deoghar halwais"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Baidyanath Dham is one of the twelve Jyotirlingas — during Shravani Mela, millions walk hundreds of kilometers to offer water here.",
      // "The intensity of devotion here is unlike anything you'll see at more 'accessible' temples.",
      // "Outside of Shravani Mela it's quieter and more manageable — you can actually touch the sanctum."
    // ]
  },
  "digha": {
    "city": "Digha",
    "lat": 21.62776,
    "lng": 87.51965,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "coastal",
      "in_transit"
    ],
    "must_visit": [
      "Old Digha Beach",
      "New Digha Beach",
      "Amarabati Park",
      "Marine Aquarium & Research Centre",
      "Talsari Beach (Odisha border)"
    ],
    "must_try": [
      "Fresh prawn and crab at beach-side stalls",
      "Fried hilsa if in season",
      "Walk the beach at dawn when it's empty",
      "Sunset at New Digha with local tea",
      "Day trip to Shankarpur or Mandarmani"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 2,
    // "notes": [
      // "Digha is the Bengalis' goa — affordable, accessible, and perpetually crowded on weekends.",
      // "Go on a weekday or it's just wall-to-wall people from Kolkata with speakers playing Bengali film songs.",
      // "The seafood is the actual reason to come — ignore the over-developed beach and focus on the food."
    // ]
  },
  "kharagpur": {
    "city": "Kharagpur",
    "lat": 22.3297,
    "lng": 87.3236,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "in_transit"
    ],
    "must_visit": [
      "IIT Kharagpur Campus",
      "Kharagpur Railway Station (longest platform in India)",
      "Hijli Detention Camp",
      "Nehru Museum of Science & Technology",
      "Balasore-Kharagpur expressway stretch"
    ],
    "must_try": [
      "Eat at the IIT kumbha (mess) if you know someone inside",
      "Platform tea at Kharagpur station",
      "Matir bhande mutton from local dhabas",
      "Observe the engineering student culture",
      "Visit the Hijli Campus heritage buildings"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1 day",
    "rating": 2,
    // "notes": [
      // "Kharagpur is not a tourist destination — it's a university town that happens to have India's longest railway platform.",
      // "The IIT campus is genuinely beautiful if you can get a pass in — colonial bungalows and tree-lined avenues.",
      // "A useful overnight break on the Kolkata-Bhubaneswar road trip rather than a standalone trip."
    // ]
  },
  "cuttack": {
    "city": "Cuttack",
    "lat": 20.46497,
    "lng": 85.87927,
    "state": "odisha",
    "region": "eastern",
    "category": [
      "heritage",
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "Barabati Fort",
      "Kadam Rasul Mosque",
      "Cuttack Chandi Temple",
      "Mahanadi Riverfront",
      "Silver Filigree workshops (Tarakasi)",
      "Netaji Birth Place Museum"
    ],
    "must_try": [
      "Dahibara Aludum (street food classic)",
      "Rasabali",
      "Cuttack Chaat at the lane near Balu Bazaar",
      "Silver filigree jewelry workshop visit",
      "Bara ghanta (taro curry)",
      "Dusk walk along Mahanadi ghats"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Cuttack's silver filigree craft is some of the finest in the world — a workshop visit is genuinely mind-blowing.",
      // "Dahibara Aludum at the roadside stalls is the kind of street food that ruins restaurant versions for you.",
      // "Netaji Subhas Chandra Bose was born here — the museum is small but sincere."
    // ]
  },
  "visakhapatnam": {
    "city": "Visakhapatnam",
    "lat": 17.68009,
    "lng": 83.20161,
    "state": "andhra_pradesh",
    "region": "eastern",
    "category": [
      "coastal",
      "metro",
      "heritage"
    ],
    "must_visit": [
      "RK Beach",
      "Kailasagiri Hill Park",
      "Submarine Museum (INS Kursura)",
      "Araku Valley (day trip)",
      "Borra Caves",
      "VUDA Park"
    ],
    "must_try": [
      "Pesarattu with ginger chutney",
      "Royyala (prawn) curry at beach restaurants",
      "Fresh-caught fish at Jodugullapalem fish market",
      "Drive to Araku Valley on the Ghat Road",
      "Borra cave exploration",
      "Vizag Biryani (different from Hyderabadi)"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Vizag is an underrated coastal city — less chaotic than Chennai, less expensive than Goa, and genuinely beautiful.",
      // "The Araku Valley day trip is mandatory — the ghat road alone is worth it.",
      // "INS Kursura submarine museum is one of the few places you can go inside a decommissioned navy submarine — claustrophobic but fascinating."
    // ]
  },
  "araku": {
    "city": "Araku",
    "lat": 18.327,
    "lng": 82.8756,
    "state": "andhra_pradesh",
    "region": "southern",
    "category": [
      "hill_station",
      "heritage"
    ],
    "must_visit": [
      "Borra Caves",
      "Araku Valley Coffee Plantations",
      "Tribal Museum (ITDA)",
      "Chaparai Water Cascades",
      "Padmapuram Gardens",
      "Galikonda View Point"
    ],
    "must_try": [
      "Araku valley coffee (buy directly from tribal cooperative)",
      "train journey from Visakhapatnam (one of the most scenic rail routes in India)",
      "tribal village walk",
      "bamboo chicken (chicken cooked inside bamboo)",
      "Borra Caves stalactite tour",
      "local tribal millet dishes"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "The Kirandul Express train through the Eastern Ghats to Araku is genuinely one of the most scenic rail journeys in India — window seat mandatory.",
      // "Borra Caves are much larger and more impressive than I expected — the limestone formations are extraordinary.",
      // "Araku coffee is excellent and dirt cheap at the source; the tribal cooperatives sell it at a fraction of what Chennai shops charge."
    // ]
  },
  "coorg": {
    "city": "Coorg",
    "lat": 12.42602,
    "lng": 75.7382,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "hill_station"
    ],
    "must_visit": [
      "Abbey Falls",
      "Raja's Seat",
      "Talakaveri (Kaveri River Source)",
      "Namdroling Monastery (Golden Temple)",
      "Dubare Elephant Camp",
      "Tadiandamol Peak"
    ],
    "must_try": [
      "Coorg pork curry with akki rotti",
      "coffee estate walk and tasting",
      "elephant bathing at Dubare camp",
      "Tadiandamol trek (highest peak in Coorg)",
      "Kodava-style homestay dinner",
      "locally grown filter coffee"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Coorg is best enjoyed at a homestay run by a Kodava family — the food, hospitality, and local knowledge are unmatched.",
      // "The Namdroling Golden Temple is surprisingly spectacular — gold-lacquered Tibetan Buddhist architecture in the middle of coffee country.",
      // "Monsoon Coorg is lush but the roads get bad; October-March is the sweet spot."
    // ]
  },
  "chikkamagaluru": {
    "city": "Chikkamagaluru",
    "lat": 13.32231,
    "lng": 75.774,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "hill_station"
    ],
    "must_visit": [
      "Mullayanagiri Peak",
      "Baba Budangiri",
      "Kudremukh National Park",
      "Hebbe Falls",
      "Kemmanagundi Hill Station",
      "Bhadra Wildlife Sanctuary"
    ],
    "must_try": [
      "Mullayanagiri peak trek (highest in Karnataka)",
      "Kudremukh jungle trek (requires forest permit)",
      "local filter coffee at Chikkamagaluru town",
      "pepper and cardamom estate tour",
      "night stay at coffee estate homestay",
      "kadubu (steamed rice dumpling) breakfast"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Mullayanagiri at dawn is magnificent — you're above the clouds and can see all the way to the coast on a clear day.",
      // "Chikkamagaluru is overrun by Bangaloreans on weekends; plan for weekdays if you want the quiet coffee estate vibe.",
      // "Kudremukh requires advance forest department permits but is one of the most pristine treks in the Western Ghats."
    // ]
  },
  "hampi": {
    "city": "Hampi",
    "lat": 15.3352,
    "lng": 76.4603,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Virupaksha Temple",
      "Vittala Temple & Stone Chariot",
      "Matanga Hill (sunrise point)",
      "Hampi Bazaar ruins",
      "Elephant Stables",
      "Hemakuta Hill"
    ],
    "must_try": [
      "sunrise on Matanga Hill",
      "coracle ride across Tungabhadra river to Hippie Island",
      "boulder scrambling in the ruins",
      "banana pancake and chai at Virupapur Gadde guesthouses",
      "evening light on Vittala Temple",
      "bicycle through the ruins at dusk",
      "Tungabhadra river sunset"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Hampi is possibly the most atmospheric place in South India — 500-year-old Vijayanagara empire ruins scattered across a lunar boulder landscape.",
      // "The coracle ferry to Hippie Island is the best Rs 20 you'll spend in India — the other side has a completely different backpacker energy.",
      // "Hire a bicycle, not an auto — the ruins are spread out and half the joy is cycling through paddy fields between temples."
    // ]
  },
  "kodaikanal": {
    "city": "Kodaikanal",
    "lat": 10.2381,
    "lng": 77.4892,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Kodaikanal Lake",
      "Coaker's Walk",
      "Bryant Park",
      "Pillar Rocks",
      "Green Valley View (Suicide Point)",
      "Bear Shola Falls"
    ],
    "must_try": [
      "boat ride on Kodaikanal Lake",
      "Coaker's Walk at sunrise in the mist",
      "fresh eucalyptus oil and homemade chocolate shopping",
      "horse riding around the lake",
      "Pillar Rocks viewpoint at sunset",
      "Kodaikanal Special Porridge at local restaurants"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true,
      "taxis": true
    },
    "ideal_season": "summer",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Kodaikanal is the cooler, quieter cousin of Ooty — same colonial hill-station charm with better forest trails.",
      // "Coaker's Walk on a clear morning gives views all the way to the plains — worth waking up at 6am for.",
      // "The local chocolate shops are tourist traps; the homemade stuff from tiny stalls near the lake is genuinely good and cheap."
    // ]
  },
  "poombarai": {
    "city": "Poombarai",
    "lat": 9.84745,
    "lng": 77.29603,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Poombarai Village viewpoint",
      "Pambar River banks",
      "Kurinji Andavar Temple",
      "Berijam Lake (permit required)",
      "Perumal Peak trails",
      "Old terraced shola forests"
    ],
    "must_try": [
      "offbeat trek through cardamom and coffee estates",
      "sunrise from Poombarai hilltop terrace",
      "local tribal home cooking",
      "Berijam Lake morning walk (Forest Dept permit)",
      "cycling through the shola grassland edges",
      "fresh cardamom chai from village shops"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Poombarai is a genuinely hidden gem above Kodaikanal — most tourists never come this far, which is precisely the point.",
      // "The terraced vegetable gardens against the misty backdrop look like a painting — best light in the early morning.",
      // "Almost zero tourist infrastructure; carry food and water and book accommodation well in advance."
    // ]
  },
  "theni": {
    "city": "Theni",
    "lat": 10.01115,
    "lng": 77.47772,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Megamalai Wildlife Sanctuary",
      "High Wavy Mountains",
      "Suruli Falls",
      "Kumbakkarai Falls",
      "Bodi Mettu viewpoint",
      "Vaigai River origin"
    ],
    "must_try": [
      "Megamalai tea estate walk",
      "cardamom and pepper plantation visits",
      "Suruli Falls swimming",
      "local Theni biryani (distinct Chettinad-adjacent style)",
      "Bodinayakkanur grapes (it's the grape capital of TN)",
      "jungle trekking permits through forest department"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Theni is primarily a base for Megamalai — one of Tamil Nadu's most beautiful and least visited wildlife sanctuaries.",
      // "Bodinayakkanur is the grape capital of Tamil Nadu; the vineyards and fruit markets here are a genuine surprise.",
      // "Most people rush through Theni on their way to Munnar or Kodaikanal; spending a night here rewards you with serene, unhurried access to the hills."
    // ]
  },
  "munnar": {
    "city": "Munnar",
    "lat": 10.08818,
    "lng": 77.06239,
    "state": "kerala",
    "region": "southern",
    "category": [
      "hill_station"
    ],
    "must_visit": [
      "Eravikulam National Park (Nilgiri Tahr)",
      "Top Station viewpoint",
      "Mattupetty Dam",
      "Anamudi Peak (highest in South India)",
      "Tea Museum",
      "Attukal Waterfalls"
    ],
    "must_try": [
      "sunrise at Top Station",
      "Eravikulam National Park tahr sighting",
      "tea factory tour and tasting",
      "Munnar tea-estate cycling",
      "echo point boat ride",
      "Munnar special tea (cardamom and ginger blend)",
      "camping at Rajamala"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Munnar's tea estates in the morning mist are iconic for a reason — the green-on-green landscape is endlessly photogenic.",
      // "Eravikulam Park is the only place in the world to see the Nilgiri Tahr; go early for best sightings.",
      // "Munnar is crowded on weekends year-round; book accommodation early and arrive midweek for the best experience."
    // ]
  },
  "thrissur": {
    "city": "Thrissur",
    "lat": 10.51667,
    "lng": 76.21667,
    "state": "kerala",
    "region": "southern",
    "category": [
      "heritage",
      "pilgrimage"
    ],
    "must_visit": [
      "Vadakkunnathan Temple",
      "Thrissur Pooram venue (Thekkinkadu Maidan)",
      "Guruvayur Temple (30km)",
      "Kerala Sangeetha Nataka Academy",
      "Archaeological Museum",
      "Athirapally Waterfalls (60km)"
    ],
    "must_try": [
      "Thrissur Pooram festival (May)",
      "Guruvayur Temple darshan and elephants",
      "Athirapally Falls morning visit",
      "puttu-kadala curry breakfast at any local mess",
      "Kerala traditional mural art class",
      "Shakkara Payasam (sweet rice dessert at temples)"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "If you are here during Thrissur Pooram, cancel all plans and stay — it's the most spectacular elephant festival in the world.",
      // "Athirapally waterfall is worth the 60km trip, especially post-monsoon when the water volume is massive.",
      // "Thrissur is Kerala's cultural capital — more traditional and Brahminical than Kochi, which gives it a different energy."
    // ]
  },
  "palakkad": {
    "city": "Palakkad",
    "lat": 10.7867,
    "lng": 76.6548,
    "state": "kerala",
    "region": "southern",
    "category": [
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Palakkad Fort",
      "Silent Valley National Park",
      "Malampuzha Dam & Gardens",
      "Nelliyampathy Hills",
      "Dhoni Waterfalls",
      "Parambikulam Tiger Reserve"
    ],
    "must_try": [
      "Silent Valley National Park trek (permit required)",
      "Nelliyampathy sunrise viewpoint",
      "Parambikulam jungle safari",
      "Palakkad-style Iyer cuisine (distinct Tamil-Brahmin food)",
      "Malampuzha rope-way ride",
      "fresh organic mangoes (Palakkad grows special varieties)"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 3,
    // "notes": [
      // "Silent Valley is one of the last pristine tropical rainforests in India — restricted access keeps it genuinely wild.",
      // "Palakkad is a gateway city that most Kerala tourists skip entirely; the fort and Nelliyampathy hills alone justify a night here.",
      // "The Palakkad gap (the only break in the Western Ghats) gives this district a different climate — hotter and drier than the rest of Kerala."
    // ]
  },
  "gwalior": {
    "city": "Gwalior",
    "lat": 26.22983,
    "lng": 78.17337,
    "state": "madhya_pradesh",
    "region": "central",
    "category": [
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Gwalior Fort",
      "Man Singh Palace",
      "Jai Vilas Palace",
      "Tansen's Tomb",
      "Sas Bahu Temples",
      "Gopachal Parvat (Jain rock sculptures)"
    ],
    "must_try": [
      "Gwalior Peda",
      "Dal Tadka at local dhabas",
      "Evening sound and light show at the fort",
      "Tansen Music Festival (if in season)",
      "Cycling through the old city"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Gwalior Fort is one of the most underrated forts in India — it sits on a sheer rock plateau above the city and the Man Singh Palace interior is extraordinary.",
      // "The Jain rock sculptures at Gopachal — massive figures carved directly into the cliff face — are completely overlooked by tourists and utterly haunting.",
      // "Jai Vilas Palace has one of the strangest Durbar halls in India: two of the world's largest chandeliers, and a silver toy train that served drinks at dinner."
    // ]
  },
  "nagpur": {
    "city": "Nagpur",
    "lat": 21.14631,
    "lng": 79.08491,
    "state": "maharashtra",
    "region": "central",
    "category": [
      "metro",
      "in_transit"
    ],
    "must_visit": [
      "Deekshabhoomi",
      "Dragon Palace Buddhist Temple",
      "Ambazari Lake",
      "Sitabuldi Fort",
      "Zero Mile Stone",
      "Tadoba Tiger Reserve (day trip)"
    ],
    "must_try": [
      "Saoji mutton curry",
      "Tarri Poha",
      "Nagpuri oranges",
      "Sabudana khichdi",
      "Tadoba safari",
      "Ambedkar Memorial visit"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 3,
    // "notes": [
      // "Nagpur is India's geographic centre and it has a certain unhurried self-confidence that bigger cities don't — Deekshabhoomi alone is worth the stop.",
      // "Saoji food is Nagpur's best-kept secret — the mutton is slow-cooked in a masala blend unique to the Saoji community and it is incendiary in the best way.",
      // "Tadoba is consistently one of the best tiger sighting destinations in India — if you're in Nagpur, blocking a morning for a safari is non-negotiable."
    // ]
  },
  "gokarna": {
    "city": "Gokarna",
    "lat": 14.55,
    "lng": 74.31667,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "coastal",
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "Om Beach",
      "Mahabaleshwar Temple (Atmalinga)",
      "Half Moon Beach",
      "Paradise Beach",
      "Kudle Beach",
      "Mirjan Fort"
    ],
    "must_try": [
      "beach trek from Om Beach to Paradise Beach",
      "sunset on Half Moon Beach",
      "Mahabaleshwar Temple lingam darshan",
      "fresh fish thali at beach shacks",
      "Om Beach hammock and book afternoon",
      "cliff jumping at Half Moon Beach",
      "Gokarna full-moon beach party"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Gokarna is the rare place where a major pilgrimage temple and a backpacker beach scene exist in complete harmony.",
      // "The Paradise Beach trek is 45 minutes of rocky coast scrambling — worth every bruise for the isolation at the end.",
      // "Unlike Goa, Gokarna still feels genuinely undiscovered; locals and pilgrims outnumber tourists most of the year."
    // ]
  },
  "bhuj": {
    "city": "Bhuj",
    "lat": 23.25397,
    "lng": 69.66928,
    "state": "gujarat",
    "region": "western",
    "category": [
      "heritage",
      "desert"
    ],
    "must_visit": [
      "Bhuj Swaminarayan Temple",
      "Aina Mahal",
      "Prag Mahal",
      "Hamirsar Lake",
      "Bhuj Rao Lakha Palace",
      "Chhatardi"
    ],
    "must_try": [
      "Kutchi Dabeli",
      "Kutchi Bajra Rotla",
      "Camel safari at Rann",
      "White Rann sunset",
      "Kutchi handicraft shopping",
      "Kutchi embroidery"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Base city for the Rann of Kutch — plan your visit around Rann Utsav (Nov-Feb) for the full desert festival experience.",
      // "The 2001 earthquake devastated the city but the rebuilt temples and restored havelis are remarkable in their own right.",
      // "Bhujodi village 8km away is the epicentre of Kutchi handicrafts — better prices and selection than the city bazaars."
    // ]
  },
  "kutchh": {
    "city": "Kutchh",
    "lat": 23.25397,
    "lng": 69.66928,
    "state": "gujarat",
    "region": "western",
    "category": [
      "heritage",
      "desert"
    ],
    "must_visit": [
      "White Rann",
      "Kala Dungar (Black Hill)",
      "Flamingo City",
      "Dholavira (Indus Valley site)",
      "Mandvi Beach",
      "Wild Ass Sanctuary"
    ],
    "must_try": [
      "Rann Utsav tent stay",
      "Camel cart ride on white salt desert",
      "Flamingo watching at dawn",
      "Star gazing on the Rann",
      "Kutchi thali"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "The White Rann at full moon is one of the most surreal landscapes in India — the salt flats reflect the moon light like a giant mirror.",
      // "Dholavira is one of the largest Indus Valley sites in India and criminally undervisited — a 4500-year-old city hiding in plain sight.",
      // "Entry to the Rann requires a permit — book online before you arrive, especially during Utsav season."
    // ]
  },
  "bhopal": {
    "city": "Bhopal",
    "lat": 23.25469,
    "lng": 77.40289,
    "state": "madhya_pradesh",
    "region": "central",
    "category": [
      "metro",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Bhimbetka Rock Shelters",
      "Sanchi Stupa",
      "Upper Lake (Bada Talab)",
      "Van Vihar National Park",
      "Taj-ul-Masajid",
      "Bharat Bhavan"
    ],
    "must_try": [
      "Bhopal biryani",
      "Seekh kabab at Chatori Gali",
      "Shahi korma",
      "Boat ride on Upper Lake",
      "Bhimbetka half-day trip",
      "Old city street food walk"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Bhimbetka's 30,000-year-old rock paintings are genuinely among the most important art sites on earth and you can walk right up to them — the lack of crowds feels almost irresponsible.",
      // "Bhopal's dual personality — a modern state capital sitting beside one of India's oldest cities — gives it a layered quality that rewards slow exploration.",
      // "The Nawabi food culture here is seriously underrated; the Old City restaurants serve Mughal-era preparations that have been quietly perfected over generations."
    // ]
  },
  "udupi": {
    "city": "Udupi",
    "lat": 13.33467,
    "lng": 74.74617,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "pilgrimage",
      "coastal"
    ],
    "must_visit": [
      "Sri Krishna Temple",
      "Malpe Beach",
      "St. Mary's Island",
      "Udupi Manipal",
      "Anantheshwara Temple",
      "Kaup Lighthouse & Beach"
    ],
    "must_try": [
      "Udupi meals at the original Woodlands or MTR-style mess",
      "Udupi sambar and coconut chutney (the originals)",
      "St. Mary's Island boat trip (columnar basalt formations)",
      "Krishna Temple paryaya festival (every 2 years)",
      "masala dosa at source",
      "Kaup beach lighthouse sunset",
      "goli baje (unique Udupi fritter)"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Udupi is where the masala dosa and sambar were invented — eating them here in a traditional mess is a pilgrimage of its own kind.",
      // "St. Mary's Island's hexagonal basalt columns rising from the sea look like they belong in Iceland, not Karnataka.",
      // "The Krishna Temple has a fascinating tradition where you view the deity only through a hole in a window — unique to Udupi."
    // ]
  },
  "mangalore": {
    "city": "Mangalore",
    "lat": 12.91723,
    "lng": 74.85603,
    "state": "karnataka",
    "region": "southern",
    "category": [
      "coastal",
      "heritage",
      "metro",
      "in_transit"
    ],
    "must_visit": [
      "Kadri Manjunath Temple",
      "Panambur Beach",
      "Sultan Battery",
      "St. Aloysius College Chapel",
      "Kudroli Gokarnath Temple",
      "Mangaladevi Temple"
    ],
    "must_try": [
      "Mangalorean fish curry with neer dosa",
      "kori rotti (chicken with crispy rice wafers)",
      "bangude (mackerel) fry at local restaurants",
      "St. Aloysius Chapel frescoes visit",
      "Panambur beach sunset",
      "Mangalorean buns (sweet fried bread)",
      "port area seafood market in the morning"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Mangalore's cuisine is criminally underrated nationally — the coconut-based seafood dishes here are distinct from both Goan and Keralite food.",
      // "St. Aloysius Chapel has Italian-style ceiling frescoes that look completely out of place in coastal Karnataka — that's exactly what makes them worth seeing.",
      // "Mangalore is a transit hub more than a destination but deserves at least one proper day for the food alone."
    // ]
  },
  "kannur": {
    "city": "Kannur",
    "lat": 11.86752,
    "lng": 75.35763,
    "state": "kerala",
    "region": "southern",
    "category": [
      "coastal",
      "heritage",
      "pilgrimage"
    ],
    "must_visit": [
      "Theyyam performances (Oct–May)",
      "St. Angelo Fort",
      "Parassinikadavu Snake Park",
      "Payyambalam Beach",
      "Muzhappilangad Drive-in Beach",
      "Ezhimala Naval Academy (viewpoint)"
    ],
    "must_try": [
      "Theyyam ritual performance at village temples",
      "Muzhappilangad Drive-in Beach drive",
      "Kannur fish curry with tapioca",
      "St. Angelo Fort sunset",
      "Dharmadam Island boat trip",
      "locally woven handloom fabrics (Kannur is the weaving capital)"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Theyyam is the reason to come to Kannur — a ritual art form where performers become divine — completely unmediated by tourism.",
      // "Muzhappilangad is India's only drive-in beach; watching the sunset from the car with waves crashing is oddly cinematic.",
      // "Kannur's handloom cooperatives produce some of the finest cotton fabrics in India; buying direct here is excellent value."
    // ]
  },
  "kozhikode": {
    "city": "Kozhikode",
    "lat": 11.24802,
    "lng": 75.7804,
    "state": "kerala",
    "region": "southern",
    "category": [
      "heritage",
      "coastal",
      "in_transit"
    ],
    "must_visit": [
      "Kozhikode Beach",
      "Kappad Beach (Vasco da Gama landing site)",
      "Thikkoti Lighthouse",
      "Mishkal Mosque (Kuttichira)",
      "Gundert Bungalow",
      "Sweet Meat Street (SM Street)"
    ],
    "must_try": [
      "Kozhikode biryani (Malabar biryani)",
      "Kozhikode halwa from SM Street",
      "pathiri with fish molee",
      "thalassery biryani comparison",
      "Kozhikode beach sunset with banana fritters",
      "kallumakkaya (mussels) ularthiyathu",
      "heritage walk through Kuttichira"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Kozhikode (Calicut) was the gateway of the spice trade — Vasco da Gama landed here, and the city still carries that cosmopolitan mercantile atmosphere.",
      // "The Malabar biryani here uses thin-grained rice and is gentler than Hyderabadi style — two different religions of biryani.",
      // "SM Street's halwa shops have been operating for generations; the black halwa is unique to Kozhikode and worth bringing home."
    // ]
  },
  "dalhousie": {
    "city": "Dalhousie",
    "lat": 32.55219,
    "lng": 75.94663,
    "state": "himachal_pradesh",
    "region": "northern",
    "category": [
      "hill_station"
    ],
    "must_visit": [
      "Dainkund Peak",
      "Khajjiar (Mini Switzerland)",
      "Subhash Baoli",
      "St. Francis Church",
      "Bakrota Hills walk"
    ],
    "must_try": [
      "Siddu at local dhabas",
      "Khajjiar meadow walk and zip-line",
      "Chukh (Himachali pickle) shopping",
      "Sunset from Dainkund Peak",
      "Colonial-era bakery pastries in the mall area"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "summer",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Khajjiar in the monsoon when the mist rolls in over the meadow feels genuinely Alpine.",
      // "Dalhousie has kept its colonial character better than most hill stations — the churches and old bungalows are lovely.",
      // "It is significantly less crowded than Shimla or Manali, which in itself is a reason to come."
    // ]
  },
  "dharamshala-mcleod-ganj": {
    "city": "Dharamshala & McLeod Ganj",
    "lat": 32.22006,
    "lng": 76.32013,
    "state": "himachal_pradesh",
    "region": "northern",
    "category": [
      "hill_station",
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "Namgyal Monastery & Tsuglagkhang Complex",
      "Bhagsu Nag Waterfall",
      "Triund Trek",
      "Dal Lake Dharamshala",
      "Tibet Museum"
    ],
    "must_try": [
      "Tibetan thukpa and momos at McLeod Ganj cafes",
      "Butter tea at a Tibetan monastery",
      "Triund overnight trek",
      "Dharamshala Cricket Stadium tour",
      "Prayer wheel circuit around the main temple",
      "Israeli cafe scene in McLeod Ganj"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": true,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "summer",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "McLeod Ganj has a unique energy — Tibetan monks, Israeli backpackers, Indian pilgrims, and serious trekkers all coexist.",
      // "Triund trek is the most accessible overnight high-altitude experience in India — do it at least once.",
      // "The Tsuglagkhang complex when the Dalai Lama is in residence has an electric, rare atmosphere."
    // ]
  },
  "bir": {
    "city": "Bir",
    "lat": 32.0409,
    "lng": 76.7187,
    "state": "himachal_pradesh",
    "region": "northern",
    "category": [
      "in_transit"
    ],
    "must_visit": [
      "Bir Billing paragliding launch site",
      "Sherab Ling Monastery",
      "Bir Tea Garden",
      "Tibetan Colony Market",
      "Billing viewpoint"
    ],
    "must_try": [
      "Paragliding from Billing (world-class launch site)",
      "Tibetan momos at the colony",
      "Organic tea from Bir Tea Garden",
      "Mountain biking on forest trails",
      "Camping at Billing overnight",
      "Sunrise view of Dhauladhar range"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Bir Billing is the paragliding capital of Asia — if you are going to do paragliding in India, do it here.",
      // "The Tibetan refugee colony has an authentic calm that McLeod Ganj has somewhat lost to tourism.",
      // "Bir is still under the radar enough that you can find genuinely quiet guesthouses — book ahead in October."
    // ]
  },
  "wayanad-vyithri": {
    "city": "Wayanad(Vyithri)",
    "lat": 11.6854,
    "lng": 76.132,
    "state": "kerala",
    "region": "southern",
    "category": [
      "hill_station",
      "heritage"
    ],
    "must_visit": [
      "Edakkal Caves",
      "Chembra Peak",
      "Banasura Sagar Dam",
      "Pookode Lake",
      "Soochipara Waterfalls",
      "Thirunelli Temple"
    ],
    "must_try": [
      "trek to Chembra Peak (heart-shaped lake at top)",
      "bamboo rafting at Pookode Lake",
      "Wayanad tribal village visit",
      "bamboo rice puttu",
      "jungle night safari",
      "coffee and pepper estate walk",
      "jackfruit halwa"
    ],
    "essentials": {
      "hostels": true,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "bike_rentals": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "3-4 days",
    "rating": 5,
    // "notes": [
      // "Chembra Peak trek is one of the best day treks in South India — the heart-shaped lake at the top is genuinely one of a kind.",
      // "Wayanad is misty, green, and tribal in character — the coffee estates here feel more authentic than Coorg.",
      // "Roads to Wayanad through the Ghat sections are genuinely beautiful — don't rush this drive."
    // ]
  },
  "mahabalipuram": {
    "city": "Mahabalipuram",
    "lat": 12.6267,
    "lng": 80.1927,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "heritage",
      "coastal"
    ],
    "must_visit": [
      "Shore Temple",
      "Pancha Rathas (Five Rathas)",
      "Arjuna's Penance (rock relief)",
      "Mahishasura Mardini Cave",
      "Krishna's Butter Ball",
      "Tiger Cave"
    ],
    "must_try": [
      "Shore Temple sunrise",
      "Arjuna's Penance sculpture close-up study",
      "rock-climbing on Krishna's Butter Ball",
      "local fishermen's beach morning walk",
      "Mahabalipuram stone carving workshop visit",
      "fresh lobster at a beach shack",
      "sunset from the Shore Temple beach"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Arjuna's Penance is one of the largest bas-relief sculptures in the world — stand back from it and the scale genuinely impresses.",
      // "Mahabalipuram is 55km from Chennai and one of India's great day trips; staying overnight lets you have the Shore Temple to yourself at dawn.",
      // "The stone carving tradition here is still alive — the workshops along the main road are worth poking your head into."
    // ]
  },
  "thanjavur": {
    "city": "Thanjavur",
    "lat": 10.78523,
    "lng": 79.13909,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "heritage",
      "pilgrimage"
    ],
    "must_visit": [
      "Brihadeeswarar Temple (Big Temple)",
      "Thanjavur Royal Palace",
      "Saraswathi Mahal Library",
      "Thanjavur Art Gallery",
      "Sivaganga Garden",
      "Airavateeswara Temple (Darasuram)"
    ],
    "must_try": [
      "Brihadeeswarar Temple at sunrise",
      "Chola bronze sculpture close-up study",
      "Thanjavur painting workshop (tanjore art)",
      "Saraswathi Mahal rare manuscript viewing",
      "Thanjavur special rice and sambar meal",
      "Airavateeswara Temple (a UNESCO site often skipped)",
      "Carnatic classical music performance"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true,
      "bike_rentals": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 5,
    // "notes": [
      // "The Brihadeeswarar Temple is a 1000-year-old Chola masterpiece — the vimana (tower) casts no shadow at noon, a feat of ancient engineering.",
      // "Thanjavur is the Chola capital and the birthplace of Bharatanatyam and Carnatic music — the cultural density here is extraordinary.",
      // "The Saraswathi Mahal Library has manuscripts in 49 languages including rare Sanskrit and Tamil palm-leaf manuscripts; genuinely moving to see."
    // ]
  },
  "tiruchirappalli": {
    "city": "Tiruchirappalli",
    "lat": 10.8155,
    "lng": 78.69651,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "heritage",
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "Sri Ranganathaswamy Temple (Srirangam)",
      "Rock Fort Temple (Uchi Pillaiyar)",
      "Jambukeswarar Temple (Thiruvanaikaval)",
      "Lourdes Church",
      "Kallanai Dam (Grand Anicut)",
      "Samayapuram Mariamman Temple"
    ],
    "must_try": [
      "Rock Fort Temple climb (344 steps to the top)",
      "Srirangam temple complex corridor walk (largest functioning temple in world by area)",
      "Jambukeswarar lingam submerged in water (unique Shiva shrine)",
      "Trichy jigarthanda (different from Madurai's)",
      "local biryani near Chathram bus stand",
      "banana leaf meal at a hotel near Srirangam"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "2-3 days",
    "rating": 4,
    // "notes": [
      // "Srirangam is the largest functioning temple in the world by area — exploring all its concentric prakarams takes a full day.",
      // "Rock Fort at sunset with the Kaveri river below and Srirangam's gopurams in the distance is one of Tamil Nadu's great views.",
      // "Trichy is often overlooked on the Madurai-Chennai route but has some of the most important Dravidian temple architecture in existence."
    // ]
  },
  "kanyakumari": {
    "city": "Kanyakumari",
    "lat": 8.09008,
    "lng": 77.53841,
    "state": "tamil_nadu",
    "region": "southern",
    "category": [
      "pilgrimage",
      "coastal",
      "heritage"
    ],
    "must_visit": [
      "Vivekananda Rock Memorial",
      "Thiruvalluvar Statue",
      "Kanyakumari Temple (Devi Kanya Kumari)",
      "Sunset & Sunrise Point",
      "Gandhi Memorial Mandapam",
      "Padmanabhapuram Palace"
    ],
    "must_try": [
      "sunrise and sunset from the same spot (three seas meet here)",
      "boat ride to Vivekananda Rock and Thiruvalluvar Statue",
      "Kanyakumari temple darshan at high tide",
      "Padmanabhapuram Palace Keralan wood architecture tour",
      "local seashell and coral handicraft shopping",
      "fresh coconut water at land's end",
      "kothu parotta with chicken gravy"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Kanyakumari is India's land's end — three oceans meet here and on a clear day you can watch both sunset and moonrise over the water simultaneously.",
      // "The Vivekananda Rock visit is genuinely moving — the meditation hall feels like the edge of the world.",
      // "It's worth staying one night just for the dawn — the tri-coloured waters (Arabian Sea, Bay of Bengal, Indian Ocean) at sunrise are unmistakable."
    // ]
  },
  "mayapur": {
    "city": "Mayapur",
    "lat": 23.4167,
    "lng": 88.4,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "ISKCON Chandrodaya Mandir",
      "Samadhi of Srila Prabhupada",
      "Yoga Pitha (birthplace of Chaitanya Mahaprabhu)",
      "Ganga-Jalangi confluence",
      "Chandrodaya Mandir Tower of Vedic Knowledge (under construction)"
    ],
    "must_try": [
      "Full prasadam meal at ISKCON dining hall",
      "Morning kirtan at 4:30am (Mangala Aarti)",
      "Boat ride on the Ganges",
      "Vaishnav khichdi prasad",
      "Walk the parikrama path around Mayapur dhama"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 4,
    // "notes": [
      // "Mangala Aarti at 4:30am inside the main temple is one of the most electrically devotional experiences in India.",
      // "The prasadam here is extraordinary — and free or nearly free for pilgrims.",
      // "Even as a non-devotee the scale of the ISKCON vision here is breathtaking — the temple complex being built is the size of a small city."
    // ]
  },
  "mirik": {
    "city": "Mirik",
    "lat": 26.88817,
    "lng": 88.19007,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Mirik Lake (Sumendu Lake)",
      "Bokar Gompa Monastery",
      "Orange Orchards",
      "Thurbo Tea Estate",
      "Ramitey Viewpoint"
    ],
    "must_try": [
      "Paddle boat on Mirik lake",
      "Tea tasting at Thurbo estate",
      "Momos at lakeside stalls",
      "Drive through orange orchards in season (Oct-Nov)",
      "Dawn walk along the lake promenade"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Mirik is Darjeeling without the crowds and with a gentler pace — a best-kept-ish secret.",
      // "The lake is serene in the early morning before the day-trippers arrive around 10am.",
      // "Perfect as a one-night detour between Siliguri and Darjeeling."
    // ]
  },
  "kurseong": {
    "city": "Kurseong",
    "lat": 27.03333,
    "lng": 88.26667,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "hill_station",
      "heritage",
      "in_transit"
    ],
    "must_visit": [
      "Cochrane Place (heritage property)",
      "Eagle's Craig Viewpoint",
      "Dow Hill Forest",
      "Netaji Subhas Chandra Bose Museum",
      "Ambotia Tea Estate"
    ],
    "must_try": [
      "Toy train journey through Kurseong",
      "Tea at Ambotia estate with valley views",
      "Bakery breakfast at local hillside cafes",
      "Walk the Dow Hill Forest trail",
      "Sunset from Eagle's Craig"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Kurseong is the quietest of the hill towns on the Darjeeling loop — and that's its greatest asset.",
      // "Dow Hill has a reputation for being haunted; whether or not you believe it, the forest is legitimately eerie and beautiful.",
      // "The Toy Train pass through here is the most scenic stretch — windows down, tea in hand."
    // ]
  },
  "ghoom": {
    "city": "Ghoom",
    "lat": 27.03333,
    "lng": 88.26667,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "hill_station",
      "heritage",
      "pilgrimage"
    ],
    "must_visit": [
      "Ghoom Monastery (Yiga Choeling)",
      "Batasia Loop",
      "Ghoom Railway Station (highest on DHR)",
      "Tiger Hill (nearby)",
      "Observatory Hill"
    ],
    "must_try": [
      "Early morning Toy Train ride through Ghoom",
      "Butter tea inside the monastery",
      "Sunrise from Tiger Hill with Ghoom as base",
      "Monk chanting ceremony at Ghoom Monastery",
      "Local thukpa in the tiny market"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1 day",
    "rating": 3,
    // "notes": [
      // "Ghoom Monastery holds a 15-foot Maitreya Buddha statue that's been quietly sitting there since 1875 — find it at the right light and it stops you cold.",
      // "The highest railway station in India is here and most people blow through it — get out and stand on the platform for five minutes.",
      // "It's technically a Darjeeling extension but has its own distinct, slower quality."
    // ]
  },
  "kalimpong": {
    "city": "Kalimpong",
    "lat": 27.07059,
    "lng": 88.47529,
    "state": "west_bengal",
    "region": "eastern",
    "category": [
      "hill_station",
      "in_transit"
    ],
    "must_visit": [
      "Zang Dhok Palri Phodang Monastery",
      "Tharpa Choling Monastery",
      "Deolo Hill",
      "Kalimpong Science City",
      "Durpin Dara Hill",
      "Flower Nurseries"
    ],
    "must_try": [
      "Nak-thuk (yak milk soup)",
      "Gyathuk (Tibetan noodle soup)",
      "Shop for orchids and cacti at nurseries",
      "Drive-in views of Teesta Valley",
      "Visit the Sunday haat for local produce",
      "Eat at a Tibetan refugee family's homestay"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": null,
      "metro": null,
      "public_transport": null,
      "taxis": true
    },
    "ideal_season": "post_monsoon",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Kalimpong has a strong Tibetan and Lepcha heritage that gives it a different flavor from Darjeeling — less touristy, more layered.",
      // "The flower nurseries here supply much of India's orchid trade — a completely unexpected thing to discover in a hill town.",
      // "The views of Teesta River from Deolo Hill are some of the best in the eastern Himalayas."
    // ]
  },
  "patna": {
    "city": "Patna",
    "lat": 25.59408,
    "lng": 85.13563,
    "state": "bihar",
    "region": "eastern",
    "category": [
      "metro",
      "heritage",
      "pilgrimage",
      "in_transit"
    ],
    "must_visit": [
      "Golghar",
      "Patna Museum",
      "Agam Kuan",
      "Mahavir Mandir",
      "Patna Sahib Gurudwara",
      "Gandhi Maidan"
    ],
    "must_try": [
      "Litti chokha (authentic, not Delhi version)",
      "Sattu paratha",
      "Tilkut from Gaya vendors",
      "Patna Market chaat",
      "Bihari thali at a local restaurant",
      "Boat ride on the Ganges at sunset"
    ],
    "essentials": {
      "hostels": null,
      "app_cabs": true,
      "metro": null,
      "public_transport": true,
      "auto_rickshaws": true
    },
    "ideal_season": "winter",
    "ideal_stay": "1-2 days",
    "rating": 3,
    // "notes": [
      // "Patna is often dismissed but it has layers — Mauryan empire roots, Sikh significance, Buddhist proximity.",
      // "Litti chokha here is the reference version — everything else you've eaten is an approximation.",
      // "The Ganga ghats at Patna are less famous than Varanasi's but give you more space to actually be present."
    // ]
  }
};

export const CATEGORIES = {
  "in_transit": {
    "label": "In Transit",
    "slug": "in-transit",
    "cities": [
      "alleppey",
      "banihal-udhampur",
      "banihar-qazigund",
      "bengaluru",
      "bhopal",
      "bir",
      "bodh-gaya",
      "chandigarh",
      "chennai",
      "coimbatore",
      "cuttack",
      "dawki",
      "delhi",
      "dharamshala-mcleod-ganj",
      "digha",
      "dimapur",
      "dirang",
      "goa",
      "gokarna",
      "gurugram",
      "guwahati",
      "gwalior",
      "hampi",
      "hyderabad",
      "indore",
      "itanagar",
      "jalandhar",
      "jammu",
      "jhansi",
      "kalimpong",
      "kharagpur",
      "kochi",
      "kodaikanal",
      "kohima",
      "kolkata",
      "kozhikode",
      "kurseong",
      "leh",
      "ludhiana",
      "manali",
      "mangalore",
      "mayapur",
      "mirik",
      "mumbai",
      "nagpur",
      "noida",
      "palakkad",
      "pathankot",
      "patna",
      "pondicherry",
      "poombarai",
      "pune",
      "rajkot",
      "shillong",
      "silchar",
      "siliguri",
      "srinagar",
      "surat",
      "theni",
      "tinsukia",
      "tiruchirappalli",
      "vadodara",
      "vagamon",
      "varanasi",
      "varkala"
    ]
  },
  "coastal": {
    "label": "Coastal",
    "slug": "coastal",
    "cities": [
      "alleppey",
      "chennai",
      "digha",
      "dwarka",
      "goa",
      "gokarna",
      "kannur",
      "kanyakumari",
      "kochi",
      "kozhikode",
      "mahabalipuram",
      "mangalore",
      "mumbai",
      "pondicherry",
      "puri-konark",
      "rameshwaram",
      "somnath",
      "trivandrum",
      "udupi",
      "varkala",
      "visakhapatnam"
    ]
  },
  "desert": {
    "label": "Desert",
    "slug": "desert",
    "cities": [
      "bhuj",
      "bikaner",
      "jaisalmer",
      "kutchh",
      "sam"
    ]
  },
  "food": {
    "label": "Food",
    "slug": "food",
    "cities": [
      "ahmedabad-gandhinagar",
      "amritsar",
      "bengaluru",
      "delhi",
      "hyderabad",
      "indore",
      "jaipur",
      "kochi",
      "kolkata",
      "kozhikode",
      "lucknow",
      "madurai",
      "mumbai",
      "nashik",
      "pune",
      "surat",
      "varanasi"
    ]
  },
  "heritage": {
    "label": "Heritage",
    "slug": "heritage",
    "cities": [
      "agra",
      "ahmedabad-gandhinagar",
      "amritsar",
      "araku",
      "bhopal",
      "bhuj",
      "bikaner",
      "bodh-gaya",
      "chandigarh",
      "chennai",
      "chittorgarh",
      "cuttack",
      "darjeeling",
      "delhi",
      "dimapur",
      "gangtok",
      "ghoom",
      "goa",
      "gwalior",
      "hampi",
      "hyderabad",
      "itanagar",
      "jaipur",
      "jaisalmer",
      "jammu",
      "jhansi",
      "jodhpur",
      "kanchipuram",
      "kannur",
      "kanyakumari",
      "kargil",
      "kevadiya",
      "khajuraho",
      "kochi",
      "kohima",
      "kolkata",
      "kozhikode",
      "kumbhalgarh",
      "kurseong",
      "kutchh",
      "leh",
      "lucknow",
      "madurai",
      "mahabalipuram",
      "mangalore",
      "mysore",
      "orchha",
      "palakkad",
      "patna",
      "pondicherry",
      "prayagraj",
      "pune",
      "puri-konark",
      "rameshwaram",
      "sambhajinagar",
      "shivamogga",
      "silchar",
      "srinagar",
      "thanjavur",
      "thrissur",
      "tiruchirappalli",
      "udaipur",
      "vadodara",
      "varanasi",
      "visakhapatnam",
      "wayanad",
      "wayanad-vyithri"
    ]
  },
  "hill_station": {
    "label": "Mountains",
    "slug": "mountains",
    "cities": [
      "araku",
      "banihal-udhampur",
      "chikkamagaluru",
      "coorg",
      "dalhousie",
      "darjeeling",
      "dirang",
      "dharamshala-mcleod-ganj",
      "gangtok",
      "ghoom",
      "gulmarg",
      "kalimpong",
      "kodaikanal",
      "kullu",
      "kurseong",
      "manali",
      "mirik",
      "munnar",
      "ooty",
      "pelling",
      "poombarai",
      "shillong",
      "sonmarg",
      "srinagar",
      "tawang",
      "theni",
      "vagamon",
      "wayanad",
      "wayanad-vyithri"
    ]
  },
  "metro": {
    "label": "Metro",
    "slug": "metro",
    "cities": [
      "ahmedabad-gandhinagar",
      "bengaluru",
      "bhopal",
      "chennai",
      "delhi",
      "gurugram",
      "guwahati",
      "hyderabad",
      "indore",
      "jaipur",
      "kochi",
      "kolkata",
      "mangalore",
      "mumbai",
      "nagpur",
      "noida",
      "patna",
      "pune",
      "rajkot",
      "surat",
      "trivandrum",
      "visakhapatnam"
    ]
  },
  "nature": {
    "label": "Nature",
    "slug": "nature",
    "cities": [
      "alleppey",
      "araku",
      "baltal",
      "banihar-qazigund",
      "bhuj",
      "bir",
      "chikkamagaluru",
      "coorg",
      "dawki",
      "digha",
      "gangtok",
      "gokarna",
      "gulmarg",
      "itanagar",
      "kannur",
      "kanyakumari",
      "kodaikanal",
      "kohima",
      "kullu",
      "kutchh",
      "leh",
      "manali",
      "mirik",
      "munnar",
      "ooty",
      "palakkad",
      "pelling",
      "poombarai",
      "shillong",
      "shivamogga",
      "silchar",
      "siliguri",
      "tawang",
      "theni",
      "thrissur",
      "tinsukia",
      "udupi",
      "vagamon",
      "varkala",
      "wayanad",
      "wayanad-vyithri"
    ]
  },
  "pilgrimage": {
    "label": "Pilgrimage",
    "slug": "pilgrimage",
    "cities": [
      "ajmer-pushkar",
      "amritsar",
      "ayodhya",
      "baltal",
      "bodh-gaya",
      "cuttack",
      "delhi",
      "deoghar",
      "dharamshala-mcleod-ganj",
      "dwarka",
      "ghoom",
      "gokarna",
      "guwahati",
      "jammu",
      "kanchipuram",
      "kannur",
      "kanyakumari",
      "katra",
      "leh",
      "madurai",
      "mathura",
      "mayapur",
      "mysore",
      "nashik",
      "omkareshwar",
      "patna",
      "pelling",
      "prayagraj",
      "puri-konark",
      "rameshwaram",
      "shirdi",
      "somnath",
      "srisailam",
      "tawang",
      "thanjavur",
      "thrissur",
      "tiruchirappalli",
      "tirupati",
      "trivandrum",
      "udupi",
      "varanasi",
      "varkala"
    ]
  },
  "border_town": {
    "label": "Border Town",
    "slug": "border-town",
    "cities": [
      "amritsar",
      "dawki",
      "dimapur",
      "kargil",
      "pathankot",
      "tawang"
    ]
  }
};

export const REGIONS = {
  "central": {
    "label": "Central",
    "slug": "central",
    "cities": [
      "bhopal",
      "gwalior",
      "indore",
      "khajuraho",
      "omkareshwar",
      "orchha"
    ]
  },
  "eastern": {
    "label": "Eastern",
    "slug": "eastern",
    "cities": [
      "bodh-gaya",
      "cuttack",
      "darjeeling",
      "deoghar",
      "digha",
      "ghoom",
      "kalimpong",
      "kharagpur",
      "kolkata",
      "kurseong",
      "mayapur",
      "mirik",
      "patna",
      "puri-konark",
      "siliguri"
    ]
  },
  "northeastern": {
    "label": "Northeastern",
    "slug": "northeastern",
    "cities": [
      "dawki",
      "dimapur",
      "dirang",
      "gangtok",
      "guwahati",
      "itanagar",
      "kohima",
      "pelling",
      "shillong",
      "silchar",
      "tawang",
      "tinsukia"
    ]
  },
  "northern": {
    "label": "Northern",
    "slug": "northern",
    "cities": [
      "agra",
      "ajmer-pushkar",
      "amritsar",
      "ayodhya",
      "baltal",
      "banihal-udhampur",
      "banihar-qazigund",
      "bikaner",
      "bir",
      "chandigarh",
      "chittorgarh",
      "dalhousie",
      "delhi",
      "dharamshala-mcleod-ganj",
      "gulmarg",
      "gurugram",
      "jaipur",
      "jaisalmer",
      "jalandhar",
      "jammu",
      "jhansi",
      "jodhpur",
      "kargil",
      "katra",
      "keylong",
      "kullu",
      "kumbhalgarh",
      "leh",
      "ludhiana",
      "lucknow",
      "manali",
      "mathura",
      "noida",
      "pathankot",
      "prayagraj",
      "sam",
      "sonmarg",
      "srinagar",
      "udaipur",
      "varanasi"
    ]
  },
  "southern": {
    "label": "Southern",
    "slug": "southern",
    "cities": [
      "alleppey",
      "araku",
      "bengaluru",
      "chennai",
      "chikkamagaluru",
      "coimbatore",
      "coorg",
      "gokarna",
      "hampi",
      "hyderabad",
      "kanchipuram",
      "kannur",
      "kanyakumari",
      "kochi",
      "kodaikanal",
      "kozhikode",
      "madurai",
      "mahabalipuram",
      "mangalore",
      "munnar",
      "mysore",
      "ooty",
      "palakkad",
      "pondicherry",
      "poombarai",
      "rameshwaram",
      "shivamogga",
      "srisailam",
      "thanjavur",
      "theni",
      "thrissur",
      "tiruchirappalli",
      "tirupati",
      "trivandrum",
      "udupi",
      "vagamon",
      "varkala",
      "visakhapatnam",
      "wayanad",
      "wayanad-vyithri"
    ]
  },
  "western": {
    "label": "Western",
    "slug": "western",
    "cities": [
      "ahmedabad-gandhinagar",
      "bhuj",
      "dwarka",
      "goa",
      "kevadiya",
      "kutchh",
      "mumbai",
      "nagpur",
      "nashik",
      "pune",
      "rajkot",
      "sambhajinagar",
      "shirdi",
      "somnath",
      "surat",
      "vadodara"
    ]
  }
};

export const STATES = {
  "andhra_pradesh": {
    "label": "Andhra Pradesh",
    "slug": "andhra-pradesh",
    "cities": [
      "araku",
      "srisailam",
      "tirupati",
      "visakhapatnam"
    ]
  },
  "arunachal_pradesh": {
    "label": "Arunachal Pradesh",
    "slug": "arunachal-pradesh",
    "cities": [
      "dirang",
      "itanagar",
      "tawang"
    ]
  },
  "assam": {
    "label": "Assam",
    "slug": "assam",
    "cities": [
      "guwahati",
      "silchar",
      "tinsukia"
    ]
  },
  "bihar": {
    "label": "Bihar",
    "slug": "bihar",
    "cities": [
      "bodh-gaya",
      "patna"
    ]
  },
  "chandigarh": {
    "label": "Chandigarh",
    "slug": "chandigarh",
    "cities": [
      "chandigarh"
    ]
  },
  "delhi": {
    "label": "Delhi",
    "slug": "delhi",
    "cities": [
      "delhi"
    ]
  },
  "goa": {
    "label": "Goa",
    "slug": "goa",
    "cities": [
      "goa"
    ]
  },
  "gujarat": {
    "label": "Gujarat",
    "slug": "gujarat",
    "cities": [
      "ahmedabad-gandhinagar",
      "bhuj",
      "dwarka",
      "kevadiya",
      "kutchh",
      "rajkot",
      "somnath",
      "surat",
      "vadodara"
    ]
  },
  "haryana": {
    "label": "Haryana",
    "slug": "haryana",
    "cities": [
      "gurugram"
    ]
  },
  "himachal_pradesh": {
    "label": "Himachal Pradesh",
    "slug": "himachal-pradesh",
    "cities": [
      "bir",
      "dalhousie",
      "dharamshala-mcleod-ganj",
      "keylong",
      "kullu",
      "manali"
    ]
  },
  "jammu_kashmir": {
    "label": "Jammu & Kashmir",
    "slug": "jammu-kashmir",
    "cities": [
      "baltal",
      "banihal-udhampur",
      "banihar-qazigund",
      "gulmarg",
      "jammu",
      "katra",
      "sonmarg",
      "srinagar"
    ]
  },
  "jharkhand": {
    "label": "Jharkhand",
    "slug": "jharkhand",
    "cities": [
      "deoghar"
    ]
  },
  "karnataka": {
    "label": "Karnataka",
    "slug": "karnataka",
    "cities": [
      "bengaluru",
      "chikkamagaluru",
      "coorg",
      "gokarna",
      "hampi",
      "mangalore",
      "mysore",
      "shivamogga",
      "udupi"
    ]
  },
  "kerala": {
    "label": "Kerala",
    "slug": "kerala",
    "cities": [
      "alleppey",
      "kannur",
      "kochi",
      "kozhikode",
      "munnar",
      "palakkad",
      "thrissur",
      "trivandrum",
      "vagamon",
      "varkala",
      "wayanad",
      "wayanad-vyithri"
    ]
  },
  "ladakh": {
    "label": "Ladakh",
    "slug": "ladakh",
    "cities": [
      "kargil",
      "leh"
    ]
  },
  "madhya_pradesh": {
    "label": "Madhya Pradesh",
    "slug": "madhya-pradesh",
    "cities": [
      "bhopal",
      "gwalior",
      "indore",
      "khajuraho",
      "omkareshwar",
      "orchha"
    ]
  },
  "maharashtra": {
    "label": "Maharashtra",
    "slug": "maharashtra",
    "cities": [
      "mumbai",
      "nagpur",
      "nashik",
      "pune",
      "sambhajinagar",
      "shirdi"
    ]
  },
  "meghalaya": {
    "label": "Meghalaya",
    "slug": "meghalaya",
    "cities": [
      "dawki",
      "shillong"
    ]
  },
  "nagaland": {
    "label": "Nagaland",
    "slug": "nagaland",
    "cities": [
      "dimapur",
      "kohima"
    ]
  },
  "odisha": {
    "label": "Odisha",
    "slug": "odisha",
    "cities": [
      "cuttack",
      "puri-konark"
    ]
  },
  "pondicherry": {
    "label": "Pondicherry",
    "slug": "pondicherry",
    "cities": [
      "pondicherry"
    ]
  },
  "punjab": {
    "label": "Punjab",
    "slug": "punjab",
    "cities": [
      "amritsar",
      "jalandhar",
      "ludhiana",
      "pathankot"
    ]
  },
  "rajasthan": {
    "label": "Rajasthan",
    "slug": "rajasthan",
    "cities": [
      "ajmer-pushkar",
      "bikaner",
      "chittorgarh",
      "jaipur",
      "jaisalmer",
      "jodhpur",
      "kumbhalgarh",
      "sam",
      "udaipur"
    ]
  },
  "sikkim": {
    "label": "Sikkim",
    "slug": "sikkim",
    "cities": [
      "gangtok",
      "pelling"
    ]
  },
  "tamil_nadu": {
    "label": "Tamil Nadu",
    "slug": "tamil-nadu",
    "cities": [
      "chennai",
      "coimbatore",
      "kanyakumari",
      "kanchipuram",
      "kodaikanal",
      "madurai",
      "mahabalipuram",
      "ooty",
      "poombarai",
      "rameshwaram",
      "thanjavur",
      "theni",
      "tiruchirappalli"
    ]
  },
  "telangana": {
    "label": "Telangana",
    "slug": "telangana",
    "cities": [
      "hyderabad"
    ]
  },
  "uttar_pradesh": {
    "label": "Uttar Pradesh",
    "slug": "uttar-pradesh",
    "cities": [
      "agra",
      "ayodhya",
      "jhansi",
      "lucknow",
      "mathura",
      "noida",
      "prayagraj",
      "varanasi"
    ]
  },
  "west_bengal": {
    "label": "West Bengal",
    "slug": "west-bengal",
    "cities": [
      "darjeeling",
      "digha",
      "ghoom",
      "kalimpong",
      "kharagpur",
      "kolkata",
      "kurseong",
      "mayapur",
      "mirik",
      "siliguri"
    ]
  }
};

// Archive expansion of the ten personal journeys. Nothing public renders
// these; they stay available as source material for city notes and routing.
export const PERSONAL_TRIPS = RAW_TRIPS.map(trip => ({
  ...trip,
  cities: trip.cities.map(city => ({
    ...CITIES[city.code],
    code: city.code,
    dur: city.dur,
  })),
}));

function straightLineKm(a, b) {
  const toRad = degrees => (degrees * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2
    + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

const SEASON_LABELS = {
  winter: 'Winter',
  summer: 'Summer',
  monsoon: 'Monsoon',
  post_monsoon: 'Post-monsoon',
  year_round: 'Year round',
};

function expandPublicExtra(extra) {
  return { ...extra, ...CITIES[extra.code], code: extra.code };
}

// The 16 public trips. `name` is the plain geographic title (e.g. "Golden
// Triangle"); `routeLabel` keeps the full overnight chain visible everywhere
// the title needs the exact sequence behind it.
// `straightLineKm` sums map distances between consecutive stops; it is an
// ordering sanity figure, not a road distance (see reports/route-leg-report.md).
export const TRIPS = PUBLIC_TRIP_DEFS.map(def => {
  const cities = def.stops.map(stop => ({
    ...CITIES[stop.code],
    code: stop.code,
    nights: stop.nights,
    dur: stop.nights === 0 ? 'Pass through' : `${stop.nights} night${stop.nights === 1 ? '' : 's'}`,
  }));
  const seasonCounts = {};
  for (const city of cities) {
    if (city.nights > 0) seasonCounts[city.ideal_season] = (seasonCounts[city.ideal_season] || 0) + 1;
  }
  const bestSeason = Object.entries(seasonCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
  return {
    id: def.id,
    name: def.title,
    routeLabel: cities.map(city => city.city).join(' → '),
    cities,
    start: cities[0].city,
    end: cities[cities.length - 1].city,
    days: def.days,
    daysLabel: def.days[0] === def.days[1] ? `${def.days[0]} days` : `${def.days[0]}–${def.days[1]} days`,
    totalNights: cities.reduce((sum, city) => sum + city.nights, 0),
    bestSeason,
    bestSeasonLabel: def.seasonNote || SEASON_LABELS[bestSeason] || bestSeason,
    cover: def.cover,
    notes: def.notes || [],
    checkBeforeTravel: Boolean(def.checkBeforeTravel),
    enRoute: (def.enRoute || []).map(expandPublicExtra),
    dayTrips: (def.dayTrips || []).map(expandPublicExtra),
    extensions: (def.extensions || []).map(expandPublicExtra),
    straightLineKm: Math.round(cities.reduce(
      (sum, city, index) => (index === 0 ? sum : sum + straightLineKm(cities[index - 1], city)),
      0,
    )),
    distanceKm: null,
  };
});

export const PUBLIC_TRIPS = TRIPS;

export default TRIPS;

export const BACKPACKING_101 = [
  {
    title: "Stuff",
    tips: [
      "A 100L rucksack, a 20-30L foldable daypack, and a hard case for your laptop and tablet.",
      "Packing pouches to keep clothes sorted, a power bank with a USB-C cable, and a combination padlock.",
      "Montelukast, Levocetirizine, Ibuprofen, PCM, and ORS.",
      "One pair of shoes, one pair of sandals, two sets of casual clothes, one set of formal clothes, and a packable blanket.",
    ],
  },
  {
    title: "Stay",
    tips: [
      "When travelling solo, skip budget hotels and try hostels and homestays.",
      "Hostels for metros, homestays for coastal towns and mountains.",
      "Confirm check-in and check-out time before you travel.",
      "Save offline maps, tickets, and bookings before any travel day.",
    ],
  },
  {
    title: "Travel",
    tips: [
      "Take overnight trains or buses, saves a day of travel and a night's accommodation.",
      "Travel overnight or leave very early. Avoid wasting a full day just getting somewhere.",
      "Carry snacks, water, cash, and a rain jacket.",
      "Ask your host or locals for the best route to your next stop.",
      "100 km in the mountains >= 200 km on the plains. Plan by hours, not distance.",
    ],
  },
  {
    title: "Hacks",
    tips: [
      "Do your laundry two days before you move, not on the last day.",
      "Never trust someone you just met, especially with your valuables.",
      "Visit palaces, forts, and museums on weekends, temples and shrines on weekdays.",
      "Split cash across wallet, backpack, and phone cover — never keep it all together.",
    ],
  },
];

// Illustrated places. Every record uses the same fields.
// culture is the former pop-culture list, kept on the place it describes.
export const PLACES = {
  "kangra-fort": {
    "slug": "kangra-fort",
    "name": "Kangra Fort",
    "location": "Kangra, Himachal Pradesh",
    "summary": "Guarding the confluence of the Banganga and Majhi rivers against snowcapped Dhauladhar peaks, this ancient Himalayan citadel withstood fifty-two sieges from its sheer vertical rock scarps.",
    "artwork": "/magazine/kangra-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kangra_Fort",
    "lat": 32.0998,
    "lng": 76.2555,
    "theme": "alpine",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "red-fort": {
    "slug": "red-fort",
    "name": "Red Fort",
    "location": "Old Delhi",
    "summary": "Engineered by Shah Jahan as the imperial Mughal seat of power, the octagonal red sandstone fortress glows deep crimson at late dusk along its soaring bastions and Lahori Gate.",
    "artwork": "/magazine/red-fort-delhi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Red_Fort",
    "lat": 28.6562,
    "lng": 77.241,
    "theme": "red",
    "era": null,
    "circuit": null,
    "culture": [
      "Politics & broadcast: The Prime Minister of India addresses the nation from its ramparts every Independence Day (15 August).",
      "Film: A backdrop in Delhi-6 (2009) and Rang De Basanti (2006), both set in old Delhi."
    ]
  },
  "agra-fort": {
    "slug": "agra-fort",
    "name": "Agra Fort",
    "location": "Agra, Uttar Pradesh",
    "summary": "Curving in a massive red sandstone crescent along the Yamuna, Akbar’s palatial fortress houses the octagonal Musamman Burj, where Shah Jahan gazed toward the Taj Mahal in his final days.",
    "artwork": "/magazine/agra-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Agra_Fort",
    "lat": 27.1795,
    "lng": 78.0211,
    "theme": "warm-stone",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: The marble palaces appear in Jodhaa Akbar (2008), the Mughal court epic.",
      "Literature: A key setting in Salman Rushdie's The Enchantress of Florence (2008)."
    ]
  },
  "allahabad-fort": {
    "slug": "allahabad-fort",
    "name": "Allahabad Fort",
    "location": "Prayagraj, Uttar Pradesh",
    "summary": "Commissioned by Akbar in 1583 at the sacred Triveni Sangam where the Ganga and Yamuna merge, this colossal river bastion features massive stone ramparts and the Ashoka Pillar.",
    "artwork": "/magazine/allahabad-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Allahabad_Fort",
    "lat": 25.43,
    "lng": 81.8767,
    "theme": "riverine",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "gwalior-fort": {
    "slug": "gwalior-fort",
    "name": "Gwalior Fort",
    "location": "Gwalior, Madhya Pradesh",
    "summary": "Hailed as the pearl of Indian fortresses, Man Singh’s 8th-century cliff stronghold rises three hundred feet above the plains, its circular entrance towers gleaming with turquoise and yellow glazed tiles.",
    "artwork": "/magazine/gwalior-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gwalior_Fort",
    "lat": 26.2313,
    "lng": 78.1695,
    "theme": "turquoise-gold",
    "era": null,
    "circuit": null,
    "culture": [
      "Music: The fort town is home to the annual Tansen Music Festival, honouring the musician Tansen."
    ]
  },
  "bhangarh-fort": {
    "slug": "bhangarh-fort",
    "name": "Bhangarh Fort",
    "location": "Alwar, Rajasthan",
    "summary": "Sheltered in an eerie mountain amphitheater within the Aravalli hills, this 16th-century Kachwaha fortress preserves multi-tiered royal ruins, stone bazaars, and ancient banyan-shadowed temples.",
    "artwork": "/magazine/bhangarh-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bhangarh_Fort",
    "lat": 27.0964,
    "lng": 76.2864,
    "theme": "ruins-mystic",
    "era": null,
    "circuit": null,
    "culture": [
      "Popular lore: Widely promoted in Indian media and travel shows as one of India's most haunted places."
    ]
  },
  "nahargarh-fort": {
    "slug": "nahargarh-fort",
    "name": "Nahargarh Fort",
    "location": "Jaipur, Rajasthan",
    "summary": "Perched on the rugged edge of the Aravalli hills overlooking the Pink City, the Tiger Fort extends serpentine stone ramparts and the two-storey suites of Madhavendra Bhawan.",
    "artwork": "/magazine/nahargarh-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nahargarh_Fort",
    "lat": 26.9374,
    "lng": 75.8157,
    "theme": "amber",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "amer-fort": {
    "slug": "amer-fort",
    "name": "Amer Fort",
    "location": "Jaipur, Rajasthan",
    "summary": "Crowning the rugged Aravalli ridges above Maota Lake, the golden-stone palace fort pairs mirrored Sheesh Mahal courtyards with the impregnable watchtowers and battlements of Jaigarh.",
    "artwork": "/magazine/amer-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Amer_Fort",
    "lat": 26.9855,
    "lng": 75.8513,
    "theme": "amber",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: Principal location for Jodhaa Akbar (2008) and Bajirao Mastani (2015).",
      "Film: The palace courtyards also feature in Bol Bachchan (2012)."
    ]
  },
  "junagarh-fort": {
    "slug": "junagarh-fort",
    "name": "Junagarh Fort",
    "location": "Bikaner, Rajasthan",
    "summary": "Unconquered across centuries of desert warfare, Rai Singh’s lowland citadel defies the open Thar plains with deep defensive moats, thirty-seven bastions, and gilded red-lacquer palaces.",
    "artwork": "/magazine/junagarh-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Junagarh_Fort",
    "lat": 28.0223,
    "lng": 73.3197,
    "theme": "desert-gold",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "jaisalmer-fort": {
    "slug": "jaisalmer-fort",
    "name": "Jaisalmer Fort",
    "location": "Jaisalmer, Rajasthan",
    "summary": "Rising like a tawny mirage from the Thar Desert on Trikuta Hill, the 12th-century living citadel of golden Jurassic sandstone changes from amber lion to burnished gold at sunset.",
    "artwork": "/magazine/jaisalmer-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jaisalmer_Fort",
    "lat": 26.9124,
    "lng": 70.9127,
    "theme": "golden-sand",
    "era": null,
    "circuit": null,
    "culture": [
      "Film & literature: Satyajit Ray's detective novel Sonar Kella (1971) and his film of the same name (1974) are set at and named after this \"Golden Fort\"."
    ]
  },
  "mehrangarh-fort": {
    "slug": "mehrangarh-fort",
    "name": "Mehrangarh Fort",
    "location": "Jodhpur, Rajasthan",
    "summary": "Crowning a 400-foot basalt cliff above Jodhpur’s sea of blue houses, Rao Jodha’s 15th-century fortress rises with colossal red ramparts, enclosing delicate courtyards that glow warm peach in the desert sun.",
    "artwork": "/magazine/mehrangarh-perspective-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mehrangarh",
    "lat": 26.298,
    "lng": 73.0189,
    "theme": "red",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: The fortress and Jodhpur appear in The Dark Knight Rises (2012).",
      "Music: The fort hosts the annual Rajasthan International Folk Festival (RIFF)."
    ]
  },
  "kumbhalgarh-fort": {
    "slug": "kumbhalgarh-fort",
    "name": "Kumbhalgarh Fort",
    "location": "Rajsamand, Rajasthan",
    "summary": "Snaking across thirteen mountain ridges at 3,600 feet elevation, Rana Kumbha’s 36-kilometer perimeter wall forms the world’s second longest continuous rampart, cresting at the cloud palace.",
    "artwork": "/magazine/kumbhalgarh-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kumbhalgarh",
    "lat": 25.1479,
    "lng": 73.5873,
    "theme": "mountain-sage",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "chittorgarh-fort": {
    "slug": "chittorgarh-fort",
    "name": "Chittorgarh Fort",
    "location": "Chittorgarh, Rajasthan",
    "summary": "Spanning a monumental 700-acre plateau, India’s largest fortress complex immortalizes Mewar valor, anchored by the sculpted nine-storey Tower of Victory and natural cliff-spring reservoirs.",
    "artwork": "/magazine/chittorgarh-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chittor_Fort",
    "lat": 24.8879,
    "lng": 74.6453,
    "theme": "warm-stone",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: Central to the story of Padmaavat (2018), about Rani Padmavati and Alauddin Khalji.",
      "Literature: Its siege is retold in the 16th-century epic poem Padmavat by Malik Muhammad Jayasi."
    ]
  },
  "diu-fort": {
    "slug": "diu-fort",
    "name": "Diu Fort",
    "location": "Diu, Daman & Diu",
    "summary": "Projecting directly into the Gulf of Khambhat on the Saurashtra coast, this 16th-century Portuguese fortress features deep sea moats, stone lighthouses, and seaward bronze cannons.",
    "artwork": "/magazine/diu-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Diu_Fort",
    "lat": 20.7144,
    "lng": 70.9997,
    "theme": "coastal-bastion",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "daulatabad-fort": {
    "slug": "daulatabad-fort",
    "name": "Daulatabad Fort",
    "location": "Chhatrapati Sambhajinagar, Maharashtra",
    "summary": "Carved into an isolated 650-foot volcanic cone, this medieval military masterpiece features vertical scraped rock scarps, a crocodile-infested moat, and a subterranean maze of disorienting pitch-black passages.",
    "artwork": "/magazine/daulatabad-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Daulatabad_Fort",
    "lat": 19.9431,
    "lng": 75.2131,
    "theme": "volcanic",
    "era": null,
    "circuit": null,
    "culture": [
      "Literature: Its capture is dramatised in popular retellings of Muhammad bin Tughlaq's shifting of the capital from Delhi."
    ]
  },
  "rajmachi-fort": {
    "slug": "rajmachi-fort",
    "name": "Rajmachi Fort",
    "location": "Khandala, Maharashtra",
    "summary": "Guarding the historic Bor Ghat trade route high in the Sahyadris, the twin fortified peaks of Shrivardhan and Manaranjan rise from emerald monsoon cliffs draped in waterfalls.",
    "artwork": "/magazine/rajmachi-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Rajmachi",
    "lat": 18.8267,
    "lng": 73.3983,
    "theme": "sahyadri-monsoon",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "raigad-fort": {
    "slug": "raigad-fort",
    "name": "Raigad Fort",
    "location": "Mahad, Maharashtra",
    "summary": "Perched high in the Sahyadri ranges and guarded by volcanic cliffs, Shivaji’s capital emerges from monsoon mist, its stone ramparts blanketed in moss and cascading valley waterfalls.",
    "artwork": "/magazine/raigad-perspective-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Raigad_Fort",
    "lat": 18.2346,
    "lng": 73.4419,
    "theme": "sahyadri-monsoon",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "murud-janjira-fort": {
    "slug": "murud-janjira-fort",
    "name": "Murud-Janjira Fort",
    "location": "Raigad Coast, Maharashtra",
    "summary": "Rising undefeated from crashing Arabian Sea swells half a kilometer offshore, the Siddi sea fortress features nineteen rounded basalt bastions guarding concealed ocean gates and freshwater springs.",
    "artwork": "/magazine/murud-janjira-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Murud-Janjira",
    "lat": 18.3006,
    "lng": 72.9634,
    "theme": "oceanic",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "chapora-fort": {
    "slug": "chapora-fort",
    "name": "Chapora Fort",
    "location": "Bardez, Goa",
    "summary": "Perched high on a red laterite promontory above Vagator beach, the dramatic undulating bastions of Chapora look out across the mouth of the Chapora River and the endless Arabian Sea.",
    "artwork": "/magazine/chapora-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chapora_Fort",
    "lat": 15.6062,
    "lng": 73.7369,
    "theme": "laterite-ocean",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: Made iconic by the friendship scenes in Dil Chahta Hai (2001)."
    ]
  },
  "fort-aguada": {
    "slug": "fort-aguada",
    "name": "Fort Aguada",
    "location": "Sinquerim, Goa",
    "summary": "Guarding the mouth of the Mandovi River since 1612, this four-storey circular stone lighthouse and red laterite coastal fortress once replenished freshwater for Portuguese ocean galleons.",
    "artwork": "/magazine/fort-aguada-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Fort_Aguada",
    "lat": 15.4924,
    "lng": 73.7736,
    "theme": "portuguese-coastal",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: The fort and lighthouse are a famous backdrop in Dil Chahta Hai (2001)."
    ]
  },
  "golconda-fort": {
    "slug": "golconda-fort",
    "name": "Golconda Fort",
    "location": "Hyderabad, Telangana",
    "summary": "Famed for acoustic gateways and legendary diamond vaults, the Qutb Shahi citadel scales a massive granite hill, carrying echoes from its spiked entrance to the royal summit pavilion a kilometer away.",
    "artwork": "/magazine/golconda-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Golconda_Fort",
    "lat": 17.3833,
    "lng": 78.4011,
    "theme": "twilight-granite",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: A recurring location in Telugu cinema, including Okkadu (2003)."
    ]
  },
  "warangal-fort": {
    "slug": "warangal-fort",
    "name": "Warangal Fort",
    "location": "Warangal, Telangana",
    "summary": "Capital of the 12th-century Kakatiya dynasty, Warangal’s concentric granite rings feature four monumental freestanding stone Thoranams carved with intricate lotus and swan motifs.",
    "artwork": "/magazine/warangal-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Warangal_Fort",
    "lat": 17.9556,
    "lng": 79.6167,
    "theme": "kakatiya-granite",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "gingee-fort": {
    "slug": "gingee-fort",
    "name": "Gingee Fort",
    "location": "Viluppuram, Tamil Nadu",
    "summary": "Dubbed the Troy of the East, this formidable stronghold bridges three sheer granite peaks with massive stone ramparts, centered around the seven-storey pagoda tower of Kalyan Mahal.",
    "artwork": "/magazine/gingee-fort-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gingee_Fort",
    "lat": 12.2536,
    "lng": 79.4181,
    "theme": "granite-gold",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "leh-palace": {
    "slug": "leh-palace",
    "name": "Leh Palace",
    "location": "Leh, Ladakh",
    "summary": "Crowning the high Tsemo ridge over the Indus valley, Sengge Namgyal’s 17th-century nine-storey fortress palace of stone, timber, and mud-brick stood as the precursor to Tibet’s Potala Palace.",
    "artwork": "/magazine/leh-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Leh_Palace",
    "lat": 34.1658,
    "lng": 77.5855,
    "theme": "trans-himalayan",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "pari-mahal": {
    "slug": "pari-mahal",
    "name": "Pari Mahal",
    "location": "Srinagar, Jammu & Kashmir",
    "summary": "Built as an observatory and Sufi school by Prince Dara Shikoh, this terraced palace cascades down seven mountain levels of stone arches and orchards overlooking the tranquil waters of Dal Lake.",
    "artwork": "/magazine/pari-mahal-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Pari_Mahal",
    "lat": 34.0805,
    "lng": 74.8778,
    "theme": "kashmir-garden",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "qila-mubarak-patiala": {
    "slug": "qila-mubarak-patiala",
    "name": "Qila Mubarak",
    "location": "Patiala, Punjab",
    "summary": "The 18th-century royal seat of the Patiala dynasty houses the dazzling Sheesh Mahal, where walls of convex mirror mosaics and Bohemian chandeliers shimmer above rare Kangra fresco murals.",
    "artwork": "/magazine/qila-mubarak-patiala-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Qila_Mubarak,_Patiala",
    "lat": 30.3256,
    "lng": 76.4022,
    "theme": "sikh-palatial",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "deeg-palace": {
    "slug": "deeg-palace",
    "name": "Deeg Palace",
    "location": "Bharatpur, Rajasthan",
    "summary": "Engineered by Suraj Mal as a hydraulic monsoon retreat between twin lakes, five hundred gravity-fed fountains and the thunderous metal spheres of Keshav Bhavan celebrate the arrival of Indian rains.",
    "artwork": "/magazine/deeg-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Deeg_Palace",
    "lat": 27.4722,
    "lng": 77.3242,
    "theme": "monsoon-water",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "city-palace-jaipur": {
    "slug": "city-palace-jaipur",
    "name": "City Palace",
    "location": "Jaipur, Rajasthan",
    "summary": "At the geometric heart of the Pink City, the multi-storey Chandra Mahal rises above Pritam Niwas Chowk, where four jewel-inlaid gates depict the passing seasons in peacock mosaic and lotus relief.",
    "artwork": "/magazine/city-palace-jaipur-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/City_Palace,_Jaipur",
    "lat": 26.9258,
    "lng": 75.8236,
    "theme": "pink-city",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "hawa-mahal": {
    "slug": "hawa-mahal",
    "name": "Hawa Mahal",
    "location": "Jaipur, Rajasthan",
    "summary": "Rising in five tapering pink sandstone tiers shaped like Lord Krishna’s crown, 953 filigreed jharokhas channeled cool desert breezes while shielding royal women observing bazaar celebrations.",
    "artwork": "/magazine/hawa-mahal-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hawa_Mahal",
    "lat": 26.9239,
    "lng": 75.8267,
    "theme": "honeycomb-rose",
    "era": null,
    "circuit": null,
    "culture": [
      "Popular image: One of the most reproduced symbols of Jaipur in Indian stamps, films and travel media."
    ]
  },
  "jal-mahal": {
    "slug": "jal-mahal",
    "name": "Jal Mahal",
    "location": "Jaipur, Rajasthan",
    "summary": "Floating serene in the center of Man Sagar Lake against craggy Aravalli hills, four of this red sandstone pleasure palace’s five storeys remain submerged beneath still reflecting waters.",
    "artwork": "/magazine/jal-mahal-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jal_Mahal",
    "lat": 26.9534,
    "lng": 75.8462,
    "theme": "lake-oasis",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: A familiar Jaipur backdrop in Bollywood song sequences shot around Man Sagar Lake."
    ]
  },
  "umaid-bhawan-palace": {
    "slug": "umaid-bhawan-palace",
    "name": "Umaid Bhawan Palace",
    "location": "Jodhpur, Rajasthan",
    "summary": "Carved from interlocking golden Chittar sandstone without mortar, the world’s largest private Art Deco residence crowns Chittar Hill with a 105-foot dome and sweeping classical wings.",
    "artwork": "/magazine/umaid-bhawan-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Umaid_Bhawan_Palace",
    "lat": 26.2808,
    "lng": 73.0475,
    "theme": "art-deco-gold",
    "era": null,
    "circuit": null,
    "culture": [
      "Film & television: A luxury-hotel backdrop in several Bollywood and international productions shot in Jodhpur."
    ]
  },
  "city-palace-udaipur": {
    "slug": "city-palace-udaipur",
    "name": "City Palace",
    "location": "Udaipur, Rajasthan",
    "summary": "Stretching along the eastern crest of Lake Pichola, Mewar’s granite and marble colossus features the glass peacock mosaics of Mor Chowk and elevated garden courtyards soaring a hundred feet above the water.",
    "artwork": "/magazine/city-palace-udaipur-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/City_Palace,_Udaipur",
    "lat": 24.5764,
    "lng": 73.6835,
    "theme": "mewar-marble",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: The Lake Pichola palace complex appears in the James Bond film Octopussy (1983).",
      "Film: Also seen in Goliyon Ki Raasleela Ram-Leela (2013)."
    ]
  },
  "taj-lake-palace": {
    "slug": "taj-lake-palace",
    "name": "Taj Lake Palace",
    "location": "Udaipur, Rajasthan",
    "summary": "Occupying an entire four-acre rock island in Lake Pichola, this gleaming white Makrana marble sanctuary appears to float weightlessly on shimmering waters against dark mountain silhouettes.",
    "artwork": "/magazine/taj-lake-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Lake_Palace",
    "lat": 24.5756,
    "lng": 73.68,
    "theme": "white-marble-island",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: The floating palace hotel is a key location in Octopussy (1983)."
    ]
  },
  "jai-vilas-mahal": {
    "slug": "jai-vilas-mahal",
    "name": "Jai Vilas Mahal",
    "location": "Gwalior, Madhya Pradesh",
    "summary": "Jayajirao Scindia’s European neoclassical palace boasts a gilded Darbar Hall flanked by 3.5-ton crystal chandeliers and the solid silver toy train delivering banqueting drinks across royal dinner tracks.",
    "artwork": "/magazine/jai-vilas-mahal-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jai_Vilas_Mahal",
    "lat": 26.2045,
    "lng": 78.1672,
    "theme": "gilded-neoclassical",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "jahangir-mahal-orchha": {
    "slug": "jahangir-mahal-orchha",
    "name": "Jahangir Mahal",
    "location": "Orchha, Madhya Pradesh",
    "summary": "Built by Bir Singh Deo on a Betwa River island to welcome Emperor Jahangir, this Bundela-Mughal masterwork frames tiered courtyards, fluted cupolas, and luminous turquoise lapis lazuli tiles.",
    "artwork": "/magazine/jahangir-mahal-orchha-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Orchha_Fort_complex",
    "lat": 25.3508,
    "lng": 78.6433,
    "theme": "bundela-stone",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "jahaz-mahal-mandu": {
    "slug": "jahaz-mahal-mandu",
    "name": "Jahaz Mahal",
    "location": "Mandu, Madhya Pradesh",
    "summary": "Elongated between Kapur Talao and Munj Talao like a moored royal vessel, Sultan Ghiyas-ud-din’s 15th-century pleasure palace features arched water pavilions and rooftop cloverleaf pools catching lake breezes.",
    "artwork": "/magazine/jahaz-mahal-mandu-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jahaz_Mahal",
    "lat": 22.3664,
    "lng": 75.2982,
    "theme": "sultanate-water",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "laxmi-vilas-palace": {
    "slug": "laxmi-vilas-palace",
    "name": "Laxmi Vilas Palace",
    "location": "Vadodara, Gujarat",
    "summary": "Four times the scale of Buckingham Palace, the Gaekwads’ Indo-Saracenic royal seat features Venetian mosaic floors, Belgian stained glass, and a soaring clock tower across five hundred acres of parkland.",
    "artwork": "/magazine/laxmi-vilas-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Lakshmi_Vilas_Palace,_Vadodara",
    "lat": 22.2936,
    "lng": 73.1916,
    "theme": "saracenic-grandeur",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: Used as a palace location in Prem Rog (1982) and later Hindi films shot in Vadodara."
    ]
  },
  "chowmahalla-palace": {
    "slug": "chowmahalla-palace",
    "name": "Chowmahalla Palace",
    "location": "Hyderabad, Telangana",
    "summary": "Official seat of the Asaf Jahi Nizams modeled on the Shah of Iran’s Tehran palace, Khilwat Mubarak centers its pure marble throne under nineteen magnificent Belgian crystal chandeliers.",
    "artwork": "/magazine/chowmahalla-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chowmahalla_Palace",
    "lat": 17.3578,
    "lng": 78.4717,
    "theme": "persian-durbar",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "falaknuma-palace": {
    "slug": "falaknuma-palace",
    "name": "Falaknuma Palace",
    "location": "Hyderabad, Telangana",
    "summary": "Perched two thousand feet above Hyderabad in the shape of a scorpion, this Italian marble sky palace houses a double staircase of statues, frescoed ceilings, and a world-famous 101-seat dining table.",
    "artwork": "/magazine/falaknuma-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Falaknuma_Palace",
    "lat": 17.3314,
    "lng": 78.4674,
    "theme": "italian-marble-sky",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "bangalore-palace": {
    "slug": "bangalore-palace",
    "name": "Bangalore Palace",
    "location": "Bengaluru, Karnataka",
    "summary": "Modeled after England’s Windsor Castle by the Wadiyars, this Tudor-Gothic granite royal seat showcases crenellated ramparts, circular fortified turrets, hand-painted Spanish tiles, and Victorian stained glass.",
    "artwork": "/magazine/bangalore-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bangalore_Palace",
    "lat": 12.9988,
    "lng": 77.5921,
    "theme": "tudor-granite",
    "era": null,
    "circuit": null,
    "culture": [
      "Film & events: A frequent Bengaluru film-shoot and concert venue in popular culture coverage."
    ]
  },
  "mysore-palace": {
    "slug": "mysore-palace",
    "name": "Mysore Palace",
    "location": "Mysuru, Karnataka",
    "summary": "Henry Irwin’s exuberant synthesis of Hindu, Mughal, and Gothic architecture glows each weekend beneath 97,000 illumination bulbs, enclosing the stained-glass peacock dome of Kalyana Mantapa.",
    "artwork": "/magazine/mysore-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mysore_Palace",
    "lat": 12.3052,
    "lng": 76.6552,
    "theme": "royal-illumination",
    "era": null,
    "circuit": null,
    "culture": [
      "Festival & screen: The illuminated palace is the centrepiece of Mysuru Dasara, shown in countless Kannada films and travel programmes.",
      "Film: A location in the Kannada classic and later South Indian palace dramas shot in Mysuru."
    ]
  },
  "thirumalai-nayakkar-mahal": {
    "slug": "thirumalai-nayakkar-mahal",
    "name": "Thirumalai Nayakkar Mahal",
    "location": "Madurai, Tamil Nadu",
    "summary": "Built in 1636 AD by King Thirumalai Nayak, this Dravidian-Saracenic marvel stuns with eighty-foot circular lime plaster pillars and the vast unobstructed celestial dome of Swarga Vilasam.",
    "artwork": "/magazine/thirumalai-nayakkar-mahal-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Thirumalai_Nayakkar_Mahal",
    "lat": 9.915,
    "lng": 78.1239,
    "theme": "dravidian-colonnade",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "thanjavur-maratha-palace": {
    "slug": "thanjavur-maratha-palace",
    "name": "Thanjavur Maratha Palace",
    "location": "Thanjavur, Tamil Nadu",
    "summary": "The fortified seat of Nayak and Maratha kings in the Kaveri delta features the seven-storey Sarjah Madi bell tower, vivid durbar murals, and the historic Saraswathi Mahal manuscript library.",
    "artwork": "/magazine/thanjavur-maratha-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Thanjavur_Maratha_palace",
    "lat": 10.7916,
    "lng": 79.1378,
    "theme": "maratha-court",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "mattancherry-palace": {
    "slug": "mattancherry-palace",
    "name": "Mattancherry Palace",
    "location": "Kochi, Kerala",
    "summary": "Constructed in Kerala’s traditional Nālukettu courtyard style along the Malabar backwaters, the Dutch Palace preserves 16th-century tempera wall murals illustrating the Ramayana in vegetable dyes.",
    "artwork": "/magazine/mattancherry-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mattancherry_Palace",
    "lat": 9.9583,
    "lng": 76.2592,
    "theme": "kerala-timber",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "padmanabhapuram-palace": {
    "slug": "padmanabhapuram-palace",
    "name": "Padmanabhapuram Palace",
    "location": "Thuckalay, Tamil Nadu",
    "summary": "Asia’s premier wooden palace complex at the foot of the Veli Hills showcases intricate teak and rosewood joinery, carved timber ceilings, and mirror-black floors polished with burnt coconut shells.",
    "artwork": "/magazine/padmanabhapuram-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Padmanabhapuram_Palace",
    "lat": 8.2508,
    "lng": 77.3274,
    "theme": "travancore-wood",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "hazarduari-palace": {
    "slug": "hazarduari-palace",
    "name": "Hazarduari Palace",
    "location": "Murshidabad, West Bengal",
    "summary": "Rising along the banks of the Bhagirathi River with a Greek Doric portico, Duncan MacLeod’s palace of a thousand doors guarded the Nawabs of Bengal with one hundred false portals to confuse intruders.",
    "artwork": "/magazine/hazarduari-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hazarduari_Palace",
    "lat": 24.1866,
    "lng": 88.2689,
    "theme": "doric-river",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "ujjayanta-palace": {
    "slug": "ujjayanta-palace",
    "name": "Ujjayanta Palace",
    "location": "Agartala, Tripura",
    "summary": "Set amidst formal Mughal gardens between two artificial lakes in Agartala, the luminous white neoclassical palace of the Manikya dynasty features three 86-foot tiled domes reflected in tranquil waters.",
    "artwork": "/magazine/ujjayanta-palace-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ujjayanta_Palace",
    "lat": 23.8364,
    "lng": 91.2825,
    "theme": "neoclassical-lake",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "tomb-of-sher-shah-suri": {
    "slug": "tomb-of-sher-shah-suri",
    "name": "Tomb of Sher Shah Suri",
    "location": "Sasaram, Bihar",
    "summary": "Rising 150 feet from the center of an artificial lake on a stepped stone plinth, Sher Shah Suri’s monumental octagonal sandstone mausoleum pioneers imperial Afghan architecture with domed corner chhatris, shaded verandahs, and a colossal 72-foot dome.",
    "artwork": "/magazine/tomb-of-sher-shah-suri-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Tomb_of_Sher_Shah_Suri",
    "lat": 24.9458,
    "lng": 84.0139,
    "theme": "water-stone",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "hoshang-shahs-tomb": {
    "slug": "hoshang-shahs-tomb",
    "name": "Hoshang Shah's Tomb",
    "location": "Mandu, Madhya Pradesh",
    "summary": "India’s earliest complete white marble monument, built in c. 1440 AD by the Malwa Sultanate, captivated Emperor Shah Jahan so deeply that he dispatched his royal architects to Mandu to study its proportioned hemispherical dome, marble jalis, and crescent finial before drafting the Taj Mahal.",
    "artwork": "/magazine/hoshang-shahs-tomb-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hoshang_Shah%27s_Tomb",
    "lat": 22.3653,
    "lng": 75.3039,
    "theme": "marble-sanctuary",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "humayuns-tomb": {
    "slug": "humayuns-tomb",
    "name": "Humayun's Tomb",
    "location": "New Delhi",
    "summary": "Commissioned by Empress Bega Begum and designed by Persian architect Mirak Mirza Ghiyas, this UNESCO World Heritage masterpiece established the grand Mughal garden-tomb tradition with its soaring 140-foot marble double dome, red sandstone vaulted pishtaqs, and geometric paradise canals.",
    "artwork": "/magazine/humayuns-tomb-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Humayun%27s_Tomb",
    "lat": 28.5933,
    "lng": 77.2507,
    "theme": "charbagh-paradise",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: Seen in Bollywood productions set in Delhi, including the song sequences of Kurbaan (2009).",
      "Popular image: Widely known as the architectural precursor of the Taj Mahal."
    ]
  },
  "tomb-of-salim-chishti": {
    "slug": "tomb-of-salim-chishti",
    "name": "Tomb of Salim Chishti",
    "location": "Fatehpur Sikri, Uttar Pradesh",
    "summary": "Perched in the red sandstone courtyard of Akbar’s imperial Jama Masjid, this single-storey white marble jewel box encloses the revered Sufi saint’s cenotaph within ethereal pierced lattice jalis, shaded by projecting eaves resting on serpentine mother-of-pearl carved struts.",
    "artwork": "/magazine/tomb-of-salim-chishti-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Tomb_of_Salim_Chishti",
    "lat": 27.0944,
    "lng": 77.6622,
    "theme": "marble-filigree",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "tomb-of-akbar-the-great": {
    "slug": "tomb-of-akbar-the-great",
    "name": "Tomb of Akbar the Great",
    "location": "Sikandra, Agra, Uttar Pradesh",
    "summary": "Set within a 119-acre deer park, Akbar’s five-tiered stepped pyramid mausoleum transitions from colossal red sandstone ground-floor pishtaqs adorned with marble calligraphy and mosaic into pillared galleries, crowned by an open-air top terrace of pure white marble.",
    "artwork": "/magazine/tomb-of-akbar-the-great-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Akbar%27s_tomb",
    "lat": 27.2206,
    "lng": 77.9506,
    "theme": "stepped-pyramid",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "tomb-of-itimad-ud-daulah": {
    "slug": "tomb-of-itimad-ud-daulah",
    "name": "Tomb of I'timad-ud-Daulah",
    "location": "Agra, Uttar Pradesh",
    "summary": "Affectionately hailed as the \"Baby Taj\", Empress Nur Jahan’s riverside mausoleum for her father represents the transition from rugged red sandstone to refined white marble, showcasing four attached hexagonal corner minarets and intricate pietra dura cypress tree inlays.",
    "artwork": "/magazine/tomb-of-itimad-ud-daulah-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Tomb_of_I%27timad-ud-Daulah",
    "lat": 27.1929,
    "lng": 78.031,
    "theme": "ivory-jewel",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "taj-mahal": {
    "slug": "taj-mahal",
    "name": "Taj Mahal",
    "location": "Agra, Uttar Pradesh",
    "summary": "The undisputed zenith of world funerary art, Shah Jahan’s translucent Makrana marble wonder stands in absolute bilateral symmetry along the Yamuna, its pear-shaped bulbous dome flanked by four free-standing minarets and reflected in central Charbagh water canals.",
    "artwork": "/magazine/taj-mahal-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Taj_Mahal",
    "lat": 27.1751,
    "lng": 78.0421,
    "theme": "makrana-marble",
    "era": null,
    "circuit": null,
    "culture": [
      "Film: Centrepiece of Rab Ne Bana Di Jodi (2008) song sequences and the film Taj Mahal (1963).",
      "Literature: Rabindranath Tagore called it \"a teardrop on the cheek of time\"; it anchors novels such as Under a Marble Sky (2004).",
      "Music: Referenced in countless Hindi film songs as the emblem of love."
    ]
  },
  "chhatris-of-orchha": {
    "slug": "chhatris-of-orchha",
    "name": "Chhatris of Orchha",
    "location": "Orchha, Madhya Pradesh",
    "summary": "Standing fourteen in solemn succession along the boulder-strewn banks of the Betwa River, these monumental Bundela Rajput cenotaphs fuse temple nagara shikhara spires with Mughal arched galleries, glowing in deep burnt sienna across the river rapids at dusk.",
    "artwork": "/magazine/chhatris-of-orchha-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Orchha",
    "lat": 25.3475,
    "lng": 78.6417,
    "theme": "bundela-river",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "bada-bagh-cenotaphs": {
    "slug": "bada-bagh-cenotaphs",
    "name": "Bada Bagh Cenotaphs",
    "location": "Jaisalmer, Rajasthan",
    "summary": "Crowning an arid limestone ridge overlooking the Thar Desert, this sacred grove of golden sandstone royal chhatris erected for the Bhati Rajput rulers features exquisitely carved octagonal pillars and pyramidal stone roofs glowing amber in the desert sun.",
    "artwork": "/magazine/bada-bagh-cenotaphs-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bada_Bagh",
    "lat": 26.9536,
    "lng": 70.8872,
    "theme": "desert-gold",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "safdarjung-tomb": {
    "slug": "safdarjung-tomb",
    "name": "Safdarjung Tomb",
    "location": "New Delhi",
    "summary": "The last monumental garden-tomb of the Mughal Empire, built in 1754 for the Prime Minister of Ahmad Shah Bahadur, features high podium terraces, vertical fawn sandstone facades, polygonal corner kiosks, and a prominent bulbous fluted marble dome.",
    "artwork": "/magazine/safdarjung-tomb-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Safdarjung_Tomb",
    "lat": 28.5893,
    "lng": 77.2106,
    "theme": "late-mughal",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "qutb-shahi-tombs": {
    "slug": "qutb-shahi-tombs",
    "name": "Qutb Shahi Tombs",
    "location": "Hyderabad, Telangana",
    "summary": "The sprawling royal necropolis of the seven Qutb Shahi sultans near Golconda Fort rises in two-storeyed grey granite cubes adorned with cusped Deccan arches, crowning each sovereign with a massive bulbous dome blossoming from an ornate collar of lotus petals.",
    "artwork": "/magazine/qutb-shahi-tombs-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Qutb_Shahi_tombs",
    "lat": 17.3917,
    "lng": 78.3978,
    "theme": "deccan-granite",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "ibrahim-rauza": {
    "slug": "ibrahim-rauza",
    "name": "Ibrahim Rauza",
    "location": "Vijayapura, Karnataka",
    "summary": "Hailed as \"The Black Taj\" and direct architectural inspiration for Agra, Malik Sandal’s Adil Shahi palatial mausoleum is carved from dark volcanic basalt with hanging stone chains, deep bracketed eaves, and four minarets framing a bulbous central dome.",
    "artwork": "/magazine/ibrahim-rauza-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ibrahim_Rauza",
    "lat": 16.8292,
    "lng": 75.7008,
    "theme": "black-basalt",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "gol-gumbaz": {
    "slug": "gol-gumbaz",
    "name": "Gol Gumbaz",
    "location": "Vijayapura, Karnataka",
    "summary": "A colossal acoustic triumph of the Adil Shahi Sultanate, this massive cubic basalt mausoleum encloses the world’s second-largest unpillared dome, flanked by four seven-storey octagonal corner towers and harboring the legendary twelve-echo Whispering Gallery.",
    "artwork": "/magazine/gol-gumbaz-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gol_Gumbaz",
    "lat": 16.8308,
    "lng": 75.7358,
    "theme": "acoustic-colossus",
    "era": null,
    "circuit": null,
    "culture": [
      "Popular image: Famous across India for its Whispering Gallery, featured in schoolbooks and travel documentaries."
    ]
  },
  "bibi-ka-maqbara": {
    "slug": "bibi-ka-maqbara",
    "name": "Bibi Ka Maqbara",
    "location": "Chhatrapati Sambhajinagar, Maharashtra",
    "summary": "Commissioned by Prince Azam Shah in memory of his mother Dilras Banu Begum, the \"Taj of the Deccan\" replicates the Agra masterpiece in polished lime stucco and white marble, set against the craggy basalt silhouettes of the surrounding Sahyadri hills.",
    "artwork": "/magazine/bibi-ka-maqbara-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bibi_Ka_Maqbara",
    "lat": 19.9014,
    "lng": 75.3203,
    "theme": "deccan-taj",
    "era": null,
    "circuit": null,
    "culture": [
      "Popular name: Universally nicknamed the \"Taj of the Deccan\" in Indian travel media."
    ]
  },
  "mahabat-maqbara": {
    "slug": "mahabat-maqbara",
    "name": "Mahabat Maqbara Complex",
    "location": "Junagadh, Gujarat",
    "summary": "The most eccentric architectural marvel of western India, this late 19th-century royal mausoleum for the Nawabs of Junagadh fuses Indo-Islamic, European Gothic, and French neoclassical motifs, celebrated for its four minarets encircled by dramatic external spiral staircases.",
    "artwork": "/magazine/mahabat-maqbara-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mahabat_Maqbara",
    "lat": 21.5218,
    "lng": 70.4619,
    "theme": "gothic-saracenic",
    "era": null,
    "circuit": null,
    "culture": []
  },
  "konark-sun-temple": {
    "slug": "konark-sun-temple",
    "name": "Konark Sun Temple",
    "location": "Konark, Odisha",
    "summary": "Conceived as the colossal stone chariot of Surya the Sun God, this 13th-century Kalinga architectural masterpiece features 24 exquisitely carved stone wheels serving as sundials, hauled by seven galloping horses facing the Bay of Bengal.",
    "artwork": "/magazine/konark-sun-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Konark_Sun_Temple",
    "lat": 19.8876,
    "lng": 86.0945,
    "theme": "kalinga-stone-chariot",
    "era": "c. 1250 AD · Eastern Ganga Dynasty",
    "circuit": "Temples of the East",
    "culture": [
      "Popular image: Its chariot wheel is a national emblem seen on Indian currency and Odisha state symbols.",
      "Dance: The annual Konark Dance Festival is staged before the temple."
    ]
  },
  "jagannath-temple-puri": {
    "slug": "jagannath-temple-puri",
    "name": "Jagannath Temple",
    "location": "Puri, Odisha",
    "summary": "A revered Char Dham pilgrimage site, this soaring 214-foot curvilinear Rekha Deula temple rises within concentric stone walls, crowned by the sacred Nilachakra wheel and fluttering Patita Pavana flag overlooking the ocean.",
    "artwork": "/magazine/jagannath-temple-puri-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jagannath_Temple,_Puri",
    "lat": 19.8049,
    "lng": 85.8179,
    "theme": "char-dham-sanctuary",
    "era": "1161 AD · Eastern Ganga Dynasty",
    "circuit": "Temples of the East",
    "culture": [
      "Festival & broadcast: The annual Rath Yatra from this temple is televised worldwide; the word \"juggernaut\" derives from Jagannath.",
      "Literature: Central to Odia devotional literature and the Bhakti poetry tradition."
    ]
  },
  "lingaraj-temple": {
    "slug": "lingaraj-temple",
    "name": "Lingaraj Temple",
    "location": "Bhubaneswar, Odisha",
    "summary": "The supreme embodiment of mature Kalinga architecture, the 180-foot deula tower of Lingaraj commands Bhubaneswar’s sacred skyline, enfolding 150 subsidiary shrines carved with intricate sandstone celestial maidens and guardian lions.",
    "artwork": "/magazine/lingaraj-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Lingaraj_Temple",
    "lat": 20.2382,
    "lng": 85.8338,
    "theme": "kalinga-deula-tower",
    "era": "11th Century AD · Somavamshi Dynasty",
    "circuit": "Temples of the East",
    "culture": []
  },
  "kamakhya-temple": {
    "slug": "kamakhya-temple",
    "name": "Kamakhya Temple",
    "location": "Guwahati, Assam",
    "summary": "Crowning Nilachal Hill above the Brahmaputra River, this legendary Tantric Shakti Peetha showcases a unique beehive-shaped shikhara resting on a sculpted plinth, enshrining a natural subterranean perennial spring.",
    "artwork": "/magazine/kamakhya-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kamakhya_Temple",
    "lat": 26.1664,
    "lng": 91.7054,
    "theme": "nilachal-tantric-shrine",
    "era": "1565 AD · Koch Dynasty",
    "circuit": "Temples of the East",
    "culture": [
      "Festival: The Ambubachi Mela held here is widely covered in Indian media each year."
    ]
  },
  "dakshineswar-kali-temple": {
    "slug": "dakshineswar-kali-temple",
    "name": "Dakshineswar Kali Temple",
    "location": "Kolkata, West Bengal",
    "summary": "A monumental three-storeyed Navaratna (nine-spire) temple standing on the eastern bank of the Hooghly River, revered as the spiritual abode where mystic saint Sri Ramakrishna attained divine ecstasy before goddess Bhavatarini.",
    "artwork": "/magazine/dakshineswar-kali-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dakshineswar_Kali_Temple",
    "lat": 22.655,
    "lng": 88.3575,
    "theme": "bengal-navaratna-spires",
    "era": "1855 AD · Rani Rashmoni",
    "circuit": "Temples of the East",
    "culture": [
      "Literature & biography: inseparable from the life of Ramakrishna, retold in The Gospel of Sri Ramakrishna and many Bengali films."
    ]
  },
  "brihadisvara-temple": {
    "slug": "brihadisvara-temple",
    "name": "Brihadisvara Temple",
    "location": "Thanjavur, Tamil Nadu",
    "summary": "Reaching 216 feet into the sky, this all-granite UNESCO World Heritage masterwork celebrates Chola imperial brilliance, capped by a monolithic 80-ton carved dome cupola and sheltering an enormous 16-foot granite Nandi bull.",
    "artwork": "/magazine/brihadisvara-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Brihadisvara_Temple,_Thanjavur",
    "lat": 10.7828,
    "lng": 79.1318,
    "theme": "chola-granite-vimana",
    "era": "1010 AD · Chola Dynasty",
    "circuit": "Temples of the South",
    "culture": []
  },
  "meenakshi-amman-temple": {
    "slug": "meenakshi-amman-temple",
    "name": "Meenakshi Amman Temple",
    "location": "Madurai, Tamil Nadu",
    "summary": "Anchoring the concentric lotus-shaped ancient city of Madurai, this Dravidian jewel features 14 towering gopurams encrusted with thousands of vividly sculpted mythological figures and a majestic Hall of Thousand Pillars.",
    "artwork": "/magazine/meenakshi-amman-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Meenakshi_Temple",
    "lat": 9.9195,
    "lng": 78.1193,
    "theme": "nayak-polychrome-gopurams",
    "era": "1623–1659 AD · Madurai Nayaks",
    "circuit": "Temples of the South",
    "culture": [
      "Popular image: The gopurams define Madurai in Tamil cinema and the annual Meenakshi Thirukalyanam festival broadcasts."
    ]
  },
  "ramanathaswamy-temple": {
    "slug": "ramanathaswamy-temple",
    "name": "Ramanathaswamy Temple",
    "location": "Rameswaram, Tamil Nadu",
    "summary": "Famous for possessing the longest temple corridor in the world spanning over 3,850 feet, this holy Jyotirlinga island temple features 1,212 sculpted granite pillars leading down to sacred coastal bathing tirthas.",
    "artwork": "/magazine/ramanathaswamy-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ramanathaswamy_Temple",
    "lat": 9.2881,
    "lng": 79.3174,
    "theme": "pillared-corridor-sanctuary",
    "era": "12th–17th Century AD · Pandya & Setupati",
    "circuit": "Temples of the South",
    "culture": []
  },
  "padmanabhaswamy-temple": {
    "slug": "padmanabhaswamy-temple",
    "name": "Padmanabhaswamy Temple",
    "location": "Thiruvananthapuram, Kerala",
    "summary": "Synthesizing indigenous Kerala timber architecture with a 100-foot stone Dravidian gopuram, this sacred royal shrine houses Lord Vishnu in eternal cosmic yogic slumber atop the five-headed serpent Adishesha.",
    "artwork": "/magazine/padmanabhaswamy-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Padmanabhaswamy_Temple",
    "lat": 8.4831,
    "lng": 76.9436,
    "theme": "kerala-dravidian-fusion",
    "era": "1731 AD · Travancore Royal House",
    "circuit": "Temples of the South",
    "culture": []
  },
  "chennakeshava-temple-belur": {
    "slug": "chennakeshava-temple-belur",
    "name": "Chennakeshava Temple",
    "location": "Belur, Karnataka",
    "summary": "Carved from fine-grained soapstone into a stellate star plinth, this Hoysala masterwork is renowned for 42 exquisite bracket dancer figurines (Madanikas) and unbroken friezes depicting the Ramayana, Mahabharata, and Puranas.",
    "artwork": "/magazine/chennakeshava-temple-belur-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chennakeshava_Temple,_Belur",
    "lat": 13.1627,
    "lng": 75.8596,
    "theme": "hoysala-stellate-filigree",
    "era": "1117 AD · Hoysala Empire",
    "circuit": "Temples of the South",
    "culture": []
  },
  "kandariya-mahadeva-temple": {
    "slug": "kandariya-mahadeva-temple",
    "name": "Kandariya Mahadeva Temple",
    "location": "Khajuraho, Madhya Pradesh",
    "summary": "Khajuraho’s architectural zenith rises 102 feet in imitation of Mount Kailash, enveloped by 84 nested subsidiary spires and over 800 intricately carved sandstone sculptures depicting deities, celestial nymphs, and human intimacy.",
    "artwork": "/magazine/kandariya-mahadeva-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kandariya_Mahadeva_Temple",
    "lat": 24.8535,
    "lng": 79.9197,
    "theme": "nagara-shikhara-peaks",
    "era": "c. 1030 AD · Chandela Dynasty",
    "circuit": "Temples of the North",
    "culture": []
  },
  "kashi-vishwanath-temple": {
    "slug": "kashi-vishwanath-temple",
    "name": "Kashi Vishwanath Temple",
    "location": "Varanasi, Uttar Pradesh",
    "summary": "The eternal heartbeat of Varanasi beside the holy River Ganga, this venerated Jyotirlinga was rebuilt by Queen Ahilyabai Holkar and adorned with one ton of pure gold leafing upon its spires gifted by Maharaja Ranjit Singh.",
    "artwork": "/magazine/kashi-vishwanath-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kashi_Vishwanath_Temple",
    "lat": 25.3109,
    "lng": 83.0107,
    "theme": "sacred-golden-spire",
    "era": "1780 AD · Ahilyabai Holkar",
    "circuit": "Temples of the North",
    "culture": [
      "Film & series: Varanasi and the temple dominate the setting of Masaan (2015) and numerous Hindi productions.",
      "Music: The city's ghats and temple are a recurring subject of Hindustani devotional music."
    ]
  },
  "sas-bahu-temple-gwalior": {
    "slug": "sas-bahu-temple-gwalior",
    "name": "Sas Bahu Temple",
    "location": "Gwalior Fort, Madhya Pradesh",
    "summary": "Perched on the eastern ramparts of Gwalior Fort, this 11th-century dual temple complex is a triumph of open-air structural engineering, with three storeys of ornate stone brackets, beam galleries, and lotus ceiling vaults.",
    "artwork": "/magazine/sas-bahu-temple-gwalior-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sasbahu_Temple,_Gwalior",
    "lat": 26.2307,
    "lng": 78.1738,
    "theme": "cliff-citadel-mandapa",
    "era": "1093 AD · Kachchhapaghata Dynasty",
    "circuit": "Temples of the North",
    "culture": []
  },
  "brahma-temple-pushkar": {
    "slug": "brahma-temple-pushkar",
    "name": "Brahma Temple",
    "location": "Pushkar, Rajasthan",
    "summary": "One of the extraordinarily few temples dedicated to Lord Brahma in the world, marked by its vibrant red shikhara, silver turtle motif, and marble pillared mandapa overlooking sacred Pushkar Lake.",
    "artwork": "/magazine/brahma-temple-pushkar-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Brahma_Temple,_Pushkar",
    "lat": 26.4883,
    "lng": 74.5517,
    "theme": "sacred-hamsa-shikhara",
    "era": "14th Century AD · Rajputana",
    "circuit": "Temples of the North",
    "culture": []
  },
  "mahakaleshwar-jyotirlinga": {
    "slug": "mahakaleshwar-jyotirlinga",
    "name": "Mahakaleshwar Jyotirlinga",
    "location": "Ujjain, Madhya Pradesh",
    "summary": "Revered as the sole south-facing (Dakshinmukhi) Jyotirlinga on the holy banks of River Shipra, featuring a multi-tiered Maratha-Bhumija shikhara and the legendary pre-dawn sacred Bhasma Aarti ritual.",
    "artwork": "/magazine/mahakaleshwar-jyotirlinga-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mahakaleshwar_Jyotirlinga",
    "lat": 23.1827,
    "lng": 75.7682,
    "theme": "bhumija-spire-shipra",
    "era": "1734 AD · Maratha (Scindia)",
    "circuit": "Temples of the North",
    "culture": []
  },
  "somnath-temple": {
    "slug": "somnath-temple",
    "name": "Somnath Temple",
    "location": "Prabhas Patan, Gujarat",
    "summary": "Standing majestic where the sands of Saurashtra meet the Arabian Sea, this first among the twelve Jyotirlingas showcases Solanki stone architecture, a 155-foot shikhara, and the historic Baan Stambh arrow pillar.",
    "artwork": "/magazine/somnath-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Somnath_temple",
    "lat": 20.888,
    "lng": 70.4013,
    "theme": "maritime-solanki-grandeur",
    "era": "Chaulukya / Solanki Style",
    "circuit": "Temples of the West",
    "culture": [
      "Literature & history: Its repeated destruction and rebuilding is a staple of Indian school history and historical novels."
    ]
  },
  "sun-temple-modhera": {
    "slug": "sun-temple-modhera",
    "name": "Sun Temple",
    "location": "Modhera, Gujarat",
    "summary": "A celestial marvel engineered so the rising sun on equinox days directly illuminated the inner sanctum, fronted by the magnificent stepped Surya Kund reservoir containing 108 miniature carved shrines.",
    "artwork": "/magazine/sun-temple-modhera-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sun_Temple,_Modhera",
    "lat": 23.5835,
    "lng": 72.1331,
    "theme": "solanki-solar-stepped-reservoir",
    "era": "1026 AD · Solanki Dynasty",
    "circuit": "Temples of the West",
    "culture": []
  },
  "dilwara-temples": {
    "slug": "dilwara-temples",
    "name": "Dilwara Temples",
    "location": "Mount Abu, Rajasthan",
    "summary": "Hailed as the world’s zenith in marble filigree carving, where dense white marble ceilings appear light as lace with sculpted pendant lotuses, gossamer doorframes, and translucent carved dancing apsaras.",
    "artwork": "/magazine/dilwara-temples-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dilwara_Temples",
    "lat": 24.6042,
    "lng": 72.723,
    "theme": "translucent-marble-filigree",
    "era": "11th–13th Century AD · Vimal Shah",
    "circuit": "Temples of the West",
    "culture": []
  },
  "ranakpur-jain-temple": {
    "slug": "ranakpur-jain-temple",
    "name": "Ranakpur Jain Temple",
    "location": "Pali, Rajasthan",
    "summary": "Nestled in a remote valley of the Aravalli range, this Chaumukha marble sanctuary rises on three storeys supported by 1,444 uniquely carved pillars, each bearing distinct motifs with no two pillars alike.",
    "artwork": "/magazine/ranakpur-jain-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ranakpur_Jain_temple",
    "lat": 25.1157,
    "lng": 73.4735,
    "theme": "chaumukha-marble-pillars",
    "era": "1439 AD · Mewar Kingdom (Rana Kumbha)",
    "circuit": "Temples of the West",
    "culture": []
  },
  "trimbakeshwar-temple": {
    "slug": "trimbakeshwar-temple",
    "name": "Trimbakeshwar Temple",
    "location": "Nashik, Maharashtra",
    "summary": "Built of glistening black basalt at the foot of Brahmagiri Mountain, this Jyotirlinga sanctuary enshrines a three-faced lingam personifying Brahma, Vishnu, and Shiva at the origin of the holy Godavari River.",
    "artwork": "/magazine/trimbakeshwar-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Trimbakeshwar_Shiva_Temple",
    "lat": 19.9328,
    "lng": 73.5307,
    "theme": "black-basalt-brahmagiri",
    "era": "1755–1786 AD · Peshwa Balaji Baji Rao",
    "circuit": "Temples of the West",
    "culture": []
  },
  "kailasa-temple-ellora": {
    "slug": "kailasa-temple-ellora",
    "name": "Kailasa Temple",
    "location": "Ellora (Cave 16), Maharashtra",
    "summary": "The single greatest monolithic excavation in history, carved top-to-bottom from a solid basalt cliff with 200,000 tons of rock removed to liberate a multi-storey chariot sanctuary imitating Mount Kailash.",
    "artwork": "/magazine/kailasa-temple-ellora-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kailasa_Temple,_Ellora",
    "lat": 20.0238,
    "lng": 75.1793,
    "theme": "monolithic-basalt-mountain",
    "era": "756–773 AD · Rashtrakuta Dynasty",
    "circuit": "Ancient Architecture",
    "culture": [
      "Documentaries: A centrepiece of ancient-engineering documentaries about Ellora worldwide."
    ]
  },
  "shore-temple-mamallapuram": {
    "slug": "shore-temple-mamallapuram",
    "name": "Shore Temple",
    "location": "Mamallapuram, Tamil Nadu",
    "summary": "A UNESCO World Heritage coastal icon constructed of dressed granite blocks facing the roaring Coromandel waves, standing strong against salty sea winds and tsunamis for over thirteen centuries.",
    "artwork": "/magazine/shore-temple-mamallapuram-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Shore_Temple",
    "lat": 12.6163,
    "lng": 80.1983,
    "theme": "pallava-coastal-granite",
    "era": "700–728 AD · Pallava Dynasty",
    "circuit": "Ancient Architecture",
    "culture": []
  },
  "elephanta-caves": {
    "slug": "elephanta-caves",
    "name": "Elephanta Caves",
    "location": "Gharapuri Island, Mumbai",
    "summary": "Chiseled deep into the volcanic basalt bedrock of Gharapuri Island, this cave shrine encloses colossal sculpted pillared mandapas and the sublime 20-foot three-headed Sadashiva Trimurti relief.",
    "artwork": "/magazine/elephanta-caves-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Elephanta_Caves",
    "lat": 18.9633,
    "lng": 72.9315,
    "theme": "subterranean-sadashiva-rock",
    "era": "5th–8th Century AD · Kalachuri Dynasty",
    "circuit": "Ancient Architecture",
    "culture": [
      "Popular image: The Trimurti sculpture is one of India's most reproduced works of art in textbooks and documentaries."
    ]
  },
  "badami-cave-temples": {
    "slug": "badami-cave-temples",
    "name": "Badami Cave Temples",
    "location": "Bagalkot, Karnataka",
    "summary": "Four magnificent rock-cut cave temples chiseled into golden-red sandstone bluffs above Agastya Lake, celebrated for the dynamic 18-armed dancing Nataraja carving depicting 81 classical dance postures.",
    "artwork": "/magazine/badami-cave-temples-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Badami_cave_temples",
    "lat": 15.9189,
    "lng": 75.6844,
    "theme": "red-sandstone-cliff-sanctuary",
    "era": "6th–7th Century AD · Early Chalukyas",
    "circuit": "Ancient Architecture",
    "culture": []
  },
  "udayagiri-caves": {
    "slug": "udayagiri-caves",
    "name": "Udayagiri Caves",
    "location": "Vidisha, Madhya Pradesh",
    "summary": "The bedrock of classical Hindu iconographic art from the golden age of Chandragupta II, housing the monumental rock-cut Varaha panel depicting the colossal boar deity rescuing Bhudevi from the cosmic ocean.",
    "artwork": "/magazine/udayagiri-caves-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Udayagiri_Caves",
    "lat": 23.5358,
    "lng": 77.7725,
    "theme": "classical-gupta-varaha-relief",
    "era": "c. 400 AD · Imperial Gupta Empire",
    "circuit": "Ancient Architecture",
    "culture": []
  },
  "akshardham-delhi": {
    "slug": "akshardham-delhi",
    "name": "Swaminarayan Akshardham",
    "location": "New Delhi",
    "summary": "A colossal modern marvel constructed entirely of Rajasthani pink sandstone and Italian Carrara marble without steel or concrete support, decorated with 234 carved pillars, 9 domes, and 20,000 hand-carved statues.",
    "artwork": "/magazine/akshardham-delhi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Swaminarayan_Akshardham_(Delhi)",
    "lat": 28.6127,
    "lng": 77.2773,
    "theme": "modern-pink-sandstone-carrara",
    "era": "2005 AD · BAPS Swaminarayan",
    "circuit": "Modern Marvels",
    "culture": [
      "Television & tourism: Among the most visited modern landmarks in Indian travel programming."
    ]
  },
  "lotus-temple-delhi": {
    "slug": "lotus-temple-delhi",
    "name": "Lotus Temple",
    "location": "New Delhi",
    "summary": "An architectural wonder designed as a sacred blossoming white lotus, crafted from 27 freestanding curved petals of Greek Pentelic marble nestled among nine serene ponds and tranquil landscaped gardens.",
    "artwork": "/magazine/lotus-temple-delhi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Lotus_Temple",
    "lat": 28.5535,
    "lng": 77.2588,
    "theme": "pentelic-marble-petals",
    "era": "1986 AD · Fariborz Sahba",
    "circuit": "Modern Marvels",
    "culture": [
      "Popular image: One of Delhi's most photographed modern buildings in international media."
    ]
  },
  "matrimandir-auroville": {
    "slug": "matrimandir-auroville",
    "name": "Matrimandir",
    "location": "Auroville, Tamil Nadu",
    "summary": "A futuristic golden geodesic sphere dedicated to universal human unity, overlaid with 1,415 golden discs and sheltering a silent inner meditation chamber illuminated by a single vertical sunbeam focused through an optical prism.",
    "artwork": "/magazine/matrimandir-auroville-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Matrimandir",
    "lat": 11.9863,
    "lng": 79.8105,
    "theme": "golden-geodesic-sphere",
    "era": "1971–2008 AD · Roger Anger",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "belur-math": {
    "slug": "belur-math",
    "name": "Belur Math",
    "location": "Howrah, West Bengal",
    "summary": "Conceived by Swami Vivekananda along the western bank of the Hooghly River, this serene headquarters of the Ramakrishna Mission fuses Hindu shikhara spires, Buddhist chaitya windows, Gothic arches, and Mughal domes into one contemplative sanctuary.",
    "artwork": "/magazine/belur-math-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Belur_Math",
    "lat": 22.6325,
    "lng": 88.3564,
    "theme": "warm-stone",
    "era": "1938 AD · Ramakrishna Mission",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "shri-vishwanath-mandir-bhu": {
    "slug": "shri-vishwanath-mandir-bhu",
    "name": "Shri Vishwanath Mandir (BHU)",
    "location": "Varanasi, Uttar Pradesh",
    "summary": "Rising 253 feet in luminous cream-white marble at the heart of Banaras Hindu University, this soaring modern Nagara shikhara stands among the tallest temple towers in the world, engraved with sacred verses across cool interior halls.",
    "artwork": "/magazine/shri-vishwanath-mandir-bhu-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Shri_Vishwanath_Mandir",
    "lat": 25.266,
    "lng": 82.9878,
    "theme": "warm-stone",
    "era": "1931–1966 AD · Birla / BHU",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "global-vipassana-pagoda": {
    "slug": "global-vipassana-pagoda",
    "name": "Global Vipassana Pagoda",
    "location": "Gorai, Mumbai, Maharashtra",
    "summary": "Engineered from 2.5 million tons of interlocking Rajasthani sandstone without a single supporting pillar, this towering golden Burmese-style pagoda overlooks the Gorai creek while sheltering 8,000 meditators beneath the world’s largest hollow stone dome.",
    "artwork": "/magazine/global-vipassana-pagoda-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Global_Vipassana_Pagoda",
    "lat": 19.2281,
    "lng": 72.8061,
    "theme": "warm-stone",
    "era": "2000–2009 AD · Pillarless Stone Dome",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "deekshabhoomi": {
    "slug": "deekshabhoomi",
    "name": "Deekshabhoomi",
    "location": "Nagpur, Maharashtra",
    "summary": "Crowned with Sanchi-inspired torana gateways, chhatri umbrellas, and a 120-foot hollow dome built of Dholpur sandstone and Italian marble, Nagpur’s monumental stupa commemorates Dr. B.R. Ambedkar’s historic 1956 Buddhist resurgence.",
    "artwork": "/magazine/deekshabhoomi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Deekshabhoomi",
    "lat": 21.1282,
    "lng": 79.0669,
    "theme": "warm-stone",
    "era": "1956–2001 AD · Sheo Dan Mal",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "iskcon-bengaluru": {
    "slug": "iskcon-bengaluru",
    "name": "ISKCON Sri Radha Krishna Temple",
    "location": "Bengaluru, Karnataka",
    "summary": "Built atop the rocky terraced outcrops of Hare Krishna Hill, this bold 1997 landmark pairs soaring Neo-Vedic cobalt-glass pyramid sikharas with carved granite Dravidian gopurams, open amphitheaters, and stepped waterfall gardens.",
    "artwork": "/magazine/iskcon-bengaluru-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/ISKCON_Temple,_Bengaluru",
    "lat": 13.0098,
    "lng": 77.5511,
    "theme": "warm-stone",
    "era": "1997 AD · Neo-Vedic Architecture",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "iskcon-mayapur": {
    "slug": "iskcon-mayapur",
    "name": "ISKCON Mayapur (Temple of the Vedic Planetarium)",
    "location": "Mayapur, West Bengal",
    "summary": "Rising near the confluence of the Jalangi and Hooghly rivers in Nadia, this colossal 21st-century spiritual sanctuary elevates turquoise-blue ribbed domes and golden Sudarshana chakras above vast pillared marble terraces.",
    "artwork": "/magazine/iskcon-mayapur-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Temple_of_the_Vedic_Planetarium",
    "lat": 23.4249,
    "lng": 88.3892,
    "theme": "warm-stone",
    "era": "21st C. · Chandrodaya Mandir",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "iskcon-delhi": {
    "slug": "iskcon-delhi",
    "name": "ISKCON Delhi",
    "location": "New Delhi",
    "summary": "Designed by modernist master architect Achyut Kanvinde atop Hare Krishna Hills in East of Kailash, three bold faceted concrete-and-red-stone shikhara towers pierce the Delhi skyline like sculpted contemporary geometric mountains.",
    "artwork": "/magazine/iskcon-delhi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/ISKCON_Temple,_Delhi",
    "lat": 28.5581,
    "lng": 77.2433,
    "theme": "red",
    "era": "1998 AD · Achyut Kanvinde",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "iskcon-vrindavan": {
    "slug": "iskcon-vrindavan",
    "name": "ISKCON Vrindavan (Krishna Balaram Mandir)",
    "location": "Vrindavan, Uttar Pradesh",
    "summary": "Anchored around a peaceful tamal tree courtyard in Raman Reti, this carved white-marble and red-sandstone shrine frames triple inner altars, rhythmic scalloped stone arches, and an intricately sculptured samadhi mandir.",
    "artwork": "/magazine/iskcon-vrindavan-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/ISKCON_Temple,_Vrindavan",
    "lat": 27.5724,
    "lng": 77.6778,
    "theme": "warm-stone",
    "era": "1975 AD · Marble Courtyard",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "ram-mandir-ayodhya": {
    "slug": "ram-mandir-ayodhya",
    "name": "Ram Mandir",
    "location": "Ayodhya, Uttar Pradesh",
    "summary": "Crafted in traditional three-storey Nagara style by the Sompura dynasty of temple architects, hundreds of intricately hand-carved pink Bansi Paharpur sandstone pillars lock together with copper pins—built to endure a millennium without iron or steel.",
    "artwork": "/magazine/ram-mandir-ayodhya-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ram_Mandir",
    "lat": 26.7956,
    "lng": 82.1943,
    "theme": "warm-stone",
    "era": "2020–2024 AD · Chandrakant Sompura",
    "circuit": "Modern Marvels",
    "culture": [
      "News & broadcast: Its 2024 consecration was one of the most widely televised religious events in India."
    ]
  },
  "adiyogi-coimbatore": {
    "slug": "adiyogi-coimbatore",
    "name": "Adiyogi & Dhyanalinga Sanctuary",
    "location": "Coimbatore, Tamil Nadu",
    "summary": "Set dramatically against the lush mist-covered slopes of the Velliangiri Mountains, a monumental 112-foot blackened steel sculpture of Adiyogi accompanies the silent, pillarless stabilized-earth meditation dome of Dhyanalinga.",
    "artwork": "/magazine/adiyogi-coimbatore-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Adiyogi_Shiva_bust",
    "lat": 10.9724,
    "lng": 76.7406,
    "theme": "alpine",
    "era": "1999 / 2017 AD · Velliangiri Foothills",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "sripuram-golden-temple": {
    "slug": "sripuram-golden-temple",
    "name": "Sri Lakshmi Narayani Golden Temple",
    "location": "Sripuram, Vellore, Tamil Nadu",
    "summary": "Wrapped in 1,500 kilograms of hand-hammered pure gold foil by master temple artisans, the radiant Dravidian sanctum sits at the geometric core of a sprawling emerald spiritual park laid out in the cosmic form of a nine-pointed Sri Chakra.",
    "artwork": "/magazine/sripuram-golden-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sri_Lakshmi_Narayani_Golden_Temple",
    "lat": 12.8733,
    "lng": 79.0884,
    "theme": "royal-illumination",
    "era": "2007 AD · Star Sri Chakra Sanctum",
    "circuit": "Modern Marvels",
    "culture": []
  },
  "kedarnath-temple": {
    "slug": "kedarnath-temple",
    "name": "Kedarnath Temple",
    "location": "Rudraprayag, Uttarakhand",
    "summary": "Standing at 11,755 feet against the sheer snow-mantled Kedarnath peak, this monumental grey stone sanctum has weathered glacial flows and mountain blizzards for over a millennium.",
    "artwork": "/magazine/kedarnath-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kedarnath_Temple",
    "lat": 30.7352,
    "lng": 79.0669,
    "theme": "alpine",
    "era": "8th C. AD · Adi Shankara / Katyuri",
    "circuit": "Himalayan & Hill Shrines",
    "culture": [
      "Film: The temple and the 2013 floods frame the film Kedarnath (2018).",
      "Television: A focus of Char Dham pilgrimage documentaries."
    ]
  },
  "badrinath-temple": {
    "slug": "badrinath-temple",
    "name": "Badrinath Temple",
    "location": "Chamoli, Uttarakhand",
    "summary": "Perched on the banks of the Alaknanda River between the Nar and Narayana ranges, this sacred Char Dham sanctuary features a brightly painted stone facade guarding Badri Vishal.",
    "artwork": "/magazine/badrinath-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Badrinath_Temple",
    "lat": 30.7447,
    "lng": 79.4912,
    "theme": "alpine",
    "era": "8th C. AD · Adi Shankara / Garhwal",
    "circuit": "Himalayan & Hill Shrines",
    "culture": [
      "Film & television: A principal setting in Char Dham and Uttarakhand pilgrimage series."
    ]
  },
  "tungnath-temple": {
    "slug": "tungnath-temple",
    "name": "Tungnath Temple",
    "location": "Rudraprayag, Uttarakhand",
    "summary": "The highest Shiva shrine on Earth at 12,073 feet, this ancient stone shikhara stands solitary beneath Chandrashila peak, commanding panoramic views of the great Himalayan crest.",
    "artwork": "/magazine/tungnath-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Tungnath",
    "lat": 30.4886,
    "lng": 79.2183,
    "theme": "alpine",
    "era": "Ancient Katyuri / Pandava Legend",
    "circuit": "Himalayan & Hill Shrines",
    "culture": []
  },
  "jageshwar-dham": {
    "slug": "jageshwar-dham",
    "name": "Jageshwar Dham",
    "location": "Almora, Uttarakhand",
    "summary": "Sheltered in a narrow valley of towering deodar trees, this cluster of 124 stone Nagara temples preserves rare sub-Himalayan sculptural friezes and ancient bronze icons.",
    "artwork": "/magazine/jageshwar-dham-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jageshwar",
    "lat": 29.6397,
    "lng": 79.8533,
    "theme": "mountain-sage",
    "era": "7th–12th C. · Katyuri / Chand",
    "circuit": "Himalayan & Hill Shrines",
    "culture": []
  },
  "baijnath-temple": {
    "slug": "baijnath-temple",
    "name": "Baijnath Temple",
    "location": "Kangra Valley, Himachal Pradesh",
    "summary": "Framed by the snow-draped Dhauladhar range, this 13th-century stone sanctuary is celebrated for its proportioned rekha-deula shikhara and finely carved guardian sculptures.",
    "artwork": "/magazine/baijnath-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Baijnath_Temple",
    "lat": 32.0526,
    "lng": 76.6496,
    "theme": "warm-stone",
    "era": "1204 AD · Nagara Architecture",
    "circuit": "Himalayan & Hill Shrines",
    "culture": []
  },
  "hadimba-devi-temple": {
    "slug": "hadimba-devi-temple",
    "name": "Hadimba Devi Temple",
    "location": "Manali, Himachal Pradesh",
    "summary": "Rising in four tiered wooden pagoda roofs amid dense cedar groves, this indigenous shrine is built around a natural rock outcrop with intricately carved timber doorframes.",
    "artwork": "/magazine/hadimba-devi-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hadimba_Temple",
    "lat": 32.2483,
    "lng": 77.1706,
    "theme": "mountain-sage",
    "era": "1553 AD · Raja Bahadur Singh",
    "circuit": "Himalayan & Hill Shrines",
    "culture": [
      "Film: A familiar Manali location in Hindi films and Himachal travel shows."
    ]
  },
  "bhimakali-temple": {
    "slug": "bhimakali-temple",
    "name": "Bhimakali Temple",
    "location": "Sarahan, Himachal Pradesh",
    "summary": "A masterpiece of indigenous Kath-Kuni architecture, this multi-storey wooden palace-temple interlocks timber beams and dry stone blocks against the backdrop of Shrikhand Mahadev.",
    "artwork": "/magazine/bhimakali-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bhimakali_Temple",
    "lat": 31.5139,
    "lng": 77.7944,
    "theme": "alpine",
    "era": "Bushahr Dynasty · Kath-Kuni Style",
    "circuit": "Himalayan & Hill Shrines",
    "culture": []
  },
  "cheraman-juma-mosque": {
    "slug": "cheraman-juma-mosque",
    "name": "Cheraman Juma Mosque",
    "location": "Kodungallur, Kerala",
    "summary": "In Kodungallur, Kerala (c. 629 AD (Historic origin)), Cheraman Juma Mosque endures as a landmark of Indian heritage—subcontinent's earliest mosque; built in traditional indigenous Kerala timber style with oil lamp.",
    "artwork": "/magazine/cheraman-juma-mosque-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Cheraman_Juma_Mosque",
    "lat": 10.22,
    "lng": 76.194,
    "theme": "warm-stone",
    "era": "c. 629 AD (Historic origin)",
    "circuit": null,
    "culture": []
  },
  "quwwat-ul-islam-mosque-qutb-minar": {
    "slug": "quwwat-ul-islam-mosque-qutb-minar",
    "name": "Quwwat-ul-Islam Mosque & Qutb Minar",
    "location": "Mehrauli, New Delhi",
    "summary": "In Mehrauli, New Delhi (1192–1198 AD (Mamluk / Delhi Sultanate)), Quwwat-ul-Islam Mosque & Qutb Minar endures as a landmark of Indian heritage—earliest extant Sultanate congregational mosque; 73m red sandstone fluted victory minar.",
    "artwork": "/magazine/quwwat-ul-islam-mosque-qutb-minar-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Qutb_Minar_complex",
    "lat": 28.5244,
    "lng": 77.1854,
    "theme": "warm-stone",
    "era": "1192–1198 AD (Mamluk / Delhi Sultanate)",
    "circuit": null,
    "culture": []
  },
  "adhai-din-ka-jhonpra": {
    "slug": "adhai-din-ka-jhonpra",
    "name": "Adhai Din Ka Jhonpra",
    "location": "Ajmer, Rajasthan",
    "summary": "In Ajmer, Rajasthan (1199 AD (Ghurid / Qutb-ud-din Aibak)), Adhai Din Ka Jhonpra endures as a landmark of Indian heritage—monumental yellow sandstone arched screen with early Kufic and Naskh calligraphic relief.",
    "artwork": "/magazine/adhai-din-ka-jhonpra-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Adhai_Din_Ka_Jhonpra",
    "lat": 26.4551,
    "lng": 74.6252,
    "theme": "warm-stone",
    "era": "1199 AD (Ghurid / Qutb-ud-din Aibak)",
    "circuit": null,
    "culture": []
  },
  "atala-mosque": {
    "slug": "atala-mosque",
    "name": "Atala Mosque",
    "location": "Jaunpur, Uttar Pradesh",
    "summary": "In Jaunpur, Uttar Pradesh (1408 AD (Sharqi / Ibrahim Shah)), Atala Mosque endures as a landmark of Indian heritage—definitive Sharqi architecture; massive 75-ft battered pylon propylon screening the central dome.",
    "artwork": "/magazine/atala-mosque-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Atala_Mosque,_Jaunpur",
    "lat": 25.7526,
    "lng": 82.6906,
    "theme": "warm-stone",
    "era": "1408 AD (Sharqi / Ibrahim Shah)",
    "circuit": null,
    "culture": []
  },
  "adina-mosque": {
    "slug": "adina-mosque",
    "name": "Adina Mosque",
    "location": "Pandua, West Bengal",
    "summary": "In Pandua, West Bengal (1373 AD (Bengal Sultanate / Sikandar Shah)), Adina Mosque endures as a landmark of Indian heritage—once the largest mosque in South Asia; colossal brick barrel-vaulted central nave and 260 pillars.",
    "artwork": "/magazine/adina-mosque-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Adina_Mosque",
    "lat": 25.1523,
    "lng": 88.1647,
    "theme": "warm-stone",
    "era": "1373 AD (Bengal Sultanate / Sikandar Shah)",
    "circuit": null,
    "culture": []
  },
  "jama-masjid-ahmedabad": {
    "slug": "jama-masjid-ahmedabad",
    "name": "Jama Masjid",
    "location": "Ahmedabad, Gujarat",
    "summary": "In Ahmedabad, Gujarat (1424 AD (Gujarat Sultanate / Ahmed Shah I)), Jama Masjid endures as a landmark of Indian heritage—exquisite synthesis of Hindu-Jain stone carving with Islamic domes; 260 pillars and 15 domes.",
    "artwork": "/magazine/jama-masjid-ahmedabad-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jama_Mosque,_Ahmedabad",
    "lat": 23.0241,
    "lng": 72.5872,
    "theme": "warm-stone",
    "era": "1424 AD (Gujarat Sultanate / Ahmed Shah I)",
    "circuit": null,
    "culture": []
  },
  "sarkhej-roza": {
    "slug": "sarkhej-roza",
    "name": "Sarkhej Roza",
    "location": "Ahmedabad, Gujarat",
    "summary": "In Ahmedabad, Gujarat (1445–1451 AD (Gujarat Sultanate)), Sarkhej Roza endures as a landmark of Indian heritage—\"The Acropolis of Ahmedabad\"; airy stone pavilions and intricate perforated jalis reflecting in a lake.",
    "artwork": "/magazine/sarkhej-roza-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sarkhej_Roza",
    "lat": 22.9921,
    "lng": 72.5046,
    "theme": "warm-stone",
    "era": "1445–1451 AD (Gujarat Sultanate)",
    "circuit": null,
    "culture": []
  },
  "sidi-saiyyed-mosque": {
    "slug": "sidi-saiyyed-mosque",
    "name": "Sidi Saiyyed Mosque",
    "location": "Ahmedabad, Gujarat",
    "summary": "In Ahmedabad, Gujarat (1572–1573 AD (Gujarat Sultanate)), Sidi Saiyyed Mosque endures as a landmark of Indian heritage—world-famous intricately carved \"Tree of Life\" yellow sandstone perforated lattice screens.",
    "artwork": "/magazine/sidi-saiyyed-mosque-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sidi_Saiyyed_Mosque",
    "lat": 23.0269,
    "lng": 72.5811,
    "theme": "warm-stone",
    "era": "1572–1573 AD (Gujarat Sultanate)",
    "circuit": null,
    "culture": []
  },
  "jama-masjid-mandu": {
    "slug": "jama-masjid-mandu",
    "name": "Jama Masjid",
    "location": "Mandu, Madhya Pradesh",
    "summary": "In Mandu, Madhya Pradesh (1405–1454 AD (Malwa Sultanate / Hoshang Shah)), Jama Masjid endures as a landmark of Indian heritage—inspired by Damascus; elevated red sandstone sanctuary on arched plinth with 158 domes.",
    "artwork": "/magazine/jama-masjid-mandu-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jama_Masque,_Mandu",
    "lat": 22.3646,
    "lng": 75.398,
    "theme": "warm-stone",
    "era": "1405–1454 AD (Malwa Sultanate / Hoshang Shah)",
    "circuit": null,
    "culture": []
  },
  "jama-masjid-buland-darwaza": {
    "slug": "jama-masjid-buland-darwaza",
    "name": "Jama Masjid & Buland Darwaza",
    "location": "Fatehpur Sikri, Uttar Pradesh",
    "summary": "In Fatehpur Sikri, Uttar Pradesh (1571–1574 AD (Mughal / Akbar)), Jama Masjid & Buland Darwaza endures as a landmark of Indian heritage—colossal red sandstone congregational mosque entered via the soaring 54m \"Gate of Magnificence\".",
    "artwork": "/magazine/jama-masjid-buland-darwaza-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Buland_Darwaza",
    "lat": 27.0944,
    "lng": 77.6628,
    "theme": "warm-stone",
    "era": "1571–1574 AD (Mughal / Akbar)",
    "circuit": null,
    "culture": []
  },
  "jama-masjid-old-delhi": {
    "slug": "jama-masjid-old-delhi",
    "name": "Jama Masjid",
    "location": "Old Delhi",
    "summary": "In Old Delhi (1650–1656 AD (Mughal / Shah Jahan)), Jama Masjid endures as a landmark of Indian heritage—imperial Mughal congregational colossus in red sandstone and white marble; twin 40m minarets.",
    "artwork": "/magazine/jama-masjid-old-delhi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jama_Masjid,_Delhi",
    "lat": 28.6507,
    "lng": 77.2334,
    "theme": "warm-stone",
    "era": "1650–1656 AD (Mughal / Shah Jahan)",
    "circuit": null,
    "culture": []
  },
  "moti-masjid": {
    "slug": "moti-masjid",
    "name": "Moti Masjid",
    "location": "Agra Fort, Uttar Pradesh",
    "summary": "In Agra Fort, Uttar Pradesh (1648–1654 AD (Mughal / Shah Jahan)), Moti Masjid endures as a landmark of Indian heritage—\"The Pearl Mosque\"; pure white Makrana marble sanctuary of crystalline acoustic purity.",
    "artwork": "/magazine/moti-masjid-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Moti_Masjid_(Agra_Fort)",
    "lat": 27.1803,
    "lng": 78.0217,
    "theme": "warm-stone",
    "era": "1648–1654 AD (Mughal / Shah Jahan)",
    "circuit": null,
    "culture": []
  },
  "taj-ul-masajid": {
    "slug": "taj-ul-masajid",
    "name": "Taj-ul-Masajid",
    "location": "Bhopal, Madhya Pradesh",
    "summary": "In Bhopal, Madhya Pradesh (1868–1901 AD (Begums of Bhopal)), Taj-ul-Masajid endures as a landmark of Indian heritage—one of Asia's largest mosques, featuring a colossal pink facade, vast courtyard, and 18-storey minarets.",
    "artwork": "/magazine/taj-ul-masajid-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Taj-ul-Masajid",
    "lat": 23.263,
    "lng": 77.393,
    "theme": "warm-stone",
    "era": "1868–1901 AD (Begums of Bhopal)",
    "circuit": null,
    "culture": []
  },
  "jamia-masjid": {
    "slug": "jamia-masjid",
    "name": "Jamia Masjid",
    "location": "Srinagar, Jammu & Kashmir",
    "summary": "In Srinagar, Jammu & Kashmir (1400 AD (Shah Mir / Sultan Sikandar)), Jamia Masjid endures as a landmark of Indian heritage—unique Kashmiri wooden pagoda architecture supported by 378 monumental Himalayan deodar tree trunks.",
    "artwork": "/magazine/jamia-masjid-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jamia_Masjid,_Srinagar",
    "lat": 34.0984,
    "lng": 74.8092,
    "theme": "warm-stone",
    "era": "1400 AD (Shah Mir / Sultan Sikandar)",
    "circuit": null,
    "culture": []
  },
  "mecca-masjid": {
    "slug": "mecca-masjid",
    "name": "Mecca Masjid",
    "location": "Hyderabad, Telangana",
    "summary": "In Hyderabad, Telangana (1614–1694 AD (Qutb Shahi / Muhammad Quli)), Mecca Masjid endures as a landmark of Indian heritage—colossal granite sanctuary constructed using baked bricks made from earth brought from Mecca.",
    "artwork": "/magazine/mecca-masjid-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Masjid_al-Haram",
    "lat": 21.4225,
    "lng": 39.8261,
    "theme": "warm-stone",
    "era": "1614–1694 AD (Qutb Shahi / Muhammad Quli)",
    "circuit": null,
    "culture": []
  },
  "basilica-of-bom-jesus": {
    "slug": "basilica-of-bom-jesus",
    "name": "Basilica of Bom Jesus",
    "location": "Velha Goa, Goa",
    "summary": "In Velha Goa, Goa (1594–1605 (Jesuit Baroque)), Basilica of Bom Jesus endures as a landmark of Indian heritage—UNESCO World Heritage laterite basilica enshrining the sacred relics of St. Francis Xavier.",
    "artwork": "/magazine/basilica-of-bom-jesus-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Basilica%20of%20Bom%20Jesus",
    "lat": 15.5009,
    "lng": 73.9116,
    "theme": "warm-stone",
    "era": "1594–1605 (Jesuit Baroque)",
    "circuit": null,
    "culture": []
  },
  "se-cathedral": {
    "slug": "se-cathedral",
    "name": "Se Cathedral",
    "location": "Velha Goa, Goa",
    "summary": "In Velha Goa, Goa (1562–1619 (Portuguese Manueline / Tuscan)), Se Cathedral endures as a landmark of Indian heritage—one of Asia's largest cathedrals; colossal vaulted nave and the legendary Golden Bell.",
    "artwork": "/magazine/se-cathedral-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Se%20Cathedral",
    "lat": 15.5034,
    "lng": 73.9122,
    "theme": "warm-stone",
    "era": "1562–1619 (Portuguese Manueline / Tuscan)",
    "circuit": null,
    "culture": []
  },
  "our-lady-of-the-immaculate-conception": {
    "slug": "our-lady-of-the-immaculate-conception",
    "name": "Our Lady of the Immaculate Conception",
    "location": "Panaji, Goa",
    "summary": "In Panaji, Goa (1541 / 1609 (Portuguese Baroque)), Our Lady of the Immaculate Conception endures as a landmark of Indian heritage—gleaming white baroque crown ascending above Panaji via monumental zig-zagging stairways.",
    "artwork": "/magazine/our-lady-of-the-immaculate-conception-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Our%20Lady%20of%20the%20Immaculate%20Conception",
    "lat": 15.4987,
    "lng": 73.8292,
    "theme": "warm-stone",
    "era": "1541 / 1609 (Portuguese Baroque)",
    "circuit": null,
    "culture": []
  },
  "st-paul-s-cathedral": {
    "slug": "st-paul-s-cathedral",
    "name": "St. Paul's Cathedral",
    "location": "Kolkata, West Bengal",
    "summary": "In Kolkata, West Bengal (1839–1847 (Indo-Gothic Revival)), St. Paul's Cathedral endures as a landmark of Indian heritage—soaring 201-ft Canterbury-inspired Gothic spire and Burne-Jones stained-glass rose windows.",
    "artwork": "/magazine/st-paul-s-cathedral-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/St.%20Paul%27s%20Cathedral",
    "lat": 22.5443,
    "lng": 88.3468,
    "theme": "warm-stone",
    "era": "1839–1847 (Indo-Gothic Revival)",
    "circuit": null,
    "culture": []
  },
  "san-thome-basilica": {
    "slug": "san-thome-basilica",
    "name": "San Thome Basilica",
    "location": "Chennai, Tamil Nadu",
    "summary": "In Chennai, Tamil Nadu (1896 (Neo-Gothic)), San Thome Basilica endures as a landmark of Indian heritage—soaring 155-ft white spires built directly over the sacred tomb of St. Thomas the Apostle.",
    "artwork": "/magazine/san-thome-basilica-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/San%20Thome%20Basilica",
    "lat": 13.0338,
    "lng": 80.2776,
    "theme": "warm-stone",
    "era": "1896 (Neo-Gothic)",
    "circuit": null,
    "culture": []
  },
  "st-philomena-s-cathedral": {
    "slug": "st-philomena-s-cathedral",
    "name": "St. Philomena's Cathedral",
    "location": "Mysuru, Karnataka",
    "summary": "In Mysuru, Karnataka (1933–1936 (Neo-Gothic)), St. Philomena's Cathedral endures as a landmark of Indian heritage—twin 175-ft spires modeled after Cologne Cathedral; French stained glass and subterranean crypt.",
    "artwork": "/magazine/st-philomena-s-cathedral-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/St.%20Philomena%27s%20Cathedral",
    "lat": 12.321,
    "lng": 76.6584,
    "theme": "warm-stone",
    "era": "1933–1936 (Neo-Gothic)",
    "circuit": null,
    "culture": []
  },
  "mount-mary-basilica": {
    "slug": "mount-mary-basilica",
    "name": "Mount Mary Basilica",
    "location": "Bandra, Mumbai, Maharashtra",
    "summary": "In Bandra, Mumbai, Maharashtra (1904 (Semi-Gothic)), Mount Mary Basilica endures as a landmark of Indian heritage—historic Marian sea sanctuary perched atop a hillock overlooking the misty Arabian Sea.",
    "artwork": "/magazine/mount-mary-basilica-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mount%20Mary%20Basilica",
    "lat": 19.0465,
    "lng": 72.8225,
    "theme": "warm-stone",
    "era": "1904 (Semi-Gothic)",
    "circuit": null,
    "culture": []
  },
  "santa-cruz-cathedral-basilica": {
    "slug": "santa-cruz-cathedral-basilica",
    "name": "Santa Cruz Cathedral Basilica",
    "location": "Fort Kochi, Kerala",
    "summary": "In Fort Kochi, Kerala (1505 / 1905 (Gothic Revival)), Santa Cruz Cathedral Basilica endures as a landmark of Indian heritage—towering whitewashed twin spires, Italian frescoed ceiling vaults by Antonio Moscheni.",
    "artwork": "/magazine/santa-cruz-cathedral-basilica-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Santa%20Cruz%20Cathedral%20Basilica",
    "lat": 9.9649,
    "lng": 76.2429,
    "theme": "warm-stone",
    "era": "1505 / 1905 (Gothic Revival)",
    "circuit": null,
    "culture": []
  },
  "our-lady-of-dolours-basilica": {
    "slug": "our-lady-of-dolours-basilica",
    "name": "Our Lady of Dolours Basilica",
    "location": "Thrissur, Kerala",
    "summary": "In Thrissur, Kerala (1929 (Indo-Gothic)), Our Lady of Dolours Basilica endures as a landmark of Indian heritage—third-tallest church in Asia; colossal 260-ft central Gothic belfry and twin 146-ft spires.",
    "artwork": "/magazine/our-lady-of-dolours-basilica-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Our%20Lady%20of%20Dolours%20Basilica",
    "lat": 10.5218,
    "lng": 76.2185,
    "theme": "warm-stone",
    "era": "1929 (Indo-Gothic)",
    "circuit": null,
    "culture": []
  },
  "immaculate-conception-cathedral": {
    "slug": "immaculate-conception-cathedral",
    "name": "Immaculate Conception Cathedral",
    "location": "Puducherry",
    "summary": "In Puducherry (1791 (French Baroque / Rococo)), Immaculate Conception Cathedral endures as a landmark of Indian heritage—majestic colonial French facade with fluted pilasters, French bells, and gilded high altar.",
    "artwork": "/magazine/immaculate-conception-cathedral-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Immaculate%20Conception%20Cathedral",
    "lat": 11.9301,
    "lng": 79.8304,
    "theme": "warm-stone",
    "era": "1791 (French Baroque / Rococo)",
    "circuit": null,
    "culture": []
  },
  "christ-church": {
    "slug": "christ-church",
    "name": "Christ Church",
    "location": "Shimla, Himachal Pradesh",
    "summary": "In Shimla, Himachal Pradesh (1844–1857 (Neo-Gothic)), Christ Church endures as a landmark of Indian heritage—iconic yellow bell tower crowning The Ridge against the snow-covered Himalayan horizon.",
    "artwork": "/magazine/christ-church-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Christ%20Church",
    "lat": 31.1045,
    "lng": 77.1753,
    "theme": "warm-stone",
    "era": "1844–1857 (Neo-Gothic)",
    "circuit": null,
    "culture": []
  },
  "st-john-in-the-wilderness": {
    "slug": "st-john-in-the-wilderness",
    "name": "St. John in the Wilderness",
    "location": "Dharamshala, Himachal Pradesh",
    "summary": "In Dharamshala, Himachal Pradesh (1852 (Neo-Gothic)), St. John in the Wilderness endures as a landmark of Indian heritage—atmospheric dark stone forest sanctuary surrounded by towering Himalayan deodar pines.",
    "artwork": "/magazine/st-john-in-the-wilderness-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/St.%20John%20in%20the%20Wilderness",
    "lat": 32.2389,
    "lng": 76.3144,
    "theme": "warm-stone",
    "era": "1852 (Neo-Gothic)",
    "circuit": null,
    "culture": []
  },
  "all-saints-cathedral": {
    "slug": "all-saints-cathedral",
    "name": "All Saints Cathedral",
    "location": "Prayagraj, Uttar Pradesh",
    "summary": "In Prayagraj, Uttar Pradesh (1871–1887 (13th-Century Gothic)), All Saints Cathedral endures as a landmark of Indian heritage—emerson's \"Patthar Girja\" in red & cream sandstone with towering lantern tower and arcades.",
    "artwork": "/magazine/all-saints-cathedral-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/All%20Saints%20Cathedral",
    "lat": 25.4508,
    "lng": 81.8323,
    "theme": "warm-stone",
    "era": "1871–1887 (13th-Century Gothic)",
    "circuit": null,
    "culture": []
  },
  "medak-cathedral": {
    "slug": "medak-cathedral",
    "name": "Medak Cathedral",
    "location": "Medak, Telangana",
    "summary": "In Medak, Telangana (1914–1924 (Gothic Revival)), Medak Cathedral endures as a landmark of Indian heritage—towering 175-ft polished granite belfry, colossal stained-glass windows, and sponge-wood ceiling.",
    "artwork": "/magazine/medak-cathedral-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Medak%20Cathedral",
    "lat": 18.0461,
    "lng": 78.2602,
    "theme": "warm-stone",
    "era": "1914–1924 (Gothic Revival)",
    "circuit": null,
    "culture": []
  },
  "st-aloysius-chapel": {
    "slug": "st-aloysius-chapel",
    "name": "St. Aloysius Chapel",
    "location": "Mangaluru, Karnataka",
    "summary": "In Mangaluru, Karnataka (1879–1880 (Italian Jesuit Baroque)), St. Aloysius Chapel endures as a landmark of Indian heritage—\"The Sistine Chapel of India\"; neoclassical portico with breathtaking Italian fresco vaults.",
    "artwork": "/magazine/st-aloysius-chapel-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/St.%20Aloysius%20Chapel",
    "lat": 12.8732,
    "lng": 74.8458,
    "theme": "warm-stone",
    "era": "1879–1880 (Italian Jesuit Baroque)",
    "circuit": null,
    "culture": []
  },
  "sri-harmandir-sahib-the-golden-temple": {
    "slug": "sri-harmandir-sahib-the-golden-temple",
    "name": "Sri Harmandir Sahib (The Golden Temple)",
    "location": "Amritsar, Punjab",
    "summary": "In Amritsar, Punjab (1581–1604 (Guru Arjan Dev / Ranjit Singh)), Sri Harmandir Sahib (The Golden Temple) endures as a landmark of Indian heritage—the spiritual heart of Sikhism; gold-gilded sanctum shimmering in the sacred Amrit Sarovar.",
    "artwork": "/magazine/sri-harmandir-sahib-the-golden-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Golden_Temple",
    "lat": 31.62,
    "lng": 74.8764,
    "theme": "royal-illumination",
    "era": "1581–1604 (Guru Arjan Dev / Ranjit Singh)",
    "circuit": null,
    "culture": []
  },
  "akal-takht-sahib": {
    "slug": "akal-takht-sahib",
    "name": "Akal Takht Sahib",
    "location": "Amritsar, Punjab",
    "summary": "In Amritsar, Punjab (1606 (Guru Hargobind)), Akal Takht Sahib endures as a landmark of Indian heritage—the highest seat of temporal authority of the Khalsa, facing Harmandir Sahib across the marble court.",
    "artwork": "/magazine/akal-takht-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Akal_Takht",
    "lat": 31.6206,
    "lng": 74.8753,
    "theme": "royal-illumination",
    "era": "1606 (Guru Hargobind)",
    "circuit": null,
    "culture": []
  },
  "takht-sri-keshgarh-sahib": {
    "slug": "takht-sri-keshgarh-sahib",
    "name": "Takht Sri Keshgarh Sahib",
    "location": "Anandpur Sahib, Punjab",
    "summary": "In Anandpur Sahib, Punjab (1699 (Guru Gobind Singh)), Takht Sri Keshgarh Sahib endures as a landmark of Indian heritage—the birthplace of the Khalsa order; dramatic hilltop white fortress framed by the Shivalik hills.",
    "artwork": "/magazine/takht-sri-keshgarh-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Takht_Kesgarh_Sahib",
    "lat": 31.235,
    "lng": 76.4989,
    "theme": "royal-illumination",
    "era": "1699 (Guru Gobind Singh)",
    "circuit": null,
    "culture": []
  },
  "takht-sri-damdama-sahib": {
    "slug": "takht-sri-damdama-sahib",
    "name": "Takht Sri Damdama Sahib",
    "location": "Talwandi Sabo, Bathinda, Punjab",
    "summary": "In Talwandi Sabo, Bathinda, Punjab (1705 (Guru Gobind Singh)), Takht Sri Damdama Sahib endures as a landmark of Indian heritage—fourth Takht of Sikhism; where Guru Gobind Singh compiled the final Bir of Guru Granth Sahib.",
    "artwork": "/magazine/takht-sri-damdama-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Takht_Sri_Damdama_Sahib",
    "lat": 29.9869,
    "lng": 75.0786,
    "theme": "royal-illumination",
    "era": "1705 (Guru Gobind Singh)",
    "circuit": null,
    "culture": []
  },
  "takht-sri-patna-sahib": {
    "slug": "takht-sri-patna-sahib",
    "name": "Takht Sri Patna Sahib",
    "location": "Patna, Bihar",
    "summary": "In Patna, Bihar (1666 / 19th C. (Ranjit Singh)), Takht Sri Patna Sahib endures as a landmark of Indian heritage—birthplace of Guru Gobind Singh on the banks of River Ganga; houses rare weapons and sacred relics.",
    "artwork": "/magazine/takht-sri-patna-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Takht_Sri_Patna_Sahib",
    "lat": 25.596,
    "lng": 85.23,
    "theme": "royal-illumination",
    "era": "1666 / 19th C. (Ranjit Singh)",
    "circuit": null,
    "culture": []
  },
  "takht-sachkhand-sri-hazur-abchalnagar-sahib": {
    "slug": "takht-sachkhand-sri-hazur-abchalnagar-sahib",
    "name": "Takht Sachkhand Sri Hazur Abchalnagar Sahib",
    "location": "Nanded, Maharashtra",
    "summary": "In Nanded, Maharashtra (1708 / 1832 (Ranjit Singh)), Takht Sachkhand Sri Hazur Abchalnagar Sahib endures as a landmark of Indian heritage—where Guru Gobind Singh breathed his last and declared Guru Granth Sahib as the eternal living Guru.",
    "artwork": "/magazine/takht-sachkhand-sri-hazur-abchalnagar-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hazur_Sahib",
    "lat": 19.1528,
    "lng": 77.3186,
    "theme": "royal-illumination",
    "era": "1708 / 1832 (Ranjit Singh)",
    "circuit": null,
    "culture": []
  },
  "gurudwara-bangla-sahib": {
    "slug": "gurudwara-bangla-sahib",
    "name": "Gurudwara Bangla Sahib",
    "location": "New Delhi",
    "summary": "In New Delhi (1783 (Sardar Baghel Singh)), Gurudwara Bangla Sahib endures as a landmark of Indian heritage—landmark gilded dome sanctuary associated with Eighth Guru Har Krishan and miraculous healing pool.",
    "artwork": "/magazine/gurudwara-bangla-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gurdwara_Bangla_Sahib",
    "lat": 28.6267,
    "lng": 77.2089,
    "theme": "royal-illumination",
    "era": "1783 (Sardar Baghel Singh)",
    "circuit": null,
    "culture": []
  },
  "gurudwara-sis-ganj-sahib": {
    "slug": "gurudwara-sis-ganj-sahib",
    "name": "Gurudwara Sis Ganj Sahib",
    "location": "Chandni Chowk, Old Delhi",
    "summary": "In Chandni Chowk, Old Delhi (1783 (Sardar Baghel Singh)), Gurudwara Sis Ganj Sahib endures as a landmark of Indian heritage—sacred martyrdom site of Ninth Guru Tegh Bahadur in 1675, marked by a soaring gilded cupola.",
    "artwork": "/magazine/gurudwara-sis-ganj-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gurdwara_Sis_Ganj_Sahib",
    "lat": 28.6558,
    "lng": 77.2325,
    "theme": "royal-illumination",
    "era": "1783 (Sardar Baghel Singh)",
    "circuit": null,
    "culture": []
  },
  "gurudwara-sri-hemkund-sahib": {
    "slug": "gurudwara-sri-hemkund-sahib",
    "name": "Gurudwara Sri Hemkund Sahib",
    "location": "Chamoli, Uttarakhand",
    "summary": "In Chamoli, Uttarakhand (1930s (Associated with Bachittar Natak)), Gurudwara Sri Hemkund Sahib endures as a landmark of Indian heritage—high-altitude star-shaped glacial sanctuary situated at 15,200 ft beside a pristine alpine lake.",
    "artwork": "/magazine/gurudwara-sri-hemkund-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gurdwara_Hemkund_Sahib",
    "lat": 30.7002,
    "lng": 79.616,
    "theme": "royal-illumination",
    "era": "1930s (Associated with Bachittar Natak)",
    "circuit": null,
    "culture": []
  },
  "gurudwara-fatehgarh-sahib": {
    "slug": "gurudwara-fatehgarh-sahib",
    "name": "Gurudwara Fatehgarh Sahib",
    "location": "Fatehgarh Sahib, Punjab",
    "summary": "In Fatehgarh Sahib, Punjab (1710 (Banda Singh Bahadur)), Gurudwara Fatehgarh Sahib endures as a landmark of Indian heritage—historic brick site commemorating the supreme sacrifice of the Chhote Sahibzade.",
    "artwork": "/magazine/gurudwara-fatehgarh-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Fatehgarh_Sahib",
    "lat": 30.6472,
    "lng": 76.3931,
    "theme": "royal-illumination",
    "era": "1710 (Banda Singh Bahadur)",
    "circuit": null,
    "culture": []
  },
  "gurudwara-manikaran-sahib": {
    "slug": "gurudwara-manikaran-sahib",
    "name": "Gurudwara Manikaran Sahib",
    "location": "Parvati Valley, Kullu, HP",
    "summary": "In Parvati Valley, Kullu, HP (1574 (Guru Nanak)), Gurudwara Manikaran Sahib endures as a landmark of Indian heritage—high Himalayan riverside gurudwara nestled beside rushing glacial torrents and boiling sulfur springs.",
    "artwork": "/magazine/gurudwara-manikaran-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Manikaran",
    "lat": 32.0273,
    "lng": 77.3474,
    "theme": "royal-illumination",
    "era": "1574 (Guru Nanak)",
    "circuit": null,
    "culture": []
  },
  "gurudwara-paonta-sahib": {
    "slug": "gurudwara-paonta-sahib",
    "name": "Gurudwara Paonta Sahib",
    "location": "Sirmaur, Himachal Pradesh",
    "summary": "In Sirmaur, Himachal Pradesh (1685 (Guru Gobind Singh)), Gurudwara Paonta Sahib endures as a landmark of Indian heritage—tranquil white sanctuary on the banks of River Yamuna; where Guru Gobind Singh penned the Dasam Granth.",
    "artwork": "/magazine/gurudwara-paonta-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Paonta_Sahib",
    "lat": 30.438,
    "lng": 77.624,
    "theme": "royal-illumination",
    "era": "1685 (Guru Gobind Singh)",
    "circuit": null,
    "culture": []
  },
  "gurudwara-dukh-niwaran-sahib": {
    "slug": "gurudwara-dukh-niwaran-sahib",
    "name": "Gurudwara Dukh Niwaran Sahib",
    "location": "Patiala, Punjab",
    "summary": "In Patiala, Punjab (Associated with Guru Tegh Bahadur), Gurudwara Dukh Niwaran Sahib endures as a landmark of Indian heritage—expansive white marble complex renowned for its tranquil sarovar believed to dispel sorrow and disease.",
    "artwork": "/magazine/gurudwara-dukh-niwaran-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Patiala",
    "lat": 30.3408,
    "lng": 76.4011,
    "theme": "royal-illumination",
    "era": "Associated with Guru Tegh Bahadur",
    "circuit": null,
    "culture": []
  },
  "gurudwara-sri-ber-sahib": {
    "slug": "gurudwara-sri-ber-sahib",
    "name": "Gurudwara Sri Ber Sahib",
    "location": "Sultanpur Lodhi, Kapurthala, Punjab",
    "summary": "In Sultanpur Lodhi, Kapurthala, Punjab (Associated with Guru Nanak), Gurudwara Sri Ber Sahib endures as a landmark of Indian heritage—where Guru Nanak meditated under the sacred Ber (jujube) tree for 14 years and received divine call.",
    "artwork": "/magazine/gurudwara-sri-ber-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gurdwara_Sri_Ber_Sahib",
    "lat": 31.2165,
    "lng": 75.185,
    "theme": "royal-illumination",
    "era": "Associated with Guru Nanak",
    "circuit": null,
    "culture": []
  },
  "gurudwara-data-bandi-chhor-sahib": {
    "slug": "gurudwara-data-bandi-chhor-sahib",
    "name": "Gurudwara Data Bandi Chhor Sahib",
    "location": "Gwalior Fort, Madhya Pradesh",
    "summary": "In Gwalior Fort, Madhya Pradesh (Associated with Guru Hargobind), Gurudwara Data Bandi Chhor Sahib endures as a landmark of Indian heritage—commemorating Sixth Guru Hargobind's release of 52 Rajput kings from Mughal imprisonment in Gwalior.",
    "artwork": "/magazine/gurudwara-data-bandi-chhor-sahib-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bandi_Chhor_Divas",
    "lat": 26.2236,
    "lng": 78.1695,
    "theme": "royal-illumination",
    "era": "Associated with Guru Hargobind",
    "circuit": null,
    "culture": []
  },
  "hemis-monastery": {
    "slug": "hemis-monastery",
    "name": "Hemis Monastery",
    "location": "Ladakh",
    "summary": "In Ladakh (1630 (Drukpa Kagyu / Sengge Namgyal)), Hemis Monastery endures as a landmark of Indian heritage—largest and wealthiest gompa in Ladakh; hidden inside a rocky gorge; famed Cham mask dance.",
    "artwork": "/magazine/hemis-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hemis_Monastery",
    "lat": 33.9125,
    "lng": 77.7028,
    "theme": "trans-himalayan",
    "era": "1630 (Drukpa Kagyu / Sengge Namgyal)",
    "circuit": null,
    "culture": []
  },
  "thiksey-monastery": {
    "slug": "thiksey-monastery",
    "name": "Thiksey Monastery",
    "location": "Ladakh",
    "summary": "In Ladakh (1430 (Gelug / Paldan Sherab)), Thiksey Monastery endures as a landmark of Indian heritage—\"Mini Potala Palace\"; 12-storey whitewashed complex cascading down a hill with a 49-ft Maitreya.",
    "artwork": "/magazine/thiksey-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Thikse_Monastery",
    "lat": 34.0557,
    "lng": 77.6665,
    "theme": "trans-himalayan",
    "era": "1430 (Gelug / Paldan Sherab)",
    "circuit": null,
    "culture": []
  },
  "diskit-monastery": {
    "slug": "diskit-monastery",
    "name": "Diskit Monastery",
    "location": "Nubra Valley, Ladakh",
    "summary": "In Nubra Valley, Ladakh (14th C. (Gelug / Changzem Tserab)), Diskit Monastery endures as a landmark of Indian heritage—oldest gompa in Nubra, perched high above the Shyok River beneath a colossal 106-ft outdoor Buddha.",
    "artwork": "/magazine/diskit-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Diskit_Monastery",
    "lat": 34.5411,
    "lng": 77.5603,
    "theme": "trans-himalayan",
    "era": "14th C. (Gelug / Changzem Tserab)",
    "circuit": null,
    "culture": []
  },
  "alchi-monastery": {
    "slug": "alchi-monastery",
    "name": "Alchi Monastery",
    "location": "Ladakh",
    "summary": "In Ladakh (11th C. (Lotsawa Rinchen Zangpo)), Alchi Monastery endures as a landmark of Indian heritage—UNESCO-tentative ancient Kashmiri-Buddhist wooden enclave with 1,000-year-old miniature wall frescoes.",
    "artwork": "/magazine/alchi-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Alchi_Monastery",
    "lat": 34.2167,
    "lng": 77.1667,
    "theme": "trans-himalayan",
    "era": "11th C. (Lotsawa Rinchen Zangpo)",
    "circuit": null,
    "culture": []
  },
  "lamayuru-monastery-yuru-gompa": {
    "slug": "lamayuru-monastery-yuru-gompa",
    "name": "Lamayuru Monastery (Yuru Gompa)",
    "location": "Ladakh",
    "summary": "In Ladakh (11th C. (Drikung Kagyu / Mahasiddha Naropa)), Lamayuru Monastery (Yuru Gompa) endures as a landmark of Indian heritage—\"The Moonland Gompa\"; dramatically perched atop ancient eroded lacustrine sediment pinnacles.",
    "artwork": "/magazine/lamayuru-monastery-yuru-gompa-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Lamayuru_Monastery",
    "lat": 34.2828,
    "lng": 76.7744,
    "theme": "trans-himalayan",
    "era": "11th C. (Drikung Kagyu / Mahasiddha Naropa)",
    "circuit": null,
    "culture": []
  },
  "tabo-monastery": {
    "slug": "tabo-monastery",
    "name": "Tabo Monastery",
    "location": "Spiti Valley, Himachal Pradesh",
    "summary": "In Spiti Valley, Himachal Pradesh (996 AD (Lotsawa Rinchen Zangpo)), Tabo Monastery endures as a landmark of Indian heritage—\"Ajanta of the Himalayas\"; mud-brick millennium-old enclave with 33 life-sized clay sculptures.",
    "artwork": "/magazine/tabo-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Tabo_Monastery",
    "lat": 32.08,
    "lng": 78.38,
    "theme": "trans-himalayan",
    "era": "996 AD (Lotsawa Rinchen Zangpo)",
    "circuit": null,
    "culture": []
  },
  "key-kye-gompa": {
    "slug": "key-kye-gompa",
    "name": "Key (Kye) Gompa",
    "location": "Spiti Valley, Himachal Pradesh",
    "summary": "In Spiti Valley, Himachal Pradesh (11th C. (Gelug / Dromtön)), Key (Kye) Gompa endures as a landmark of Indian heritage—fortress-monastery rising 13,668 ft on a conical hill above the Spiti River like an organic beehive.",
    "artwork": "/magazine/key-kye-gompa-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Key_Monastery",
    "lat": 32.2978,
    "lng": 78.0119,
    "theme": "trans-himalayan",
    "era": "11th C. (Gelug / Dromtön)",
    "circuit": null,
    "culture": []
  },
  "dhankar-monastery": {
    "slug": "dhankar-monastery",
    "name": "Dhankar Monastery",
    "location": "Spiti Valley, Himachal Pradesh",
    "summary": "In Spiti Valley, Himachal Pradesh (12th C. (Gelug)), Dhankar Monastery endures as a landmark of Indian heritage—precariously perched on a 1,000-ft razor-sharp sandstone cliff spur over the Spiti-Pin river confluence.",
    "artwork": "/magazine/dhankar-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dhankar_Gompa",
    "lat": 32.0906,
    "lng": 78.2119,
    "theme": "trans-himalayan",
    "era": "12th C. (Gelug)",
    "circuit": null,
    "culture": []
  },
  "namgyal-monastery-tsuglagkhang": {
    "slug": "namgyal-monastery-tsuglagkhang",
    "name": "Namgyal Monastery & Tsuglagkhang",
    "location": "McLeod Ganj, Dharamshala, HP",
    "summary": "In McLeod Ganj, Dharamshala, HP (1959 (Gelug)), Namgyal Monastery & Tsuglagkhang endures as a landmark of Indian heritage—the official spiritual seat and residence of His Holiness the 14th Dalai Lama in exile.",
    "artwork": "/magazine/namgyal-monastery-tsuglagkhang-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mindrolling_Monastery",
    "lat": 29.1852,
    "lng": 91.406,
    "theme": "trans-himalayan",
    "era": "1959 (Gelug)",
    "circuit": null,
    "culture": []
  },
  "rumtek-monastery": {
    "slug": "rumtek-monastery",
    "name": "Rumtek Monastery",
    "location": "Gangtok, Sikkim",
    "summary": "In Gangtok, Sikkim (1966 (Karma Kagyu / 16th Karmapa)), Rumtek Monastery endures as a landmark of Indian heritage—principal seat of the Karma Kagyu lineage in exile; vibrant Tibetan murals and a golden stupa.",
    "artwork": "/magazine/rumtek-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Rumtek_Monastery",
    "lat": 27.2886,
    "lng": 88.5614,
    "theme": "trans-himalayan",
    "era": "1966 (Karma Kagyu / 16th Karmapa)",
    "circuit": null,
    "culture": []
  },
  "pemayangtse-monastery": {
    "slug": "pemayangtse-monastery",
    "name": "Pemayangtse Monastery",
    "location": "Pelling, West Sikkim",
    "summary": "In Pelling, West Sikkim (1705 (Nyingma / Lhatsun Chempo)), Pemayangtse Monastery endures as a landmark of Indian heritage—premier Nyingma gompa, housing the 7-tiered hand-carved wooden model of Zangdokpalri paradise.",
    "artwork": "/magazine/pemayangtse-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Pemayangtse_Monastery",
    "lat": 27.3044,
    "lng": 88.2528,
    "theme": "trans-himalayan",
    "era": "1705 (Nyingma / Lhatsun Chempo)",
    "circuit": null,
    "culture": []
  },
  "tawang-monastery": {
    "slug": "tawang-monastery",
    "name": "Tawang Monastery",
    "location": "Tawang, Arunachal Pradesh",
    "summary": "In Tawang, Arunachal Pradesh (1680–1681 (Gelug / Mera Lama)), Tawang Monastery endures as a landmark of Indian heritage—second-largest monastery in the world (after Lhasa Potala); fortified citadel perched at 10,000 ft.",
    "artwork": "/magazine/tawang-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Tawang_Monastery",
    "lat": 27.5864,
    "lng": 91.8575,
    "theme": "trans-himalayan",
    "era": "1680–1681 (Gelug / Mera Lama)",
    "circuit": null,
    "culture": []
  },
  "bomdila-monastery": {
    "slug": "bomdila-monastery",
    "name": "Bomdila Monastery",
    "location": "West Kameng, Arunachal Pradesh",
    "summary": "In West Kameng, Arunachal Pradesh (1965 (Mahayana)), Bomdila Monastery endures as a landmark of Indian heritage—serene Himalayan ridge sanctuary with ornate prayer wheels and panoramic views of snowbound ranges.",
    "artwork": "/magazine/bomdila-monastery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bomdila",
    "lat": 27.265,
    "lng": 92.42,
    "theme": "trans-himalayan",
    "era": "1965 (Mahayana)",
    "circuit": null,
    "culture": []
  },
  "namdroling-monastery-golden-temple": {
    "slug": "namdroling-monastery-golden-temple",
    "name": "Namdroling Monastery (Golden Temple)",
    "location": "Bylakuppe, Karnataka",
    "summary": "In Bylakuppe, Karnataka (1963 (Nyingma / Penor Rinpoche)), Namdroling Monastery (Golden Temple) endures as a landmark of Indian heritage—largest Nyingma teaching monastery in the world; home to three 60-ft gilded statues of the Buddhas.",
    "artwork": "/magazine/namdroling-monastery-golden-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Namdroling_Monastery",
    "lat": 12.4305,
    "lng": 75.9674,
    "theme": "trans-himalayan",
    "era": "1963 (Nyingma / Penor Rinpoche)",
    "circuit": null,
    "culture": []
  },
  "mahabodhi-mahavihara": {
    "slug": "mahabodhi-mahavihara",
    "name": "Mahabodhi Mahavihara",
    "location": "Bodh Gaya, Bihar",
    "summary": "In Bodh Gaya, Bihar (3rd C. BCE / 5th–6th C. CE (Gupta / Pala)), Mahabodhi Mahavihara endures as a landmark of Indian heritage—UNESCO World Heritage 180-ft stone pyramidal temple beside the sacred Bodhi Tree of Enlightenment.",
    "artwork": "/magazine/mahabodhi-mahavihara-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mahabodhi_Temple",
    "lat": 24.696,
    "lng": 84.9913,
    "theme": "trans-himalayan",
    "era": "3rd C. BCE / 5th–6th C. CE (Gupta / Pala)",
    "circuit": null,
    "culture": []
  },
  "rani-ki-vav-the-queen-s-stepwell": {
    "slug": "rani-ki-vav-the-queen-s-stepwell",
    "name": "Rani ki Vav (The Queen’s Stepwell)",
    "location": "Patan, Gujarat",
    "summary": "In Patan, Gujarat (1063 AD (Solanki / Queen Udayamati)), Rani ki Vav (The Queen’s Stepwell) endures as a landmark of Indian heritage—UNESCO World Heritage subterranean masterwork; 7 tiers with 800+ carved sculptures of Vishnu.",
    "artwork": "/magazine/rani-ki-vav-the-queen-s-stepwell-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Rani_ki_Vav",
    "lat": 23.8589,
    "lng": 72.1017,
    "theme": "dravidian-colonnade",
    "era": "1063 AD (Solanki / Queen Udayamati)",
    "circuit": null,
    "culture": []
  },
  "chand-baori": {
    "slug": "chand-baori",
    "name": "Chand Baori",
    "location": "Abhaneri, Rajasthan",
    "summary": "In Abhaneri, Rajasthan (9th C. (Nikumbha / King Chanda)), Chand Baori endures as a landmark of Indian heritage—world's deepest stepwell; 3,500 geometric zigzagging steps descending 13 storeys (100 ft) into water.",
    "artwork": "/magazine/chand-baori-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chand_Baori",
    "lat": 27.0073,
    "lng": 76.6065,
    "theme": "dravidian-colonnade",
    "era": "9th C. (Nikumbha / King Chanda)",
    "circuit": null,
    "culture": []
  },
  "adalaj-stepwell": {
    "slug": "adalaj-stepwell",
    "name": "Adalaj Stepwell",
    "location": "Gandhinagar, Gujarat",
    "summary": "In Gandhinagar, Gujarat (1498 AD (Vaghela / Mahmud Begada)), Adalaj Stepwell endures as a landmark of Indian heritage—five-storey sandstone subterranean wonder fusing Solanki Hindu carvings with Islamic geometric florals.",
    "artwork": "/magazine/adalaj-stepwell-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Adalaj_Stepwell",
    "lat": 23.1667,
    "lng": 72.5801,
    "theme": "dravidian-colonnade",
    "era": "1498 AD (Vaghela / Mahmud Begada)",
    "circuit": null,
    "culture": []
  },
  "agrasen-ki-baoli": {
    "slug": "agrasen-ki-baoli",
    "name": "Agrasen ki Baoli",
    "location": "New Delhi",
    "summary": "In New Delhi (14th C. (Tughlaq / Lodi reconstruction)), Agrasen ki Baoli endures as a landmark of Indian heritage—60m long red sandstone subterranean gallery with 108 steep stone steps in the heart of the capital.",
    "artwork": "/magazine/agrasen-ki-baoli-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Agrasen_Ki_Baoli",
    "lat": 28.6261,
    "lng": 77.225,
    "theme": "dravidian-colonnade",
    "era": "14th C. (Tughlaq / Lodi reconstruction)",
    "circuit": null,
    "culture": []
  },
  "panna-meena-ka-kund": {
    "slug": "panna-meena-ka-kund",
    "name": "Panna Meena ka Kund",
    "location": "Amer, Jaipur, Rajasthan",
    "summary": "In Amer, Jaipur, Rajasthan (16th C. (Rajputana)), Panna Meena ka Kund endures as a landmark of Indian heritage—symmetrical interlocking criss-cross stepped staircases where ascending and descending paths diverge.",
    "artwork": "/magazine/panna-meena-ka-kund-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Stepwell",
    "lat": 26.9885,
    "lng": 75.8505,
    "theme": "dravidian-colonnade",
    "era": "16th C. (Rajputana)",
    "circuit": null,
    "culture": []
  },
  "raniji-ki-baori-queen-s-stepwell": {
    "slug": "raniji-ki-baori-queen-s-stepwell",
    "name": "Raniji ki Baori (Queen's Stepwell)",
    "location": "Bundi, Rajasthan",
    "summary": "In Bundi, Rajasthan (1699 AD (Rani Nathavati)), Raniji ki Baori (Queen's Stepwell) endures as a landmark of Indian heritage—46m deep architectural jewel with ornate arched toranas, stone filigree pillars, and elephant brackets.",
    "artwork": "/magazine/raniji-ki-baori-queen-s-stepwell-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Raniji_ki_Baori",
    "lat": 25.4402,
    "lng": 75.6394,
    "theme": "dravidian-colonnade",
    "era": "1699 AD (Rani Nathavati)",
    "circuit": null,
    "culture": []
  },
  "surya-kund-modhera": {
    "slug": "surya-kund-modhera",
    "name": "Surya Kund (Modhera)",
    "location": "Modhera, Gujarat",
    "summary": "In Modhera, Gujarat (1026 AD (Solanki / Bhima I)), Surya Kund (Modhera) endures as a landmark of Indian heritage—colossal stepped geometric reservoir fronting the Sun Temple, adorned with 108 miniature carved shrines.",
    "artwork": "/magazine/surya-kund-modhera-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sun_Temple,_Modhera",
    "lat": 23.5838,
    "lng": 72.1327,
    "theme": "dravidian-colonnade",
    "era": "1026 AD (Solanki / Bhima I)",
    "circuit": null,
    "culture": []
  },
  "statue-of-gommateshwara-bahubali": {
    "slug": "statue-of-gommateshwara-bahubali",
    "name": "Statue of Gommateshwara (Bahubali)",
    "location": "Shravanabelagola, Karnataka",
    "summary": "In Shravanabelagola, Karnataka (981 AD (Western Ganga / Chavundaraya)), Statue of Gommateshwara (Bahubali) endures as a landmark of Indian heritage—world's tallest free-standing monolithic granite statue (57 ft); anointed during Mahamastakabhisheka.",
    "artwork": "/magazine/statue-of-gommateshwara-bahubali-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gommateshwara_statue",
    "lat": 12.854,
    "lng": 76.4847,
    "theme": "dravidian-colonnade",
    "era": "981 AD (Western Ganga / Chavundaraya)",
    "circuit": null,
    "culture": []
  },
  "descent-of-the-ganges-arjuna-s-penance": {
    "slug": "descent-of-the-ganges-arjuna-s-penance",
    "name": "Descent of the Ganges (Arjuna’s Penance)",
    "location": "Mamallapuram, Tamil Nadu",
    "summary": "In Mamallapuram, Tamil Nadu (7th C. (Pallava Dynasty)), Descent of the Ganges (Arjuna’s Penance) endures as a landmark of Indian heritage—world's largest open-air rock-cut bas-relief (96x43 ft) depicting celestial beings and life-sized elephants.",
    "artwork": "/magazine/descent-of-the-ganges-arjuna-s-penance-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Descent_of_the_Ganges_(Mahabalipuram)",
    "lat": 12.6175,
    "lng": 80.1989,
    "theme": "dravidian-colonnade",
    "era": "7th C. (Pallava Dynasty)",
    "circuit": null,
    "culture": []
  },
  "varaha-monumental-relief": {
    "slug": "varaha-monumental-relief",
    "name": "Varaha Monumental Relief",
    "location": "Udayagiri (Cave 5), MP",
    "summary": "In Udayagiri (Cave 5), MP (c. 400 AD (Gupta / Chandragupta II)), Varaha Monumental Relief endures as a landmark of Indian heritage—epic classical high-relief carving of colossal Varaha lifting the Earth goddess Bhudevi from the ocean.",
    "artwork": "/magazine/varaha-monumental-relief-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Group_of_Monuments_at_Mahabalipuram",
    "lat": 12.6167,
    "lng": 80.1917,
    "theme": "dravidian-colonnade",
    "era": "c. 400 AD (Gupta / Chandragupta II)",
    "circuit": null,
    "culture": []
  },
  "trimurti-sadashiva": {
    "slug": "trimurti-sadashiva",
    "name": "Trimurti Sadashiva",
    "location": "Elephanta Caves, Maharashtra",
    "summary": "In Elephanta Caves, Maharashtra (6th C. (Kalachuri Dynasty)), Trimurti Sadashiva endures as a landmark of Indian heritage—20-ft colossal three-headed rock-cut sculpture capturing Shiva as Creator, Preserver, and Destroyer.",
    "artwork": "/magazine/trimurti-sadashiva-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Trimurti",
    "lat": 18.9633,
    "lng": 72.9315,
    "theme": "dravidian-colonnade",
    "era": "6th C. (Kalachuri Dynasty)",
    "circuit": null,
    "culture": []
  },
  "18-armed-dancing-nataraja": {
    "slug": "18-armed-dancing-nataraja",
    "name": "18-Armed Dancing Nataraja",
    "location": "Badami Cave 1, Karnataka",
    "summary": "In Badami Cave 1, Karnataka (6th C. (Early Chalukyas)), 18-Armed Dancing Nataraja endures as a landmark of Indian heritage—dynamic cosmic dance relief chiseled into red cliff, demonstrating 81 classical Bharatanatyam mudras.",
    "artwork": "/magazine/18-armed-dancing-nataraja-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nataraja",
    "lat": 15.9182,
    "lng": 75.6854,
    "theme": "dravidian-colonnade",
    "era": "6th C. (Early Chalukyas)",
    "circuit": null,
    "culture": []
  },
  "konark-sun-chariot-wheels": {
    "slug": "konark-sun-chariot-wheels",
    "name": "Konark Sun Chariot Wheels",
    "location": "Konark, Odisha",
    "summary": "In Konark, Odisha (1250 AD (Eastern Ganga)), Konark Sun Chariot Wheels endures as a landmark of Indian heritage—24 monumental 10-ft stone wheels functioning as precise sundials with intricate spoke carvings.",
    "artwork": "/magazine/konark-sun-chariot-wheels-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Konark_Sun_Temple",
    "lat": 19.8875,
    "lng": 86.0947,
    "theme": "dravidian-colonnade",
    "era": "1250 AD (Eastern Ganga)",
    "circuit": null,
    "culture": []
  },
  "hoysaleswara-outer-wall-friezes": {
    "slug": "hoysaleswara-outer-wall-friezes",
    "name": "Hoysaleswara Outer Wall Friezes",
    "location": "Halebidu, Karnataka",
    "summary": "In Halebidu, Karnataka (1121 AD (Hoysala Empire)), Hoysaleswara Outer Wall Friezes endures as a landmark of Indian heritage—continuous linear miles of deep soapstone friezes carved with charging elephants, lions, and epics.",
    "artwork": "/magazine/hoysaleswara-outer-wall-friezes-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hoysaleswara_Temple",
    "lat": 13.2132,
    "lng": 75.995,
    "theme": "dravidian-colonnade",
    "era": "1121 AD (Hoysala Empire)",
    "circuit": null,
    "culture": []
  },
  "statue-of-unity": {
    "slug": "statue-of-unity",
    "name": "Statue of Unity",
    "location": "Kevadia, Gujarat",
    "summary": "In Kevadia, Gujarat (2018 (Ram V. Sutar)), Statue of Unity endures as a landmark of Indian heritage—world's tallest statue (182m / 597 ft); colossal bronze-clad modern monument honoring Sardar Patel.",
    "artwork": "/magazine/statue-of-unity-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Statue_of_Unity",
    "lat": 21.838,
    "lng": 73.7191,
    "theme": "dravidian-colonnade",
    "era": "2018 (Ram V. Sutar)",
    "circuit": null,
    "culture": []
  },
  "pataliputra": {
    "slug": "pataliputra",
    "name": "Pataliputra",
    "location": "Patna, Bihar",
    "summary": "In Patna, Bihar (5th C. BCE onwards (Maurya & Gupta)), Pataliputra endures as a landmark of Indian heritage—epicenter of Chandragupta, Ashoka, and Chanakya; ancient Megasthenes capital of the Maurya Empire.",
    "artwork": "/magazine/pataliputra-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Pataliputra",
    "lat": 25.6125,
    "lng": 85.1283,
    "theme": "bundela-stone",
    "era": "5th C. BCE onwards (Maurya & Gupta)",
    "circuit": null,
    "culture": []
  },
  "varanasi-kashi": {
    "slug": "varanasi-kashi",
    "name": "Varanasi (Kashi)",
    "location": "Varanasi, Uttar Pradesh",
    "summary": "In Varanasi, Uttar Pradesh (Continuous antiquity (3,000+ years)), Varanasi (Kashi) endures as a landmark of Indian heritage—the timeless spiritual capital of India; world's oldest living cultural capital on the sacred Ganga.",
    "artwork": "/magazine/varanasi-kashi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kashi_ropeway",
    "lat": 25.3265,
    "lng": 82.9863,
    "theme": "bundela-stone",
    "era": "Continuous antiquity (3,000+ years)",
    "circuit": null,
    "culture": []
  },
  "ujjain-avantika": {
    "slug": "ujjain-avantika",
    "name": "Ujjain (Avantika)",
    "location": "Ujjain, Madhya Pradesh",
    "summary": "In Ujjain, Madhya Pradesh (6th C. BCE onwards (Avanti / Vikramaditya)), Ujjain (Avantika) endures as a landmark of Indian heritage—prime meridian of ancient Indian astronomy; legendary royal court of King Vikramaditya and Kalidasa.",
    "artwork": "/magazine/ujjain-avantika-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ujjain",
    "lat": 23.17,
    "lng": 75.79,
    "theme": "bundela-stone",
    "era": "6th C. BCE onwards (Avanti / Vikramaditya)",
    "circuit": null,
    "culture": []
  },
  "kanchipuram": {
    "slug": "kanchipuram",
    "name": "Kanchipuram",
    "location": "Kanchipuram, Tamil Nadu",
    "summary": "In Kanchipuram, Tamil Nadu (4th–9th C. (Pallava Dynasty)), Kanchipuram endures as a landmark of Indian heritage—\"City of a Thousand Temples\"; intellectual and monastic capital of the South; Kailasanathar Temple.",
    "artwork": "/magazine/kanchipuram-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kanchipuram",
    "lat": 12.832,
    "lng": 79.7037,
    "theme": "bundela-stone",
    "era": "4th–9th C. (Pallava Dynasty)",
    "circuit": null,
    "culture": []
  },
  "thanjavur": {
    "slug": "thanjavur",
    "name": "Thanjavur",
    "location": "Thanjavur, Tamil Nadu",
    "summary": "In Thanjavur, Tamil Nadu (9th–13th C. (Chola Empire)), Thanjavur endures as a landmark of Indian heritage—imperial maritime capital of Rajaraja I and Rajendra I; center of Dravidian architecture and trade.",
    "artwork": "/magazine/thanjavur-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Thanjavur",
    "lat": 10.7869,
    "lng": 79.1378,
    "theme": "bundela-stone",
    "era": "9th–13th C. (Chola Empire)",
    "circuit": null,
    "culture": []
  },
  "hampi-vijayanagara": {
    "slug": "hampi-vijayanagara",
    "name": "Hampi (Vijayanagara)",
    "location": "Bellary, Karnataka",
    "summary": "In Bellary, Karnataka (1336–1565 (Vijayanagara Empire)), Hampi (Vijayanagara) endures as a landmark of Indian heritage—medieval world's second-largest city; sprawling 4,100-hectare boulder-strewn capital on Tungabhadra.",
    "artwork": "/magazine/hampi-vijayanagara-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hampi",
    "lat": 15.3344,
    "lng": 76.4622,
    "theme": "bundela-stone",
    "era": "1336–1565 (Vijayanagara Empire)",
    "circuit": null,
    "culture": []
  },
  "delhi-the-seven-cities": {
    "slug": "delhi-the-seven-cities",
    "name": "Delhi (The Seven Cities)",
    "location": "National Capital Region",
    "summary": "In National Capital Region (1052 AD onwards (Tomar, Sultanate, Mughal)), Delhi (The Seven Cities) endures as a landmark of Indian heritage—imperial throne: Qila Rai Pithora, Mehrauli, Siri, Tughlaqabad, Firozabad, Shahjahanabad, New Delhi.",
    "artwork": "/magazine/delhi-the-seven-cities-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/History_of_Delhi",
    "lat": 28.6139,
    "lng": 77.209,
    "theme": "bundela-stone",
    "era": "1052 AD onwards (Tomar, Sultanate, Mughal)",
    "circuit": null,
    "culture": []
  },
  "agra-akbarabad": {
    "slug": "agra-akbarabad",
    "name": "Agra (Akbarabad)",
    "location": "Agra, Uttar Pradesh",
    "summary": "In Agra, Uttar Pradesh (1504–1648 (Mughal Empire)), Agra (Akbarabad) endures as a landmark of Indian heritage—imperial capital of Babur, Akbar, and Shah Jahan; home of Agra Fort, Taj Mahal, and Yamuna gardens.",
    "artwork": "/magazine/agra-akbarabad-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Agra",
    "lat": 27.18,
    "lng": 78.02,
    "theme": "bundela-stone",
    "era": "1504–1648 (Mughal Empire)",
    "circuit": null,
    "culture": []
  },
  "fatehpur-sikri": {
    "slug": "fatehpur-sikri",
    "name": "Fatehpur Sikri",
    "location": "Agra District, UP",
    "summary": "In Agra District, UP (1571–1585 (Mughal / Akbar)), Fatehpur Sikri endures as a landmark of Indian heritage—akbar's red sandstone planned royal city, showcasing the Diwan-i-Khas, Panch Mahal, and Buland Darwaza.",
    "artwork": "/magazine/fatehpur-sikri-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Fatehpur_Sikri",
    "lat": 27.091,
    "lng": 77.661,
    "theme": "bundela-stone",
    "era": "1571–1585 (Mughal / Akbar)",
    "circuit": null,
    "culture": []
  },
  "murshidabad": {
    "slug": "murshidabad",
    "name": "Murshidabad",
    "location": "Murshidabad, West Bengal",
    "summary": "In Murshidabad, West Bengal (1704–1773 (Nawabs of Bengal)), Murshidabad endures as a landmark of Indian heritage—wealthiest commercial capital of 18th-century Asia; seat of Bengal Nawabs; Hazarduari Palace.",
    "artwork": "/magazine/murshidabad-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Murshidabad",
    "lat": 24.18,
    "lng": 88.27,
    "theme": "bundela-stone",
    "era": "1704–1773 (Nawabs of Bengal)",
    "circuit": null,
    "culture": []
  },
  "kolkata-calcutta": {
    "slug": "kolkata-calcutta",
    "name": "Kolkata (Calcutta)",
    "location": "Kolkata, West Bengal",
    "summary": "In Kolkata, West Bengal (1772–1911 (British Indian Empire)), Kolkata (Calcutta) endures as a landmark of Indian heritage—140-year imperial capital of British India; fountainhead of the Bengal Renaissance along the Hooghly.",
    "artwork": "/magazine/kolkata-calcutta-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kolkata",
    "lat": 22.5675,
    "lng": 88.37,
    "theme": "bundela-stone",
    "era": "1772–1911 (British Indian Empire)",
    "circuit": null,
    "culture": []
  },
  "jaipur": {
    "slug": "jaipur",
    "name": "Jaipur",
    "location": "Jaipur, Rajasthan",
    "summary": "In Jaipur, Rajasthan (1727 (Kachwaha / Sawai Jai Singh II)), Jaipur endures as a landmark of Indian heritage—india's first grid-planned sovereign city; astronomical Jantar Mantar, City Palace, and pink facades.",
    "artwork": "/magazine/jaipur-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jaipur",
    "lat": 26.915,
    "lng": 75.82,
    "theme": "bundela-stone",
    "era": "1727 (Kachwaha / Sawai Jai Singh II)",
    "circuit": null,
    "culture": []
  },
  "mysuru": {
    "slug": "mysuru",
    "name": "Mysuru",
    "location": "Mysuru, Karnataka",
    "summary": "In Mysuru, Karnataka (1399–1947 (Wadiyar Dynasty)), Mysuru endures as a landmark of Indian heritage—cultural and princely capital of the Kingdom of Mysore; world-famous Dasara, sandalwood, and palaces.",
    "artwork": "/magazine/mysuru-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mysore",
    "lat": 12.3086,
    "lng": 76.6531,
    "theme": "bundela-stone",
    "era": "1399–1947 (Wadiyar Dynasty)",
    "circuit": null,
    "culture": []
  },
  "hyderabad": {
    "slug": "hyderabad",
    "name": "Hyderabad",
    "location": "Hyderabad, Telangana",
    "summary": "In Hyderabad, Telangana (1591 (Qutb Shahi & Asaf Jahi Nizams)), Hyderabad endures as a landmark of Indian heritage—diamond-trading capital of the Deccan; iconic Charminar, Chowmahalla Palace, and grand boulevards.",
    "artwork": "/magazine/hyderabad-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hyderabad",
    "lat": 17.3617,
    "lng": 78.4747,
    "theme": "bundela-stone",
    "era": "1591 (Qutb Shahi & Asaf Jahi Nizams)",
    "circuit": null,
    "culture": []
  },
  "shimla": {
    "slug": "shimla",
    "name": "Shimla",
    "location": "Shimla, Himachal Pradesh",
    "summary": "In Shimla, Himachal Pradesh (1864–1947 (British Summer Capital)), Shimla endures as a landmark of Indian heritage—himalayan ridge capital governing one-fifth of humanity during the summer from the Viceregal Lodge.",
    "artwork": "/magazine/shimla-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Shimla",
    "lat": 31.1033,
    "lng": 77.1722,
    "theme": "bundela-stone",
    "era": "1864–1947 (British Summer Capital)",
    "circuit": null,
    "culture": []
  },
  "ladakh-range-pangong-tso": {
    "slug": "ladakh-range-pangong-tso",
    "name": "Ladakh Range & Pangong Tso",
    "location": "Ladakh",
    "summary": "Set along Ladakh (3,500m–5,500m (Trans-Himalayas)), Ladakh Range & Pangong Tso stands apart for its natural majesty: High-altitude cold desert plateau, Khardung La pass (17,582 ft), and crystalline endorheic lakes.",
    "artwork": "/magazine/ladakh-range-pangong-tso-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Pangong_Tso",
    "lat": 33.7179,
    "lng": 78.8968,
    "theme": "alpine",
    "era": "3,500m–5,500m (Trans-Himalayas)",
    "circuit": null,
    "culture": []
  },
  "pir-panjal-valley-of-kashmir": {
    "slug": "pir-panjal-valley-of-kashmir",
    "name": "Pir Panjal & Valley of Kashmir",
    "location": "Jammu & Kashmir",
    "summary": "Set along Jammu & Kashmir (1,600m–4,100m (Lesser Himalayas)), Pir Panjal & Valley of Kashmir stands apart for its natural majesty: Alpine saffron valleys, pine-fringed Gulmarg meadows, and snow-capped passes enclosing Dal Lake.",
    "artwork": "/magazine/pir-panjal-valley-of-kashmir-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Pir_Panjal_Range",
    "lat": 33.8933,
    "lng": 74.4886,
    "theme": "alpine",
    "era": "1,600m–4,100m (Lesser Himalayas)",
    "circuit": null,
    "culture": []
  },
  "nanda-devi-valley-of-flowers": {
    "slug": "nanda-devi-valley-of-flowers",
    "name": "Nanda Devi & Valley of Flowers",
    "location": "Chamoli, Uttarakhand",
    "summary": "Set along Chamoli, Uttarakhand (7,816m (Garhwal Himalayas)), Nanda Devi & Valley of Flowers stands apart for its natural majesty: UNESCO World Heritage biosphere surrounding India's second-highest peak and endemic alpine flower meadows.",
    "artwork": "/magazine/nanda-devi-valley-of-flowers-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nanda_Devi",
    "lat": 30.3758,
    "lng": 79.9708,
    "theme": "alpine",
    "era": "7,816m (Garhwal Himalayas)",
    "circuit": null,
    "culture": []
  },
  "dhauladhar-range-kangra-valley": {
    "slug": "dhauladhar-range-kangra-valley",
    "name": "Dhauladhar Range & Kangra Valley",
    "location": "Himachal Pradesh",
    "summary": "Set along Himachal Pradesh (4,500m–5,200m (Outer Himalayas)), Dhauladhar Range & Kangra Valley stands apart for its natural majesty: Sheer \"White Range\" rising vertically 13,000 ft from pine valleys to jagged granite crests above Dharamshala.",
    "artwork": "/magazine/dhauladhar-range-kangra-valley-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kangra_Valley",
    "lat": 32.0864,
    "lng": 76.2533,
    "theme": "alpine",
    "era": "4,500m–5,200m (Outer Himalayas)",
    "circuit": null,
    "culture": []
  },
  "spiti-valley-kinner-kailash": {
    "slug": "spiti-valley-kinner-kailash",
    "name": "Spiti Valley & Kinner Kailash",
    "location": "Himachal Pradesh",
    "summary": "Set along Himachal Pradesh (3,800m–6,050m (Trans-Himalayas)), Spiti Valley & Kinner Kailash stands apart for its natural majesty: Rugged lunar canyon badlands, high-altitude desert passes, and the sacred circumambulation of Kinner Kailash.",
    "artwork": "/magazine/spiti-valley-kinner-kailash-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kinnaur_district",
    "lat": 32.2461,
    "lng": 78.0349,
    "theme": "alpine",
    "era": "3,800m–6,050m (Trans-Himalayas)",
    "circuit": null,
    "culture": []
  },
  "kanchenjunga-singalila-ridge": {
    "slug": "kanchenjunga-singalila-ridge",
    "name": "Kanchenjunga & Singalila Ridge",
    "location": "Sikkim & West Bengal",
    "summary": "Set along Sikkim & West Bengal (8,586m (Eastern Himalayas)), Kanchenjunga & Singalila Ridge stands apart for its natural majesty: World's 3rd highest peak, ancient rhododendron cloud forests, and Darjeeling's misty tea garden terraces.",
    "artwork": "/magazine/kanchenjunga-singalila-ridge-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kangchenjunga",
    "lat": 27.7025,
    "lng": 88.1467,
    "theme": "alpine",
    "era": "8,586m (Eastern Himalayas)",
    "circuit": null,
    "culture": []
  },
  "aravalli-range-mount-abu": {
    "slug": "aravalli-range-mount-abu",
    "name": "Aravalli Range & Mount Abu",
    "location": "Rajasthan",
    "summary": "Set along Rajasthan (1,722m (Guru Shikhar)), Aravalli Range & Mount Abu stands apart for its natural majesty: Oldest geological fold mountain system on Earth (Proterozoic); granite tors, Nakki Lake, and desert breezes.",
    "artwork": "/magazine/aravalli-range-mount-abu-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Aravalli_Range",
    "lat": 25,
    "lng": 73.5,
    "theme": "alpine",
    "era": "1,722m (Guru Shikhar)",
    "circuit": null,
    "culture": []
  },
  "satpura-vindhya-ranges-pachmarhi": {
    "slug": "satpura-vindhya-ranges-pachmarhi",
    "name": "Satpura & Vindhya Ranges (Pachmarhi)",
    "location": "Madhya Pradesh",
    "summary": "Set along Madhya Pradesh (1,352m (Dhupgarh)), Satpura & Vindhya Ranges (Pachmarhi) stands apart for its natural majesty: Ancient red sandstone plateaus, deep jungle ravines, perennial waterfalls, and prehistoric rock shelters.",
    "artwork": "/magazine/satpura-vindhya-ranges-pachmarhi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Satpura_Range",
    "lat": 21.9833,
    "lng": 74.8667,
    "theme": "alpine",
    "era": "1,352m (Dhupgarh)",
    "circuit": null,
    "culture": []
  },
  "sahyadri-range-western-ghats": {
    "slug": "sahyadri-range-western-ghats",
    "name": "Sahyadri Range (Western Ghats)",
    "location": "Maharashtra",
    "summary": "Set along Maharashtra (1,646m (Kalsubai)), Sahyadri Range (Western Ghats) stands apart for its natural majesty: UNESCO World Heritage basalt trap escarpments, monsoon waterfalls, and cloud-veiled Maratha fortresses.",
    "artwork": "/magazine/sahyadri-range-western-ghats-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Western_Ghats",
    "lat": 10.1697,
    "lng": 77.0611,
    "theme": "alpine",
    "era": "1,646m (Kalsubai)",
    "circuit": null,
    "culture": []
  },
  "nilgiri-hills-blue-mountains": {
    "slug": "nilgiri-hills-blue-mountains",
    "name": "Nilgiri Hills (Blue Mountains)",
    "location": "Tamil Nadu / Kerala",
    "summary": "Set along Tamil Nadu / Kerala (2,637m (Doddabetta)), Nilgiri Hills (Blue Mountains) stands apart for its natural majesty: Shola-grassland mosaic where Ghats converge; wild tea estates, Kurunji blossoms, and heritage steam rail.",
    "artwork": "/magazine/nilgiri-hills-blue-mountains-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nilgiri_Mountains",
    "lat": 11.375,
    "lng": 76.7583,
    "theme": "alpine",
    "era": "2,637m (Doddabetta)",
    "circuit": null,
    "culture": []
  },
  "anamalai-cardamom-hills-munnar": {
    "slug": "anamalai-cardamom-hills-munnar",
    "name": "Anamalai & Cardamom Hills (Munnar)",
    "location": "Kerala / Tamil Nadu",
    "summary": "Set along Kerala / Tamil Nadu (2,695m (Anamudi)), Anamalai & Cardamom Hills (Munnar) stands apart for its natural majesty: Highest peak in South India; undulating emerald tea carpet hills, misty spice ridges, and Nilgiri tahr.",
    "artwork": "/magazine/anamalai-cardamom-hills-munnar-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Anamudi",
    "lat": 10.1692,
    "lng": 77.0607,
    "theme": "alpine",
    "era": "2,695m (Anamudi)",
    "circuit": null,
    "culture": []
  },
  "khasi-jaintia-hills-cherrapunji": {
    "slug": "khasi-jaintia-hills-cherrapunji",
    "name": "Khasi & Jaintia Hills (Cherrapunji)",
    "location": "Meghalaya",
    "summary": "Set along Meghalaya (1,400m–1,900m (Shillong Plateau)), Khasi & Jaintia Hills (Cherrapunji) stands apart for its natural majesty: Wettest region on Earth; plunging limestone cliffs, Nohkalikai Falls, and living bio-engineered root bridges.",
    "artwork": "/magazine/khasi-jaintia-hills-cherrapunji-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Cherrapunji",
    "lat": 25.284,
    "lng": 91.721,
    "theme": "alpine",
    "era": "1,400m–1,900m (Shillong Plateau)",
    "circuit": null,
    "culture": []
  },
  "ziro-valley-mishmi-hills": {
    "slug": "ziro-valley-mishmi-hills",
    "name": "Ziro Valley & Mishmi Hills",
    "location": "Arunachal Pradesh",
    "summary": "Set along Arunachal Pradesh (1,500m–3,500m (Eastern Himalayas)), Ziro Valley & Mishmi Hills stands apart for its natural majesty: Pine-clad UNESCO valley cultivated by the Apatani tribe with sustainable wet-rice aquaculture terraces.",
    "artwork": "/magazine/ziro-valley-mishmi-hills-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ziro",
    "lat": 27.5417,
    "lng": 93.8161,
    "theme": "alpine",
    "era": "1,500m–3,500m (Eastern Himalayas)",
    "circuit": null,
    "culture": []
  },
  "araku-valley-eastern-ghats": {
    "slug": "araku-valley-eastern-ghats",
    "name": "Araku Valley & Eastern Ghats",
    "location": "Andhra Pradesh / Odisha",
    "summary": "Set along Andhra Pradesh / Odisha (1,000m–1,600m (Eastern Ghats)), Araku Valley & Eastern Ghats stands apart for its natural majesty: Dense shade-grown coffee plantations, indigenous tribal weekly shandies, and million-year-old Borra Caves.",
    "artwork": "/magazine/araku-valley-eastern-ghats-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Araku_Valley",
    "lat": 18.3333,
    "lng": 82.8667,
    "theme": "alpine",
    "era": "1,000m–1,600m (Eastern Ghats)",
    "circuit": null,
    "culture": []
  },
  "agasthyamalai-biosphere": {
    "slug": "agasthyamalai-biosphere",
    "name": "Agasthyamalai Biosphere",
    "location": "Kerala / Tamil Nadu",
    "summary": "Set along Kerala / Tamil Nadu (1,868m (Agasthya Peak)), Agasthyamalai Biosphere stands apart for its natural majesty: Sacred conical botanical sanctuary dedicated to Sage Agastya, home to 2,000+ endemic medicinal plants.",
    "artwork": "/magazine/agasthyamalai-biosphere-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Agastya_Mala",
    "lat": 8.6163,
    "lng": 77.2457,
    "theme": "alpine",
    "era": "1,868m (Agasthya Peak)",
    "circuit": null,
    "culture": []
  },
  "radhanagar-beach-beach-no-7": {
    "slug": "radhanagar-beach-beach-no-7",
    "name": "Radhanagar Beach (Beach No. 7)",
    "location": "Havelock Island, Andaman & Nicobar",
    "summary": "Set along Havelock Island, Andaman & Nicobar (Andaman Sea), Radhanagar Beach (Beach No. 7) stands apart for its natural majesty: Ranked among Asia's finest; powder-white coral sands backed by colossal tropical rainforests.",
    "artwork": "/magazine/radhanagar-beach-beach-no-7-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Radhanagar_Beach",
    "lat": 11.982,
    "lng": 92.964,
    "theme": "doric-river",
    "era": "Andaman Sea",
    "circuit": null,
    "culture": []
  },
  "palolem-beach": {
    "slug": "palolem-beach",
    "name": "Palolem Beach",
    "location": "Canacona, South Goa",
    "summary": "Set along Canacona, South Goa (Arabian Sea), Palolem Beach stands apart for its natural majesty: Picture-perfect semi-circular bay enclosed by rocky headlands and leaning coconut groves.",
    "artwork": "/magazine/palolem-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Palolem_Beach",
    "lat": 15.01,
    "lng": 74.0232,
    "theme": "doric-river",
    "era": "Arabian Sea",
    "circuit": null,
    "culture": []
  },
  "anjuna-vagator-beaches": {
    "slug": "anjuna-vagator-beaches",
    "name": "Anjuna & Vagator Beaches",
    "location": "North Goa",
    "summary": "Set along North Goa (Arabian Sea), Anjuna & Vagator Beaches stands apart for its natural majesty: Dramatic red laterite cliffs, crashing turquoise surf, and Chapora Fort overlooking the headland.",
    "artwork": "/magazine/anjuna-vagator-beaches-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Anjuna",
    "lat": 15.5948,
    "lng": 73.7509,
    "theme": "doric-river",
    "era": "Arabian Sea",
    "circuit": null,
    "culture": []
  },
  "om-beach-kudle-beach": {
    "slug": "om-beach-kudle-beach",
    "name": "Om Beach & Kudle Beach",
    "location": "Gokarna, Karnataka",
    "summary": "Set along Gokarna, Karnataka (Arabian Sea), Om Beach & Kudle Beach stands apart for its natural majesty: Sacred shoreline naturally contoured as the Sanskrit \"Om\" symbol, bordered by rugged Sahyadri bluffs.",
    "artwork": "/magazine/om-beach-kudle-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gokarna,_Karnataka",
    "lat": 14.55,
    "lng": 74.3167,
    "theme": "doric-river",
    "era": "Arabian Sea",
    "circuit": null,
    "culture": []
  },
  "marari-beach": {
    "slug": "marari-beach",
    "name": "Marari Beach",
    "location": "Alappuzha, Kerala",
    "summary": "Set along Alappuzha, Kerala (Arabian Sea), Marari Beach stands apart for its natural majesty: Undisturbed Malabar fishing coastline with golden sands, traditional wooden catamarans, and quiet palms.",
    "artwork": "/magazine/marari-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Marari_Beach",
    "lat": 9.6025,
    "lng": 76.2999,
    "theme": "doric-river",
    "era": "Arabian Sea",
    "circuit": null,
    "culture": []
  },
  "varkala-beach-papanasam": {
    "slug": "varkala-beach-papanasam",
    "name": "Varkala Beach (Papanasam)",
    "location": "Varkala, Kerala",
    "summary": "Set along Varkala, Kerala (Arabian Sea), Varkala Beach (Papanasam) stands apart for its natural majesty: Dramatic 80-ft red laterite geological cliff rising sheer from the beach with natural therapeutic springs.",
    "artwork": "/magazine/varkala-beach-papanasam-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Varkala_Beach",
    "lat": 8.7356,
    "lng": 76.7032,
    "theme": "doric-river",
    "era": "Arabian Sea",
    "circuit": null,
    "culture": []
  },
  "kovalam-beach-lighthouse-beach": {
    "slug": "kovalam-beach-lighthouse-beach",
    "name": "Kovalam Beach (Lighthouse Beach)",
    "location": "Thiruvananthapuram, Kerala",
    "summary": "Set along Thiruvananthapuram, Kerala (Arabian Sea), Kovalam Beach (Lighthouse Beach) stands apart for its natural majesty: Iconic curved bay crowned by the 118-ft striped stone Vizhinjam Lighthouse atop a palm-covered promontory.",
    "artwork": "/magazine/kovalam-beach-lighthouse-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kovalam",
    "lat": 8.4004,
    "lng": 76.9787,
    "theme": "doric-river",
    "era": "Arabian Sea",
    "circuit": null,
    "culture": []
  },
  "dhanushkodi-beach-arichal-munai": {
    "slug": "dhanushkodi-beach-arichal-munai",
    "name": "Dhanushkodi Beach & Arichal Munai",
    "location": "Rameswaram, Tamil Nadu",
    "summary": "Set along Rameswaram, Tamil Nadu (Indian Ocean & Bay of Bengal), Dhanushkodi Beach & Arichal Munai stands apart for its natural majesty: Mystical sandspit where two seas meet facing Sri Lanka, framed by the ruins of a submerged ghost town.",
    "artwork": "/magazine/dhanushkodi-beach-arichal-munai-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dhanushkodi",
    "lat": 9.152,
    "lng": 79.4459,
    "theme": "doric-river",
    "era": "Indian Ocean & Bay of Bengal",
    "circuit": null,
    "culture": []
  },
  "marina-beach": {
    "slug": "marina-beach",
    "name": "Marina Beach",
    "location": "Chennai, Tamil Nadu",
    "summary": "Set along Chennai, Tamil Nadu (Bay of Bengal), Marina Beach stands apart for its natural majesty: World's second-longest natural urban beach (13 km); wide sandy promenade and vibrant cultural shoreline.",
    "artwork": "/magazine/marina-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Marina_Beach",
    "lat": 13.0542,
    "lng": 80.2837,
    "theme": "doric-river",
    "era": "Bay of Bengal",
    "circuit": null,
    "culture": []
  },
  "promenade-beach-rock-beach": {
    "slug": "promenade-beach-rock-beach",
    "name": "Promenade Beach (Rock Beach)",
    "location": "Puducherry",
    "summary": "Set along Puducherry (Bay of Bengal), Promenade Beach (Rock Beach) stands apart for its natural majesty: Elegant French colonial seafront boulevard lined with historic statues, sea rocks, and heritage villas.",
    "artwork": "/magazine/promenade-beach-rock-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Promenade_Beach",
    "lat": 11.9325,
    "lng": 79.8358,
    "theme": "doric-river",
    "era": "Bay of Bengal",
    "circuit": null,
    "culture": []
  },
  "puri-golden-beach": {
    "slug": "puri-golden-beach",
    "name": "Puri Golden Beach",
    "location": "Puri, Odisha",
    "summary": "Set along Puri, Odisha (Bay of Bengal), Puri Golden Beach stands apart for its natural majesty: Blue Flag certified sacred pilgrimage shore famed for morning sunrises and monumental sand art installations.",
    "artwork": "/magazine/puri-golden-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Puri_Beach",
    "lat": 19.81,
    "lng": 85.83,
    "theme": "doric-river",
    "era": "Bay of Bengal",
    "circuit": null,
    "culture": []
  },
  "chandipur-beach": {
    "slug": "chandipur-beach",
    "name": "Chandipur Beach",
    "location": "Balasore, Odisha",
    "summary": "Set along Balasore, Odisha (Bay of Bengal), Chandipur Beach stands apart for its natural majesty: Extraordinary \"vanishing sea\" where the tide recedes up to 5 kilometers twice daily, exposing the seabed.",
    "artwork": "/magazine/chandipur-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chandipur,_Odisha",
    "lat": 21.47,
    "lng": 87.02,
    "theme": "doric-river",
    "era": "Bay of Bengal",
    "circuit": null,
    "culture": []
  },
  "mandvi-beach": {
    "slug": "mandvi-beach",
    "name": "Mandvi Beach",
    "location": "Kutch, Gujarat",
    "summary": "Set along Kutch, Gujarat (Gulf of Kutch / Arabian Sea), Mandvi Beach stands apart for its natural majesty: Historic 400-year-old wooden dhow shipbuilding yard and windmill-dotted shoreline beside Vijay Vilas Palace.",
    "artwork": "/magazine/mandvi-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mandvi",
    "lat": 22.8333,
    "lng": 69.3556,
    "theme": "doric-river",
    "era": "Gulf of Kutch / Arabian Sea",
    "circuit": null,
    "culture": []
  },
  "tarkarli-devbagh-beaches": {
    "slug": "tarkarli-devbagh-beaches",
    "name": "Tarkarli & Devbagh Beaches",
    "location": "Sindhudurg, Maharashtra",
    "summary": "Set along Sindhudurg, Maharashtra (Arabian Sea), Tarkarli & Devbagh Beaches stands apart for its natural majesty: Pristine Konkan waters where the Karli River meets the ocean, celebrated for coral reefs and snorkeling.",
    "artwork": "/magazine/tarkarli-devbagh-beaches-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Tarkarli",
    "lat": 16.0565,
    "lng": 73.4688,
    "theme": "doric-river",
    "era": "Arabian Sea",
    "circuit": null,
    "culture": []
  },
  "bangaram-island-beach": {
    "slug": "bangaram-island-beach",
    "name": "Bangaram Island Beach",
    "location": "Lakshadweep Archipelago",
    "summary": "Set along Lakshadweep Archipelago (Laccadive Sea), Bangaram Island Beach stands apart for its natural majesty: Uninhabited teardrop coral atoll surrounded by a shallow turquoise lagoon and bioluminescent night waters.",
    "artwork": "/magazine/bangaram-island-beach-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bangaram_Atoll",
    "lat": 10.941,
    "lng": 72.288,
    "theme": "doric-river",
    "era": "Laccadive Sea",
    "circuit": null,
    "culture": []
  },
  "indian-museum": {
    "slug": "indian-museum",
    "name": "Indian Museum",
    "location": "Kolkata, West Bengal",
    "summary": "In Kolkata, West Bengal (1814 (Ninth oldest in world)), Indian Museum endures as a landmark of Indian heritage—monumental neoclassical colonnade; Bharhut Buddhist rail, Ashoka lion capital, and Egyptian mummies.",
    "artwork": "/magazine/indian-museum-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Indian_Museum",
    "lat": 22.5581,
    "lng": 88.3508,
    "theme": "neoclassical-lake",
    "era": "1814 (Ninth oldest in world)",
    "circuit": null,
    "culture": []
  },
  "national-museum": {
    "slug": "national-museum",
    "name": "National Museum",
    "location": "Janpath, New Delhi",
    "summary": "In Janpath, New Delhi (1949), National Museum endures as a landmark of Indian heritage—flagship repository: 4,500-year-old Mohenjo-daro \"Dancing Girl\", holy Buddha relics, and Mughal miniatures.",
    "artwork": "/magazine/national-museum-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/National_Museum_of_India",
    "lat": 28.6118,
    "lng": 77.2193,
    "theme": "neoclassical-lake",
    "era": "1949",
    "circuit": null,
    "culture": []
  },
  "chhatrapati-shivaji-maharaj-vastu-sangrahalaya": {
    "slug": "chhatrapati-shivaji-maharaj-vastu-sangrahalaya",
    "name": "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya",
    "location": "Mumbai, Maharashtra",
    "summary": "In Mumbai, Maharashtra (1922 (CSMVS, formerly Prince of Wales)), Chhatrapati Shivaji Maharaj Vastu Sangrahalaya endures as a landmark of Indian heritage—george Wittet's Indo-Saracenic palace; 50,000 antiquities, Gandhara Buddhas, and European masters.",
    "artwork": "/magazine/chhatrapati-shivaji-maharaj-vastu-sangrahalaya-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chhatrapati_Shivaji_Maharaj_Vastu_Sangrahalaya",
    "lat": 18.9269,
    "lng": 72.8326,
    "theme": "neoclassical-lake",
    "era": "1922 (CSMVS, formerly Prince of Wales)",
    "circuit": null,
    "culture": []
  },
  "salar-jung-museum": {
    "slug": "salar-jung-museum",
    "name": "Salar Jung Museum",
    "location": "Hyderabad, Telangana",
    "summary": "In Hyderabad, Telangana (1951), Salar Jung Museum endures as a landmark of Indian heritage—world's largest one-man collection; 43,000 art objects including the Veiled Rebecca marble and jade daggers.",
    "artwork": "/magazine/salar-jung-museum-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Salar_Jung_Museum",
    "lat": 17.3714,
    "lng": 78.4803,
    "theme": "neoclassical-lake",
    "era": "1951",
    "circuit": null,
    "culture": []
  },
  "government-museum-national-art-gallery": {
    "slug": "government-museum-national-art-gallery",
    "name": "Government Museum & National Art Gallery",
    "location": "Egmore, Chennai, Tamil Nadu",
    "summary": "In Egmore, Chennai, Tamil Nadu (1851 (Second oldest in India)), Government Museum & National Art Gallery endures as a landmark of Indian heritage—world's finest collection of South Indian Chola bronze sculptures, including the iconic Nataraja.",
    "artwork": "/magazine/government-museum-national-art-gallery-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Government_Museum,_Chennai",
    "lat": 13.0711,
    "lng": 80.2569,
    "theme": "neoclassical-lake",
    "era": "1851 (Second oldest in India)",
    "circuit": null,
    "culture": []
  },
  "victoria-memorial-hall": {
    "slug": "victoria-memorial-hall",
    "name": "Victoria Memorial Hall",
    "location": "Kolkata, West Bengal",
    "summary": "In Kolkata, West Bengal (1921), Victoria Memorial Hall endures as a landmark of Indian heritage—colossal white Makrana marble palace housing royal portrait galleries, Queen Victoria's desk, and Raj art.",
    "artwork": "/magazine/victoria-memorial-hall-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Victoria_Memorial,_Kolkata",
    "lat": 22.5449,
    "lng": 88.3425,
    "theme": "neoclassical-lake",
    "era": "1921",
    "circuit": null,
    "culture": []
  },
  "albert-hall-museum": {
    "slug": "albert-hall-museum",
    "name": "Albert Hall Museum",
    "location": "Jaipur, Rajasthan",
    "summary": "In Jaipur, Rajasthan (1887), Albert Hall Museum endures as a landmark of Indian heritage—exquisite Indo-Saracenic stone facade housing Persian garden carpets, miniature paintings, and royal armor.",
    "artwork": "/magazine/albert-hall-museum-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Albert_Hall_Museum",
    "lat": 26.9118,
    "lng": 75.8195,
    "theme": "neoclassical-lake",
    "era": "1887",
    "circuit": null,
    "culture": []
  },
  "national-gallery-of-modern-art-ngma": {
    "slug": "national-gallery-of-modern-art-ngma",
    "name": "National Gallery of Modern Art (NGMA)",
    "location": "New Delhi / Mumbai / Bengaluru",
    "summary": "In New Delhi / Mumbai / Bengaluru (1954), National Gallery of Modern Art (NGMA) endures as a landmark of Indian heritage—india's premier modern art vault; masterworks by Raja Ravi Varma, Amrita Sher-Gil, Jamini Roy, and Tagore.",
    "artwork": "/magazine/national-gallery-of-modern-art-ngma-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/National_Gallery_of_Modern_Art",
    "lat": 28.6102,
    "lng": 77.2344,
    "theme": "neoclassical-lake",
    "era": "1954",
    "circuit": null,
    "culture": []
  },
  "crafts-museum-national-handicrafts-museum": {
    "slug": "crafts-museum-national-handicrafts-museum",
    "name": "Crafts Museum (National Handicrafts Museum)",
    "location": "Pragati Maidan, New Delhi",
    "summary": "In Pragati Maidan, New Delhi (1956), Crafts Museum (National Handicrafts Museum) endures as a landmark of Indian heritage—open-air living village complex preserving authentic tribal mud huts, temple chariots, and folk textiles.",
    "artwork": "/magazine/crafts-museum-national-handicrafts-museum-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/National_Handicrafts_and_Handlooms_Museum",
    "lat": 28.6129,
    "lng": 77.2422,
    "theme": "neoclassical-lake",
    "era": "1956",
    "circuit": null,
    "culture": []
  },
  "calico-museum-of-textiles": {
    "slug": "calico-museum-of-textiles",
    "name": "Calico Museum of Textiles",
    "location": "Ahmedabad, Gujarat",
    "summary": "In Ahmedabad, Gujarat (1949 (Sarabhai Foundation)), Calico Museum of Textiles endures as a landmark of Indian heritage—world's foremost textile museum; five centuries of Kashmiri pashminas, Pichwai hangings, and royal brocades.",
    "artwork": "/magazine/calico-museum-of-textiles-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Calico_Museum_of_Textiles",
    "lat": 23.0533,
    "lng": 72.5919,
    "theme": "neoclassical-lake",
    "era": "1949 (Sarabhai Foundation)",
    "circuit": null,
    "culture": []
  },
  "national-rail-museum": {
    "slug": "national-rail-museum",
    "name": "National Rail Museum",
    "location": "Chanakyapuri, New Delhi",
    "summary": "In Chanakyapuri, New Delhi (1977), National Rail Museum endures as a landmark of Indian heritage—outdoor heritage yard housing 100+ historic locomotives, the 1855 Fairy Queen, and royal princely saloons.",
    "artwork": "/magazine/national-rail-museum-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/National_Rail_Museum,_New_Delhi",
    "lat": 28.5847,
    "lng": 77.1814,
    "theme": "neoclassical-lake",
    "era": "1977",
    "circuit": null,
    "culture": []
  },
  "city-palace-museum": {
    "slug": "city-palace-museum",
    "name": "City Palace Museum",
    "location": "Udaipur, Rajasthan",
    "summary": "In Udaipur, Rajasthan (1559 onwards (Mewar Kingdom)), City Palace Museum endures as a landmark of Indian heritage—sprawling royal palace overlooking Lake Pichola; Mewar royal armory, silver buggies, and the Crystal Gallery.",
    "artwork": "/magazine/city-palace-museum-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/City_Palace,_Udaipur",
    "lat": 24.5764,
    "lng": 73.6835,
    "theme": "neoclassical-lake",
    "era": "1559 onwards (Mewar Kingdom)",
    "circuit": null,
    "culture": []
  },
  "archaeological-museum-at-sarnath": {
    "slug": "archaeological-museum-at-sarnath",
    "name": "Archaeological Museum at Sarnath",
    "location": "Sarnath, Varanasi, UP",
    "summary": "In Sarnath, Varanasi, UP (1910 (ASI)), Archaeological Museum at Sarnath endures as a landmark of Indian heritage—houses the original 3rd C. BCE Lion Capital of Ashoka (National Emblem of India) and Dharmachakra Buddha.",
    "artwork": "/magazine/archaeological-museum-at-sarnath-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sarnath_Museum",
    "lat": 25.3796,
    "lng": 83.0231,
    "theme": "neoclassical-lake",
    "era": "1910 (ASI)",
    "circuit": null,
    "culture": []
  },
  "dakshinachitra-heritage-museum": {
    "slug": "dakshinachitra-heritage-museum",
    "name": "DakshinaChitra Heritage Museum",
    "location": "Muttukadu, Chennai, Tamil Nadu",
    "summary": "In Muttukadu, Chennai, Tamil Nadu (1996), DakshinaChitra Heritage Museum endures as a landmark of Indian heritage—living cross-cultural open-air museum preserving 18 authentic transplanted heritage houses from South India.",
    "artwork": "/magazine/dakshinachitra-heritage-museum-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/DakshinaChitra",
    "lat": 12.8235,
    "lng": 80.2412,
    "theme": "neoclassical-lake",
    "era": "1996",
    "circuit": null,
    "culture": []
  },
  "pradhanmantri-sangrahalaya": {
    "slug": "pradhanmantri-sangrahalaya",
    "name": "Pradhanmantri Sangrahalaya",
    "location": "Teen Murti Bhavan, New Delhi",
    "summary": "In Teen Murti Bhavan, New Delhi (2022), Pradhanmantri Sangrahalaya endures as a landmark of Indian heritage—interactive state-of-the-art museum documenting the democratic journey and leadership of India's Prime Ministers.",
    "artwork": "/magazine/pradhanmantri-sangrahalaya-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Prime_Ministers%27_Museum_and_Library",
    "lat": 28.6027,
    "lng": 77.1989,
    "theme": "neoclassical-lake",
    "era": "2022",
    "circuit": null,
    "culture": []
  },
  "awadhi-dastarkhwan": {
    "slug": "awadhi-dastarkhwan",
    "name": "Awadhi Dastarkhwan",
    "location": "Lucknow, Uttar Pradesh",
    "summary": "Rooted in Lucknow, Uttar Pradesh, Awadhi Dastarkhwan celebrates the royal art of *dum pukht* (slow steam cooking in sealed handis): Galouti Kebab, Kakori Kebab, Dum Biryani, Sheermal, Shahi Tukda.",
    "artwork": "/magazine/awadhi-dastarkhwan-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Awadhi_cuisine",
    "lat": 26.8467,
    "lng": 80.9462,
    "theme": "maratha-court",
    "era": "The royal art of Dum Pukht (slow steam cooking in sealed handis)",
    "circuit": null,
    "culture": []
  },
  "mughlai-dilli-ki-chaat": {
    "slug": "mughlai-dilli-ki-chaat",
    "name": "Mughlai & Dilli ki Chaat",
    "location": "Old Delhi / Agra",
    "summary": "Rooted in Old Delhi / Agra, Mughlai & Dilli ki Chaat celebrates rich gravies flavored with saffron, kewra, and ground nuts; street chaat: Nihari, Butter Chicken, Seekh Kebab, Bedmi Puri, Chandni Chowk Chaat.",
    "artwork": "/magazine/mughlai-dilli-ki-chaat-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mughlai_cuisine",
    "lat": 28.6506,
    "lng": 77.2303,
    "theme": "maratha-court",
    "era": "Rich gravies flavored with saffron, kewra, and ground nuts; street chaat",
    "circuit": null,
    "culture": []
  },
  "rajasthani-royal-marwari": {
    "slug": "rajasthani-royal-marwari",
    "name": "Rajasthani Royal & Marwari",
    "location": "Jaipur, Jodhpur, Mewar",
    "summary": "Rooted in Jaipur, Jodhpur, Mewar, Rajasthani Royal & Marwari celebrates arid desert endurance cuisine utilizing ghee, yogurt, milk, and dried beans: Dal Baati Churma, Laal Maas, Ker Sangri, Gatte ki Sabzi, Ghevar.",
    "artwork": "/magazine/rajasthani-royal-marwari-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Rajasthani_cuisine",
    "lat": 26.9124,
    "lng": 75.7873,
    "theme": "maratha-court",
    "era": "Arid desert endurance cuisine utilizing ghee, yogurt, milk, and dried beans",
    "circuit": null,
    "culture": []
  },
  "kashmiri-wazwan": {
    "slug": "kashmiri-wazwan",
    "name": "Kashmiri Wazwan",
    "location": "Srinagar, Kashmir",
    "summary": "Rooted in Srinagar, Kashmir, Kashmiri Wazwan celebrates 36-course royal multi-meat feast prepared by master chefs (*vastas*): Rogan Josh, Gushtaba, Rista, Tabak Maaz, Saffron Kahwa.",
    "artwork": "/magazine/kashmiri-wazwan-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Wazwan",
    "lat": 34.0837,
    "lng": 74.7973,
    "theme": "maratha-court",
    "era": "36-course royal multi-meat feast prepared by master chefs (Vastas)",
    "circuit": null,
    "culture": []
  },
  "punjabi-dhaba-tandoor": {
    "slug": "punjabi-dhaba-tandoor",
    "name": "Punjabi Dhaba & Tandoor",
    "location": "Amritsar & Punjab",
    "summary": "Rooted in Amritsar & Punjab, Punjabi Dhaba & Tandoor celebrates clay tandoor roasting, golden butter, rich slow-simmered lentils: Amritsari Kulcha, Makki di Roti & Sarson da Saag, Dal Makhani, Lassi.",
    "artwork": "/magazine/punjabi-dhaba-tandoor-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Punjabi_cuisine",
    "lat": 31.634,
    "lng": 74.8723,
    "theme": "maratha-court",
    "era": "Clay tandoor roasting, golden butter, rich slow-simmered lentils",
    "circuit": null,
    "culture": []
  },
  "bengali-rannaghor": {
    "slug": "bengali-rannaghor",
    "name": "Bengali Rannaghor",
    "location": "Kolkata & West Bengal",
    "summary": "Rooted in Kolkata & West Bengal, Bengali Rannaghor celebrates subtle mastery of mustard oil, five-spice *panch phoron*, and freshwater fish: Shorshe Ilish, Chingri Malai Curry, Kosha Mangsho, Sandesh, Rosogolla.",
    "artwork": "/magazine/bengali-rannaghor-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bengali_cuisine",
    "lat": 22.5726,
    "lng": 88.3639,
    "theme": "maratha-court",
    "era": "Subtle mastery of mustard oil, five-spice Panch Phoron, and freshwater fish",
    "circuit": null,
    "culture": []
  },
  "hyderabadi-shahi-kitchen": {
    "slug": "hyderabadi-shahi-kitchen",
    "name": "Hyderabadi Shahi Kitchen",
    "location": "Hyderabad, Telangana",
    "summary": "Rooted in Hyderabad, Telangana, Hyderabadi Shahi Kitchen celebrates fusion of deccani spice robustness and refined mughal slow-cooking: Kacche Gosht ki Biryani, Hyderabadi Haleem, Mirchi ka Salan, Double ka Meetha.",
    "artwork": "/magazine/hyderabadi-shahi-kitchen-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hyderabadi_cuisine",
    "lat": 17.385,
    "lng": 78.4867,
    "theme": "maratha-court",
    "era": "Fusion of Deccani spice robustness and refined Mughal slow-cooking",
    "circuit": null,
    "culture": []
  },
  "chettinad-spice-kitchen": {
    "slug": "chettinad-spice-kitchen",
    "name": "Chettinad Spice Kitchen",
    "location": "Karaikudi, Tamil Nadu",
    "summary": "Rooted in Karaikudi, Tamil Nadu, Chettinad Spice Kitchen celebrates freshly roasted sun-dried whole spices, *kalpasi* (stone flower), and star anise: Chettinad Pepper Chicken, Kozhambu, Meen Varuval, Idiyappam.",
    "artwork": "/magazine/chettinad-spice-kitchen-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chettinad_cuisine",
    "lat": 10.0731,
    "lng": 78.7732,
    "theme": "maratha-court",
    "era": "Freshly roasted sun-dried whole spices, kalpasi (stone flower), and star anise",
    "circuit": null,
    "culture": []
  },
  "kerala-sadya-malabar-mappila": {
    "slug": "kerala-sadya-malabar-mappila",
    "name": "Kerala Sadya & Malabar Mappila",
    "location": "Malabar & Travancore, Kerala",
    "summary": "Rooted in Malabar & Travancore, Kerala, Kerala Sadya & Malabar Mappila celebrates coconut milk, curry leaves, tellicherry pepper, and coastal seafood: 28-dish Onam Sadya, Malabar Fish Curry, Appam with Stew, Thalassery Biryani.",
    "artwork": "/magazine/kerala-sadya-malabar-mappila-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sadya",
    "lat": 11.2588,
    "lng": 75.7804,
    "theme": "maratha-court",
    "era": "Coconut milk, curry leaves, tellicherry pepper, and coastal seafood",
    "circuit": null,
    "culture": []
  },
  "goan-saraswat-catholic": {
    "slug": "goan-saraswat-catholic",
    "name": "Goan Saraswat & Catholic",
    "location": "Goa",
    "summary": "Rooted in Goa, Goan Saraswat & Catholic celebrates coastal konkan seafood balanced with coconut, red chillies, and toddy vinegar: Goan Fish Curry, Pork Vindaloo, Chicken Xacuti, Prawn Balchão, Bebinca.",
    "artwork": "/magazine/goan-saraswat-catholic-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Goan_cuisine",
    "lat": 15.2993,
    "lng": 74.124,
    "theme": "maratha-court",
    "era": "Coastal Konkan seafood balanced with coconut, red chillies, and toddy vinegar",
    "circuit": null,
    "culture": []
  },
  "gujarati-kathiyawadi-jain": {
    "slug": "gujarati-kathiyawadi-jain",
    "name": "Gujarati Kathiyawadi & Jain",
    "location": "Gujarat",
    "summary": "Rooted in Gujarat, Gujarati Kathiyawadi & Jain celebrates intricate balance of sweet, salty, and sour; pure vegetarian innovation: Gujarati Thali, Undhiyu winter pot, Dhokla, Khandvi, Sev Tameta nu Shaak.",
    "artwork": "/magazine/gujarati-kathiyawadi-jain-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gujarati_cuisine",
    "lat": 23.0225,
    "lng": 72.5714,
    "theme": "maratha-court",
    "era": "Intricate balance of sweet, salty, and sour; pure vegetarian innovation",
    "circuit": null,
    "culture": []
  },
  "maharashtrian-coastal-deshastha": {
    "slug": "maharashtrian-coastal-deshastha",
    "name": "Maharashtrian Coastal & Deshastha",
    "location": "Mumbai, Pune, Konkan",
    "summary": "Rooted in Mumbai, Pune, Konkan, Maharashtrian Coastal & Deshastha celebrates robust coastal coconut spices (*malvani*) and fiery inland *godha masala*: Malvani Prawn Curry, Kolhapuri Mutton Rassa, Vada Pav, Misal Pav, Puran Poli.",
    "artwork": "/magazine/maharashtrian-coastal-deshastha-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Maharashtrian_cuisine",
    "lat": 18.5204,
    "lng": 73.8567,
    "theme": "maratha-court",
    "era": "Robust coastal coconut spices (Malvani) and fiery inland Godha masala",
    "circuit": null,
    "culture": []
  },
  "assamese-north-eastern": {
    "slug": "assamese-north-eastern",
    "name": "Assamese & North-Eastern",
    "location": "Assam, Meghalaya, Nagaland",
    "summary": "Rooted in Assam, Meghalaya, Nagaland, Assamese & North-Eastern celebrates indigenous herbs, fermented bamboo shoots, king chilli (*bhut jolokia*), fish broths: Masor Tenga (sour fish broth), Duck with Ash Gourd, Smoked Pork with Bamboo Shoot.",
    "artwork": "/magazine/assamese-north-eastern-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Assamese_cuisine",
    "lat": 26.1445,
    "lng": 91.7362,
    "theme": "maratha-court",
    "era": "Indigenous herbs, fermented bamboo shoots, king chilli (Bhut Jolokia), fish broths",
    "circuit": null,
    "culture": []
  },
  "udupi-mangalorean-coastal": {
    "slug": "udupi-mangalorean-coastal",
    "name": "Udupi & Mangalorean Coastal",
    "location": "Coastal Karnataka",
    "summary": "Rooted in Coastal Karnataka, Udupi & Mangalorean Coastal celebrates satvik temple vegetarian cooking that invented the modern dosa, plus coastal seafood: Masala Dosa, Mangalorean Ghee Roast, Kori Rotti, Neer Dosa, Patrode.",
    "artwork": "/magazine/udupi-mangalorean-coastal-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Udupi_cuisine",
    "lat": 13.3409,
    "lng": 74.7421,
    "theme": "maratha-court",
    "era": "Satvik temple vegetarian cooking that invented the modern Dosa, plus coastal seafood",
    "circuit": null,
    "culture": []
  },
  "bihari-bhojan": {
    "slug": "bihari-bhojan",
    "name": "Bihari Bhojan",
    "location": "Patna & Mithila, Bihar",
    "summary": "Rooted in Patna & Mithila, Bihar, Bihari Bhojan celebrates earthy fire-roasted gram flour (*sattu*), mustard, and unrefined wood-smoked earthenware: Litti Chokha with smoked brinjal, Sattu Paratha, Champaran Handi Meat, Khaja.",
    "artwork": "/magazine/bihari-bhojan-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bihari_cuisine",
    "lat": 25.5941,
    "lng": 85.1376,
    "theme": "maratha-court",
    "era": "Earthy fire-roasted gram flour (Sattu), mustard, and unrefined wood-smoked earthenware",
    "circuit": null,
    "culture": []
  },
  "yamunotri-temple": {
    "slug": "yamunotri-temple",
    "name": "Yamunotri Temple",
    "location": "Uttarkashi, Uttarakhand",
    "summary": "The western shrine of the Char Dham, a small stone temple beside the steaming Surya Kund where the Yamuna leaves the Bandarpoonch glaciers.",
    "artwork": "/magazine/yamunotri-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Yamunotri_Temple",
    "lat": 30.9986,
    "lng": 78.4603,
    "theme": "alpine",
    "era": "Source of the Yamuna · Garhwal",
    "circuit": "Char Dham",
    "culture": [
      "Pilgrimage: The traditional Char Dham yatra opens here, before Gangotri, Kedarnath, and Badrinath."
    ]
  },
  "gangotri-temple": {
    "slug": "gangotri-temple",
    "name": "Gangotri Temple",
    "location": "Uttarkashi, Uttarakhand",
    "summary": "A white stone shrine on the right bank of the Bhagirathi, built where the river is still a glacial stream below the Bhagirathi peaks.",
    "artwork": "/magazine/gangotri-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gangotri",
    "lat": 30.9944,
    "lng": 78.9398,
    "theme": "alpine",
    "era": "18th C. · Gorkha reconstruction",
    "circuit": "Char Dham",
    "culture": [
      "Pilgrimage: The second halt of the Char Dham, at the source stream of the Ganga."
    ]
  },
  "mallikarjuna-temple-srisailam": {
    "slug": "mallikarjuna-temple-srisailam",
    "name": "Mallikarjuna Temple",
    "location": "Srisailam, Andhra Pradesh",
    "summary": "One of the twelve Jyotirlingas, a Dravidian temple on the Nallamala plateau above the Krishna gorge.",
    "artwork": "/magazine/mallikarjuna-temple-srisailam-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Mallikarjuna_Jyotirlinga",
    "lat": 16.0739,
    "lng": 78.8682,
    "theme": "warm-stone",
    "era": "Medieval · Vijayanagara and earlier",
    "circuit": "Jyotirlingas",
    "culture": []
  },
  "omkareshwar-temple": {
    "slug": "omkareshwar-temple",
    "name": "Omkareshwar Temple",
    "location": "Mandhata Island, Madhya Pradesh",
    "summary": "A Jyotirlinga on the Narmada island of Mandhata, where the river splits and rejoins around the shrine.",
    "artwork": "/magazine/omkareshwar-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Omkareshwar_Temple",
    "lat": 22.2456,
    "lng": 76.151,
    "theme": "riverine",
    "era": "Medieval · Narmada island shrine",
    "circuit": "Jyotirlingas",
    "culture": [
      "Pilgrimage: A halt on the Narmada parikrama."
    ]
  },
  "bhimashankar-temple": {
    "slug": "bhimashankar-temple",
    "name": "Bhimashankar Temple",
    "location": "Pune district, Maharashtra",
    "summary": "A basalt Jyotirlinga in the wet Sahyadri forest, where the Bhima river rises among the western ghats.",
    "artwork": "/magazine/bhimashankar-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bhimashankar_Temple",
    "lat": 19.0719,
    "lng": 73.5356,
    "theme": "mountain-sage",
    "era": "13th C. onward · Sahyadri",
    "circuit": "Jyotirlingas",
    "culture": []
  },
  "baidyanath-temple-deoghar": {
    "slug": "baidyanath-temple-deoghar",
    "name": "Baidyanath Temple",
    "location": "Deoghar, Jharkhand",
    "summary": "The Vaidyanath Jyotirlinga, a tall stone shikhara and its satellite temples standing on the open plain of Deoghar.",
    "artwork": "/magazine/baidyanath-temple-deoghar-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Baidyanath_Temple",
    "lat": 24.4925,
    "lng": 86.7,
    "theme": "warm-stone",
    "era": "Medieval · Shravani mela shrine",
    "circuit": "Jyotirlingas",
    "culture": [
      "Festival: The Shravani mela draws pilgrims walking from Sultanganj with Ganga water."
    ]
  },
  "nageshwar-jyotirlinga": {
    "slug": "nageshwar-jyotirlinga",
    "name": "Nageshwar Jyotirlinga",
    "location": "near Dwarka, Gujarat",
    "summary": "A Jyotirlinga on the flat Saurashtra coast near Dwarka, a stone shikhara above dry coastal scrub rather than a desert or a beach resort.",
    "artwork": "/magazine/nageshwar-jyotirlinga-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nageshvara_Jyotirlinga",
    "lat": 22.335,
    "lng": 69.086,
    "theme": "coastal-bastion",
    "era": "Saurashtra coastal shrine",
    "circuit": "Jyotirlingas",
    "culture": []
  },
  "grishneshwar-temple": {
    "slug": "grishneshwar-temple",
    "name": "Grishneshwar Temple",
    "location": "Ellora, Maharashtra",
    "summary": "The twelfth Jyotirlinga, a compact red-stone temple at the foot of the Ellora basalt cliff.",
    "artwork": "/magazine/grishneshwar-temple-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Grishneshwar",
    "lat": 20.0247,
    "lng": 75.17,
    "theme": "volcanic",
    "era": "18th C. · Ahilyabai reconstruction",
    "circuit": "Jyotirlingas",
    "culture": []
  },
  "kanha-national-park": {
    "slug": "kanha-national-park",
    "name": "Kanha National Park",
    "location": "Mandla & Balaghat, Madhya Pradesh",
    "summary": "Sal forest opening into wide meadows, the ground where the barasingha was brought back from the edge of disappearance.",
    "artwork": "/magazine/kanha-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kanha_National_Park",
    "lat": 22.3344,
    "lng": 80.6114,
    "theme": "mountain-sage",
    "era": "1955 · Sal meadows",
    "circuit": null,
    "culture": []
  },
  "bandhavgarh-national-park": {
    "slug": "bandhavgarh-national-park",
    "name": "Bandhavgarh National Park",
    "location": "Umaria, Madhya Pradesh",
    "summary": "A ruined hill fort on a sandstone cliff, with sal forest filling the valley beneath one of India's densest tiger ranges.",
    "artwork": "/magazine/bandhavgarh-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bandhavgarh_National_Park",
    "lat": 23.7202,
    "lng": 81.0192,
    "theme": "warm-stone",
    "era": "Fort ridge & sal forest",
    "circuit": null,
    "culture": []
  },
  "pench-national-park": {
    "slug": "pench-national-park",
    "name": "Pench National Park",
    "location": "Seoni, Madhya Pradesh & Maharashtra",
    "summary": "Teak forest along the Pench river in the Seoni hills, the woodland Kipling used for the Jungle Book.",
    "artwork": "/magazine/pench-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Pench_National_Park",
    "lat": 21.7672,
    "lng": 79.3086,
    "theme": "mountain-sage",
    "era": "Teak forest of Seoni",
    "circuit": null,
    "culture": [
      "Literature: The Seoni forests here are the setting Rudyard Kipling drew on for The Jungle Book (1894)."
    ]
  },
  "tadoba-national-park": {
    "slug": "tadoba-national-park",
    "name": "Tadoba National Park",
    "location": "Chandrapur, Maharashtra",
    "summary": "Dry teak woodland meeting Tadoba lake, in the tiger forests of Chandrapur.",
    "artwork": "/magazine/tadoba-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Tadoba_Andhari_Tiger_Reserve",
    "lat": 20.2167,
    "lng": 79.3667,
    "theme": "warm-stone",
    "era": "1955 · Chandrapur teak",
    "circuit": null,
    "culture": []
  },
  "periyar-national-park": {
    "slug": "periyar-national-park",
    "name": "Periyar National Park",
    "location": "Thekkady, Kerala",
    "summary": "A Western Ghats reservoir where dead trees stand in the water and elephants come down to the shore.",
    "artwork": "/magazine/periyar-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Periyar_National_Park",
    "lat": 9.4637,
    "lng": 77.2368,
    "theme": "mountain-sage",
    "era": "1895 reservoir · Periyar lake",
    "circuit": null,
    "culture": []
  },
  "keoladeo-national-park": {
    "slug": "keoladeo-national-park",
    "name": "Keoladeo National Park",
    "location": "Bharatpur, Rajasthan",
    "summary": "A shallow wetland of acacia and reeds on the edge of Bharatpur, winter ground for painted storks and migratory waterfowl.",
    "artwork": "/magazine/keoladeo-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Keoladeo_National_Park",
    "lat": 27.1593,
    "lng": 77.5222,
    "theme": "riverine",
    "era": "UNESCO wetland",
    "circuit": null,
    "culture": [
      "Literature: A central site in the bird writing of Salim Ali."
    ]
  },
  "bandipur-national-park": {
    "slug": "bandipur-national-park",
    "name": "Bandipur National Park",
    "location": "Chamarajanagar, Karnataka",
    "summary": "Dry deciduous forest above the Moyar valley, with the Nilgiri ridge closing the southern horizon.",
    "artwork": "/magazine/bandipur-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bandipur_National_Park",
    "lat": 11.6664,
    "lng": 76.6294,
    "theme": "mountain-sage",
    "era": "1974 · Nilgiri Biosphere",
    "circuit": null,
    "culture": []
  },
  "nagarhole-national-park": {
    "slug": "nagarhole-national-park",
    "name": "Nagarhole National Park",
    "location": "Kodagu & Mysuru, Karnataka",
    "summary": "Forest coming down to the Kabini reservoir, the western reach of the same Nilgiri woodland as Bandipur.",
    "artwork": "/magazine/nagarhole-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nagarhole_National_Park",
    "lat": 12.0434,
    "lng": 76.1543,
    "theme": "mountain-sage",
    "era": "Kabini backwaters",
    "circuit": null,
    "culture": []
  },
  "jim-corbett": {
    "slug": "jim-corbett",
    "name": "Jim Corbett National Park",
    "location": "Nainital, Uttarakhand",
    "summary": "India's oldest national park, founded in 1936 among the Shivalik foothills, where dense sal forests, the Ramganga river, and grassland meadows shelter the Bengal tiger.",
    "artwork": "/magazine/jim-corbett-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jim_Corbett_National_Park",
    "lat": 29.53,
    "lng": 78.7747,
    "theme": "mountain-sage",
    "era": "1936 · Shivalik Sal Wilderness",
    "circuit": null,
    "culture": [
      "Literature: Named for Jim Corbett, whose Man-Eaters of Kumaon (1944) remains a classic of Indian wildlife writing."
    ]
  },
  "kaziranga": {
    "slug": "kaziranga",
    "name": "Kaziranga National Park",
    "location": "Golaghat, Assam",
    "summary": "Sprawled along the floodplains of the Brahmaputra River, this world heritage wetland supports two-thirds of the planet's great one-horned rhinoceros population.",
    "artwork": "/magazine/kaziranga-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kaziranga_National_Park",
    "lat": 26.5775,
    "lng": 93.1711,
    "theme": "riverine",
    "era": "UNESCO · Alluvial Grasslands",
    "circuit": null,
    "culture": [
      "Documentaries: A flagship subject of BBC and National Geographic films on the one-horned rhinoceros."
    ]
  },
  "ranthambore": {
    "slug": "ranthambore",
    "name": "Ranthambore National Park",
    "location": "Sawai Madhopur, Rajasthan",
    "summary": "Where Rajasthan's historic 10th-century hill citadel and ancient chhatris overlook lakes and dry deciduous scrub where royal Bengal tigers roam.",
    "artwork": "/magazine/ranthambore-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ranthambore_National_Park",
    "lat": 26.0173,
    "lng": 76.5026,
    "theme": "warm-stone",
    "era": "10th C. Fort & Dry Scarp",
    "circuit": null,
    "culture": []
  },
  "gir-national-park": {
    "slug": "gir-national-park",
    "name": "Gir National Park",
    "location": "Junagadh, Gujarat",
    "summary": "The sole remaining natural habitat of the Asiatic lion on Earth, encompassing rugged rocky ridges, dry deciduous teak forests, and perennial rivers.",
    "artwork": "/magazine/gir-national-park-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gir_National_Park",
    "lat": 21.1242,
    "lng": 70.8242,
    "theme": "desert-gold",
    "era": "Dry Teak Forest Biome",
    "circuit": null,
    "culture": []
  },
  "sundarbans": {
    "slug": "sundarbans",
    "name": "Sundarbans National Park",
    "location": "South 24 Parganas, West Bengal",
    "summary": "The world's largest mangrove forest delta, woven with tidal waterways where swimming Bengal tigers, saltwater crocodiles, and Gangetic dolphins thrive.",
    "artwork": "/magazine/sundarbans-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sundarbans_National_Park",
    "lat": 21.9497,
    "lng": 89.1833,
    "theme": "oceanic",
    "era": "UNESCO Tidal Delta",
    "circuit": null,
    "culture": [
      "Literature: The mangrove delta is the setting of Amitav Ghosh's novel The Hungry Tide (2004)."
    ]
  },
  "dal-lake": {
    "slug": "dal-lake",
    "name": "Dal Lake & Nigeen Lake",
    "location": "Srinagar, Jammu & Kashmir",
    "summary": "The jewel of Kashmir, renowned for its floating vegetable gardens, cedarwood houseboats with carved pinjrakari lattice, and serene shikara routes.",
    "artwork": "/magazine/dal-lake-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dal_Lake",
    "lat": 34.1136,
    "lng": 74.8697,
    "theme": "alpine",
    "era": "Alpine Freshwater Basin",
    "circuit": null,
    "culture": [
      "Song: A classic houseboat setting in Kashmir Ki Kali (1964) and many Hindi film songs of the 1960s.",
      "Film: Featured in Mission Kashmir (2000) and Haider (2014)."
    ]
  },
  "pangong-tso": {
    "slug": "pangong-tso",
    "name": "Pangong Tso",
    "location": "Leh, Ladakh",
    "summary": "Stretching 134 kilometers across the high Tibetan plateau, this saline lake shifts through iridescent tones of cobalt and turquoise against barren snow peaks.",
    "artwork": "/magazine/pangong-tso-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Pangong_Tso",
    "lat": 33.7595,
    "lng": 78.6674,
    "theme": "alpine",
    "era": "14,270 ft Endorheic Basin",
    "circuit": null,
    "culture": [
      "Film: The lake is the final setting of 3 Idiots (2009).",
      "Film: Also seen in Jab Tak Hai Jaan (2012)."
    ]
  },
  "vembanad-lake": {
    "slug": "vembanad-lake",
    "name": "Vembanad Backwaters",
    "location": "Alappuzha & Kottayam, Kerala",
    "summary": "India's longest lake, forming the serene heart of the Kerala backwaters where thatched kettuvallam houseboats glide through palm-fringed canals.",
    "artwork": "/magazine/vembanad-lake-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Vembanad",
    "lat": 9.5962,
    "lng": 76.3986,
    "theme": "riverine",
    "era": "Tropical Estuarine Lagoon",
    "circuit": null,
    "culture": []
  },
  "loktak-lake": {
    "slug": "loktak-lake",
    "name": "Loktak Lake",
    "location": "Bishnupur, Manipur",
    "summary": "The world's only floating lake, distinguished by circular floating biomass islands known as phumdis and Keibul Lamjao, home of the endangered Sangai deer.",
    "artwork": "/magazine/loktak-lake-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Loktak_Lake",
    "lat": 24.55,
    "lng": 93.8,
    "theme": "riverine",
    "era": "Floating Phumdis Wetland",
    "circuit": null,
    "culture": []
  },
  "chilika-lake": {
    "slug": "chilika-lake",
    "name": "Chilika Lake",
    "location": "Puri & Ganjam, Odisha",
    "summary": "Asia's largest brackish lagoon, sheltering endangered Irrawaddy dolphins and hosting over a million migratory birds each winter across its islands.",
    "artwork": "/magazine/chilika-lake-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chilika_Lake",
    "lat": 19.7167,
    "lng": 85.3167,
    "theme": "oceanic",
    "era": "Asia's Largest Coastal Lagoon",
    "circuit": null,
    "culture": [
      "Literature: A celebrated subject of Odia poetry and nature writing."
    ]
  },
  "jog-falls": {
    "slug": "jog-falls",
    "name": "Jog Falls (Gersoppa)",
    "location": "Shivamogga, Karnataka",
    "summary": "India's second highest plunge waterfall, where the Sharavathi River drops 830 feet in four distinct torrents: Raja, Roarer, Rocket, and Rani.",
    "artwork": "/magazine/jog-falls-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Jog_Falls",
    "lat": 14.2283,
    "lng": 74.8122,
    "theme": "oceanic",
    "era": "Sharavathi River Canyon",
    "circuit": null,
    "culture": []
  },
  "dudhsagar-falls": {
    "slug": "dudhsagar-falls",
    "name": "Dudhsagar Falls",
    "location": "Sanguem, Goa",
    "summary": "A four-tiered 1,017-foot 'Sea of Milk' cascade plunging through dense tropical rainforest, dramatically crossed by a stone railway viaduct.",
    "artwork": "/magazine/dudhsagar-falls-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dudhsagar_Falls",
    "lat": 15.3144,
    "lng": 74.3144,
    "theme": "sahyadri-monsoon",
    "era": "Western Ghats Scarp",
    "circuit": null,
    "culture": [
      "Film: The falls and railway viaduct appear in Chennai Express (2013)."
    ]
  },
  "nohkalikai-falls": {
    "slug": "nohkalikai-falls",
    "name": "Nohkalikai Falls",
    "location": "Cherrapunji, Meghalaya",
    "summary": "India's tallest plunge waterfall at 1,115 feet, leaping from misty green cliff edges into a deep turquoise waterhole at the foot of the Khasi Hills.",
    "artwork": "/magazine/nohkalikai-falls-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nohkalikai_Falls",
    "lat": 25.2758,
    "lng": 91.6853,
    "theme": "mountain-sage",
    "era": "Khasi Hills Rain Plateau",
    "circuit": null,
    "culture": []
  },
  "chitrakote-falls": {
    "slug": "chitrakote-falls",
    "name": "Chitrakote Falls",
    "location": "Bastar, Chhattisgarh",
    "summary": "Known as the Niagara of India, this nearly 1,000-foot-wide horseshoe cataract roars across red laterite cliffs on the Indravati River.",
    "artwork": "/magazine/chitrakote-falls-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Chitrakote_Falls",
    "lat": 19.2017,
    "lng": 81.7017,
    "theme": "riverine",
    "era": "Indravati River Horseshoe Gorge",
    "circuit": null,
    "culture": []
  },
  "gandikota-canyon": {
    "slug": "gandikota-canyon",
    "name": "Gandikota Canyon",
    "location": "Kadapa, Andhra Pradesh",
    "summary": "The Grand Canyon of India, carved through steep layered red sandstone cliffs by the Pennar River, crowned by an ancient 12th-century stone fortress.",
    "artwork": "/magazine/gandikota-canyon-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gandikota",
    "lat": 14.8153,
    "lng": 78.2867,
    "theme": "warm-stone",
    "era": "Pennar River Gorge & 12th C. Fort",
    "circuit": null,
    "culture": []
  },
  "great-rann-of-kutch": {
    "slug": "great-rann-of-kutch",
    "name": "Great Rann of Kutch",
    "location": "Kutch, Gujarat",
    "summary": "A 7,500 square kilometer salt flat stretching to the horizon, glittering pure white under full-moon skies and rich with vibrant Kutchi embroidery traditions.",
    "artwork": "/magazine/great-rann-of-kutch-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Rann_of_Kutch",
    "lat": 23.8333,
    "lng": 70,
    "theme": "white",
    "era": "White Salt Desert Basin",
    "circuit": null,
    "culture": [
      "Film & tourism: Popularised nationwide by the Rann Utsav and Gujarat tourism campaigns; seen in Goliyon Ki Raasleela Ram-Leela (2013)."
    ]
  },
  "sam-sand-dunes": {
    "slug": "sam-sand-dunes",
    "name": "Sam Sand Dunes",
    "location": "Jaisalmer, Rajasthan",
    "summary": "Soaring 30-meter high golden sand dunes in the deep Thar Desert, sculptured continuously by desert winds into hypnotic rippling wind patterns.",
    "artwork": "/magazine/sam-sand-dunes-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Thar_Desert",
    "lat": 26.8333,
    "lng": 70.5,
    "theme": "golden-sand",
    "era": "Thar Desert Barchan Erg",
    "circuit": null,
    "culture": [
      "Film: The Thar dunes around Jaisalmer are a staple backdrop in Hindi desert song sequences."
    ]
  },
  "hunder-sand-dunes": {
    "slug": "hunder-sand-dunes",
    "name": "Hunder Sand Dunes",
    "location": "Nubra Valley, Ladakh",
    "summary": "A surreal high-altitude cold sand dune expanse along the Shyok River framed by snowcapped Karakoram peaks, inhabited by double-humped Bactrian camels.",
    "artwork": "/magazine/hunder-sand-dunes-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Hunder",
    "lat": 34.5775,
    "lng": 77.4683,
    "theme": "alpine",
    "era": "10,000 ft Cold Desert Erg",
    "circuit": null,
    "culture": []
  },
  "little-rann-of-kutch": {
    "slug": "little-rann-of-kutch",
    "name": "Little Rann of Kutch",
    "location": "Surendranagar, Gujarat",
    "summary": "A vast cracked-mud and salt marsh wilderness that provides the last global sanctuary for the endangered Indian wild ass, known locally as the Khur.",
    "artwork": "/magazine/little-rann-of-kutch-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Little_Rann_of_Kutch",
    "lat": 23.3,
    "lng": 71.3,
    "theme": "warm-stone",
    "era": "Salt Marsh & Wildlife Sanctuary",
    "circuit": null,
    "culture": []
  },
  "spiti-cold-desert": {
    "slug": "spiti-cold-desert",
    "name": "Spiti Cold Desert Plateau",
    "location": "Spiti Valley, Himachal Pradesh",
    "summary": "Stark windswept moonscapes perched above 12,000 feet, punctuated by ancient mud-brick monasteries, fossil beds, and crystalline high-altitude streams.",
    "artwork": "/magazine/spiti-cold-desert-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Spiti_Valley",
    "lat": 32.2461,
    "lng": 78.0349,
    "theme": "mountain-sage",
    "era": "Trans-Himalayan Rain Shadow",
    "circuit": null,
    "culture": []
  },
  "swaraj-dweep": {
    "slug": "swaraj-dweep",
    "name": "Swaraj Dweep (Havelock)",
    "location": "Andaman & Nicobar Islands",
    "summary": "Home to the world-famous Radhanagar Beach, ancient mahua trees, powdery white sands, and rich coral reefs teeming with marine life.",
    "artwork": "/magazine/swaraj-dweep-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Havelock_Island",
    "lat": 11.9761,
    "lng": 92.9875,
    "theme": "oceanic",
    "era": "Andaman Sea Archipelago",
    "circuit": null,
    "culture": [
      "Film & tourism: Radhanagar Beach on this island is regularly ranked among Asia's best beaches in travel media."
    ]
  },
  "ross-island": {
    "slug": "ross-island",
    "name": "Ross Island (Netaji Subhash Bose Dweep)",
    "location": "Port Blair, Andaman",
    "summary": "The evocative ruins of the 19th-century British administrative headquarters, now overgrown by the massive aerial roots of creeping banyan trees.",
    "artwork": "/magazine/ross-island-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ross_Island_(South_Andaman)",
    "lat": 11.6739,
    "lng": 92.7631,
    "theme": "ruins-mystic",
    "era": "Colonial Penal Settlement",
    "circuit": null,
    "culture": []
  },
  "bangaram-island": {
    "slug": "bangaram-island",
    "name": "Bangaram Atoll",
    "location": "Lakshadweep Archipelago",
    "summary": "A pristine teardrop-shaped coral atoll surrounded by a shallow turquoise lagoon, phosphorescent night plankton, and uninhabited palm islets.",
    "artwork": "/magazine/bangaram-island-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bangaram_Atoll",
    "lat": 10.9417,
    "lng": 72.2906,
    "theme": "oceanic",
    "era": "Coral Atoll & Lagoon",
    "circuit": null,
    "culture": []
  },
  "majuli-island": {
    "slug": "majuli-island",
    "name": "Majuli Island",
    "location": "Brahmaputra River, Assam",
    "summary": "The world's largest inhabited river island, nurtured by the mighty Brahmaputra and celebrated as the cultural seat of Assamese Neo-Vaishnavite Satras.",
    "artwork": "/magazine/majuli-island-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Majuli",
    "lat": 26.95,
    "lng": 94.1667,
    "theme": "riverine",
    "era": "Riverine Neo-Vaishnavite Hub",
    "circuit": null,
    "culture": [
      "Music & culture: The island's sattra culture is central to Assamese music and theatre traditions."
    ]
  },
  "barren-island": {
    "slug": "barren-island",
    "name": "Barren Island Volcano",
    "location": "Andaman Sea",
    "summary": "South Asia's only active volcano, rising dramatically from the depths of the Andaman Sea as a steep black basalt cone amid cobalt waters.",
    "artwork": "/magazine/barren-island-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Barren_Island_(Andaman_Islands)",
    "lat": 12.278,
    "lng": 93.858,
    "theme": "volcanic",
    "era": "Active Oceanic Volcano",
    "circuit": null,
    "culture": []
  },
  "sanchi-stupa": {
    "slug": "sanchi-stupa",
    "name": "The Great Stupa at Sanchi",
    "location": "Raisen, Madhya Pradesh",
    "summary": "The oldest stone structure in India, commissioned by Emperor Ashoka, crowned by a stone parasol and enclosed by four intricately carved Torana gateways.",
    "artwork": "/magazine/sanchi-stupa-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Sanchi",
    "lat": 23.4794,
    "lng": 77.7397,
    "theme": "warm-stone",
    "era": "3rd C. BCE · Emperor Ashoka",
    "circuit": null,
    "culture": [
      "Popular image: The torana gateway appears on the Indian 200-rupee note."
    ]
  },
  "dhamek-stupa": {
    "slug": "dhamek-stupa",
    "name": "Dhamek Stupa",
    "location": "Sarnath, Varanasi, UP",
    "summary": "A massive 143-foot cylindrical stone stupa marking the deer park at Sarnath where Lord Buddha preached his first sermon after attaining enlightenment.",
    "artwork": "/magazine/dhamek-stupa-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dhamekh_Stupa",
    "lat": 25.3811,
    "lng": 83.0244,
    "theme": "warm-stone",
    "era": "500 CE · Gupta Empire",
    "circuit": null,
    "culture": []
  },
  "kesariya-stupa": {
    "slug": "kesariya-stupa",
    "name": "Kesariya Stupa",
    "location": "East Champaran, Bihar",
    "summary": "The tallest ancient Buddhist stupa in the world, rising 104 feet with a circular terraced circumference of nearly 1,400 feet in rural Bihar.",
    "artwork": "/magazine/kesariya-stupa-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kesariya_stupa",
    "lat": 26.3533,
    "lng": 84.8697,
    "theme": "warm-stone",
    "era": "c. 200–750 CE · Pala / Licchavi",
    "circuit": null,
    "culture": []
  },
  "amaravati-stupa": {
    "slug": "amaravati-stupa",
    "name": "Amaravati Mahachaitya",
    "location": "Guntur, Andhra Pradesh",
    "summary": "The crowning masterpiece of early southern Buddhist plastic art, historically encircled by a sculpted limestone railing illustrating Jataka legends.",
    "artwork": "/magazine/amaravati-stupa-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Amaravati_stupa",
    "lat": 16.5742,
    "lng": 80.3586,
    "theme": "granite-gold",
    "era": "3rd C. BCE · Satavahana",
    "circuit": null,
    "culture": []
  },
  "shanti-stupa-leh": {
    "slug": "shanti-stupa-leh",
    "name": "Shanti Stupa",
    "location": "Leh, Ladakh",
    "summary": "A gleaming white-domed peace pagoda perched at 11,841 feet, holding sacred relics of the Buddha consecrated by the 14th Dalai Lama.",
    "artwork": "/magazine/shanti-stupa-leh-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Shanti_Stupa,_Ladakh",
    "lat": 34.1678,
    "lng": 77.5847,
    "theme": "alpine",
    "era": "1991 AD · Bhikshu Gyomyo Nakamura",
    "circuit": null,
    "culture": []
  },
  "ajmer-sharif": {
    "slug": "ajmer-sharif",
    "name": "Dargah Ajmer Sharif",
    "location": "Ajmer, Rajasthan",
    "summary": "The spiritual heart of Chishti Sufism in India, featuring a golden dome, Buland Darwaza, and massive degh cauldrons cooking food for thousands.",
    "artwork": "/magazine/ajmer-sharif-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ajmer_Sharif_Dargah",
    "lat": 26.4561,
    "lng": 74.6281,
    "theme": "warm-stone",
    "era": "13th C. · Khwaja Moinuddin Chishti",
    "circuit": null,
    "culture": [
      "Song: \"Khwaja Mere Khwaja\" from Jodhaa Akbar (2008) was picturised on this dargah tradition.",
      "Film: A pilgrimage setting in numerous Hindi films and devotional albums."
    ]
  },
  "nizamuddin-dargah": {
    "slug": "nizamuddin-dargah",
    "name": "Hazrat Nizamuddin Dargah",
    "location": "New Delhi",
    "summary": "A timeless courtyard in central Delhi where qawwali singing echoes each Thursday night around the marble tombs of Nizamuddin and poet Amir Khusro.",
    "artwork": "/magazine/nizamuddin-dargah-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nizamuddin_Dargah",
    "lat": 28.5919,
    "lng": 77.2417,
    "theme": "red",
    "era": "14th C. · Hazrat Nizamuddin Auliya",
    "circuit": null,
    "culture": [
      "Song: The dargah courtyard appears in \"Kun Faya Kun\" from Rockstar (2011).",
      "Music: Its Thursday qawwali evenings are a celebrated part of Delhi's Sufi music culture."
    ]
  },
  "haji-ali-dargah": {
    "slug": "haji-ali-dargah",
    "name": "Haji Ali Dargah",
    "location": "Worli Coast, Mumbai",
    "summary": "Resting on an offshore basalt islet in the Arabian Sea, this white marble shrine is reached by a narrow 500-yard causeway submerged during high tide.",
    "artwork": "/magazine/haji-ali-dargah-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Haji_Ali_Dargah",
    "lat": 18.9772,
    "lng": 72.8089,
    "theme": "oceanic",
    "era": "1431 AD · Indo-Islamic Seaside Tomb",
    "circuit": null,
    "culture": [
      "Film: The shrine and causeway appear in the climax of Fiza (2000).",
      "Song: The qawwali \"Piya Haji Ali\" from Fiza made the shrine a household image."
    ]
  },
  "charar-e-sharief": {
    "slug": "charar-e-sharief",
    "name": "Charar-e-Sharief",
    "location": "Budgam, Jammu & Kashmir",
    "summary": "The venerated shrine of Nund Rishi, the founder of Kashmir's indigenous Rishi Sufi order who advocated universal love and ecological compassion.",
    "artwork": "/magazine/charar-e-sharief-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Charar-i-Sharief",
    "lat": 33.8647,
    "lng": 74.7672,
    "theme": "alpine",
    "era": "15th C. · Sheikh Noor-ud-Din Wali",
    "circuit": null,
    "culture": []
  },
  "khwaja-bande-nawaz": {
    "slug": "khwaja-bande-nawaz",
    "name": "Khwaja Bande Nawaz Dargah",
    "location": "Kalaburagi, Karnataka",
    "summary": "A magnificent Deccani Bahmani-era domed sanctuary celebrated for its rich library of Persian manuscripts and grand multi-faith annual Urs.",
    "artwork": "/magazine/khwaja-bande-nawaz-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bande_Nawaz",
    "lat": 17.3297,
    "lng": 76.8344,
    "theme": "granite-gold",
    "era": "1422 AD · Bahmani Deccani Style",
    "circuit": null,
    "culture": []
  },
  "palitana-shatrunjaya": {
    "slug": "palitana-shatrunjaya",
    "name": "Shatrunjaya Hill (Palitana)",
    "location": "Bhavnagar, Gujarat",
    "summary": "The world's largest temple cluster, where 863 intricately carved marble shrines crown twin mountain ridges rising high above the Shetrunji River.",
    "artwork": "/magazine/palitana-shatrunjaya-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Palitana_temples",
    "lat": 21.5033,
    "lng": 71.8219,
    "theme": "white",
    "era": "11th C. onwards · 863 Marble Temples",
    "circuit": null,
    "culture": []
  },
  "shravanabelagola-gommateshwara": {
    "slug": "shravanabelagola-gommateshwara",
    "name": "Gommateshwara (Shravanabelagola)",
    "location": "Hassan, Karnataka",
    "summary": "A 57-foot monolithic granite colossus carved atop Vindhyagiri Hill, honored every 12 years with the sacred Mahamastakabhisheka anointing ritual.",
    "artwork": "/magazine/shravanabelagola-gommateshwara-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Gommateshwara_statue",
    "lat": 12.8572,
    "lng": 76.4864,
    "theme": "granite-gold",
    "era": "981 AD · Western Ganga Dynasty",
    "circuit": null,
    "culture": [
      "Broadcast: The Mahamastakabhisheka anointing, held every 12 years, is televised across India."
    ]
  },
  "shikharji-parasnath": {
    "slug": "shikharji-parasnath",
    "name": "Shikharji (Parasnath Hill)",
    "location": "Giridih, Jharkhand",
    "summary": "The King of Jain pilgrimages, crowned by sacred shrines atop Jharkhand's highest peak where twenty of the twenty-four Tirthankaras attained liberation.",
    "artwork": "/magazine/shikharji-parasnath-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Shikharji",
    "lat": 23.9628,
    "lng": 86.1367,
    "theme": "mountain-sage",
    "era": "Ancient · 20 Tirthankaras Moksha",
    "circuit": null,
    "culture": []
  },
  "girnar-jain-temples": {
    "slug": "girnar-jain-temples",
    "name": "Girnar Jain Temples",
    "location": "Junagadh, Gujarat",
    "summary": "A fortified stone citadel of ancient Jain shrines reached by thousands of stone mountain stairs, housing the revered black granite idol of Lord Neminatha.",
    "artwork": "/magazine/girnar-jain-temples-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Girnar_Jain_temples",
    "lat": 21.5275,
    "lng": 70.5317,
    "theme": "warm-stone",
    "era": "1128 AD · Solanki Architecture",
    "circuit": null,
    "culture": [
      "Festival: The Girnar climb is central to Jain pilgrimage coverage in Gujarat media."
    ]
  },
  "ranakpur-chaumukha": {
    "slug": "ranakpur-chaumukha",
    "name": "Ranakpur Jain Temple",
    "location": "Pali, Rajasthan",
    "summary": "A three-storey white marble wonder nestled in the Aravalli hills, sustained by 1,444 uniquely carved pillars where no two carvings are alike.",
    "artwork": "/magazine/ranakpur-chaumukha-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ranakpur_Jain_temple",
    "lat": 25.1158,
    "lng": 73.4739,
    "theme": "white",
    "era": "1439 AD · Mewar Kingdom",
    "circuit": null,
    "culture": [
      "Popular image: The 1,444-pillar hall is a fixture of Indian architecture documentaries."
    ]
  },
  "dashashwamedh-ghat": {
    "slug": "dashashwamedh-ghat",
    "name": "Dashashwamedh Ghat",
    "location": "Varanasi, Uttar Pradesh",
    "summary": "The grandest riverfront along the Ganga, where priests perform the legendary choreographed evening Ganga Aarti using blazing multi-tiered brass lamps.",
    "artwork": "/magazine/dashashwamedh-ghat-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dashashwamedh_Ghat",
    "lat": 25.3086,
    "lng": 83.0103,
    "theme": "riverine",
    "era": "Ancient · Peshwa Balaji Baji Rao",
    "circuit": null,
    "culture": [
      "Film & broadcast: The evening Ganga Aarti here is a set-piece in countless Varanasi films, series and travel broadcasts."
    ]
  },
  "manikarnika-ghat": {
    "slug": "manikarnika-ghat",
    "name": "Manikarnika Ghat",
    "location": "Varanasi, Uttar Pradesh",
    "summary": "The primary sacred cremation ghat of Kashi, where the holy funeral fire has burned unbroken for thousands of years offering ultimate moksha.",
    "artwork": "/magazine/manikarnika-ghat-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Manikarnika_Ghat",
    "lat": 25.3108,
    "lng": 83.0142,
    "theme": "warm-stone",
    "era": "Three Millennia Continuous Fire",
    "circuit": null,
    "culture": [
      "Film: A central Varanasi location in Masaan (2015).",
      "Literature: A recurring setting in modern Hindi literature about Varanasi."
    ]
  },
  "har-ki-pauri": {
    "slug": "har-ki-pauri",
    "name": "Har Ki Pauri",
    "location": "Haridwar, Uttarakhand",
    "summary": "Where the swift green waters of the young Ganga enter the northern plains, illuminated each dusk by thousands of golden floating marigold diyas.",
    "artwork": "/magazine/har-ki-pauri-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Har_Ki_Pauri",
    "lat": 29.9567,
    "lng": 78.1706,
    "theme": "alpine",
    "era": "Brahmakund · King Vikramaditya",
    "circuit": null,
    "culture": [
      "Broadcast: The Haridwar Ganga Aarti and Kumbh Mela bathing here are televised nationally."
    ]
  },
  "triveni-sangam": {
    "slug": "triveni-sangam",
    "name": "Triveni Sangam",
    "location": "Prayagraj, Uttar Pradesh",
    "summary": "The sacred meeting point of the yellow Ganga, green Yamuna, and mythical underground Saraswati, site of the Kumbh Mela, the largest gathering on Earth.",
    "artwork": "/magazine/triveni-sangam-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Triveni_Sangam",
    "lat": 25.4225,
    "lng": 81.8847,
    "theme": "riverine",
    "era": "Confluence of Sacred Rivers",
    "circuit": null,
    "culture": [
      "Broadcast: Site of the Kumbh Mela, among the largest gatherings ever filmed and broadcast."
    ]
  },
  "ahilya-ghat": {
    "slug": "ahilya-ghat",
    "name": "Ahilya Ghat & Fort Steps",
    "location": "Maheshwar, Madhya Pradesh",
    "summary": "Regal stone riverside ramparts, intricately sculpted chhatris, and sandstone staircases curving gracefully along the holy Narmada River.",
    "artwork": "/magazine/ahilya-ghat-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Maheshwar",
    "lat": 22.1764,
    "lng": 75.5828,
    "theme": "warm-stone",
    "era": "18th C. · Maharani Ahilyabai Holkar",
    "circuit": null,
    "culture": []
  },
  "udvada-atash-behram": {
    "slug": "udvada-atash-behram",
    "name": "Iranshah Atash Behram",
    "location": "Udvada, Gujarat",
    "summary": "The most sacred Zoroastrian fire temple in India, housing the ancient Iranshah sacred fire continuously burning since its consecration in the 8th century.",
    "artwork": "/magazine/udvada-atash-behram-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Iranshah_Atash_Behram",
    "lat": 20.4725,
    "lng": 72.9094,
    "theme": "warm-stone",
    "era": "Consecrated 721 AD · Zoroastrian",
    "circuit": null,
    "culture": []
  },
  "paradesi-synagogue": {
    "slug": "paradesi-synagogue",
    "name": "Paradesi Synagogue",
    "location": "Mattancherry, Kochi, Kerala",
    "summary": "The oldest active synagogue in the Commonwealth, renowned for its brass pulpit, Belgian crystal chandeliers, and 1,100 hand-painted Chinese porcelain tiles.",
    "artwork": "/magazine/paradesi-synagogue-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Paradesi_Synagogue",
    "lat": 9.9575,
    "lng": 76.2597,
    "theme": "oceanic",
    "era": "1568 AD · Malabar Jewish Heritage",
    "circuit": null,
    "culture": []
  },
  "keneseth-eliyahoo": {
    "slug": "keneseth-eliyahoo",
    "name": "Keneseth Eliyahoo Synagogue",
    "location": "Kala Ghoda, Mumbai",
    "summary": "A distinctive Victorian Neo-Classical landmark painted light turquoise and white, featuring cast-iron Corinthian pillars and stained-glass arched clerestory windows.",
    "artwork": "/magazine/keneseth-eliyahoo-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Keneseth_Eliyahoo_Synagogue",
    "lat": 18.9297,
    "lng": 72.8319,
    "theme": "blue-white",
    "era": "1884 AD · Sassoon Family",
    "circuit": null,
    "culture": []
  },
  "magen-david-mumbai": {
    "slug": "magen-david-mumbai",
    "name": "Magen David Synagogue",
    "location": "Byculla, Mumbai",
    "summary": "A majestic Italianate Victorian synagogue distinguished by a soaring 140-foot clock tower, expansive gas-lit grounds, and Roman arches.",
    "artwork": "/magazine/magen-david-mumbai-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Magen_David_Synagogue_(Byculla)",
    "lat": 18.9744,
    "lng": 72.8347,
    "theme": "blue-white",
    "era": "1864 AD · David Sassoon",
    "circuit": null,
    "culture": []
  },
  "beth-el-kolkata": {
    "slug": "beth-el-kolkata",
    "name": "Beth El Synagogue",
    "location": "Pollock Street, Kolkata",
    "summary": "A palatial 19th-century synagogue in central Kolkata, entered through a broad flight of marble steps into a chequered nave with an arched gilded apse.",
    "artwork": "/magazine/beth-el-kolkata-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Beth_El_Synagogue_(Kolkata)",
    "lat": 22.5761,
    "lng": 88.3533,
    "theme": "warm-stone",
    "era": "1856 AD · Baghdadi Jewish",
    "circuit": null,
    "culture": []
  },
  "bhimbetka-rock-shelters": {
    "slug": "bhimbetka-rock-shelters",
    "name": "Bhimbetka Rock Shelters",
    "location": "Raisen, Madhya Pradesh",
    "summary": "Over 750 sandstone rock shelters preserving 30,000-year-old rock paintings created with mineral ochre, documenting early prehistoric human life.",
    "artwork": "/magazine/bhimbetka-rock-shelters-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bhimbetka_rock_shelters",
    "lat": 22.9372,
    "lng": 77.6128,
    "theme": "warm-stone",
    "era": "Paleolithic & Mesolithic Eras",
    "circuit": null,
    "culture": []
  },
  "ajanta-caves": {
    "slug": "ajanta-caves",
    "name": "Ajanta Caves",
    "location": "Chhatrapati Sambhajinagar, Maharashtra",
    "summary": "A horseshoe gorge of thirty rock-cut Buddhist chaityas and viharas celebrated worldwide for their sublime mural frescoes depicting the Jataka tales.",
    "artwork": "/magazine/ajanta-caves-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Ajanta_Caves",
    "lat": 20.5519,
    "lng": 75.7033,
    "theme": "warm-stone",
    "era": "2nd C. BCE – 5th C. CE · Vakataka",
    "circuit": null,
    "culture": []
  },
  "karla-caves": {
    "slug": "karla-caves",
    "name": "Karla Caves",
    "location": "Lonavala, Maharashtra",
    "summary": "India's largest rock-cut Buddhist chaitya hall, retaining its original 2,000-year-old teak wood roof ribs and monumental sculpted lion pillars.",
    "artwork": "/magazine/karla-caves-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Karla_Caves",
    "lat": 18.7831,
    "lng": 73.4708,
    "theme": "volcanic",
    "era": "2nd C. BCE · Satavahana Empire",
    "circuit": null,
    "culture": []
  },
  "bhaja-caves": {
    "slug": "bhaja-caves",
    "name": "Bhaja Caves",
    "location": "Pune, Maharashtra",
    "summary": "An early group of 22 rock-cut caverns famed for an open horseshoe-arched chaitya facade, ancient relief carvings, and an outdoor cemetery of rock stupas.",
    "artwork": "/magazine/bhaja-caves-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Bhaja_Caves",
    "lat": 18.7308,
    "lng": 73.4831,
    "theme": "volcanic",
    "era": "2nd C. BCE · Early Theravada",
    "circuit": null,
    "culture": []
  },
  "barabar-caves": {
    "slug": "barabar-caves",
    "name": "Barabar Caves",
    "location": "Jehanabad, Bihar",
    "summary": "The oldest surviving rock-cut cave monuments in India, hollowed out of solid granite with mirror-polished surfaces and remarkable acoustic resonance.",
    "artwork": "/magazine/barabar-caves-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Barabar_Caves",
    "lat": 25.0064,
    "lng": 85.0617,
    "theme": "warm-stone",
    "era": "3rd C. BCE · Mauryan (Ashoka)",
    "circuit": null,
    "culture": []
  },
  "nalanda-mahavihara": {
    "slug": "nalanda-mahavihara",
    "name": "Nalanda Mahavihara",
    "location": "Nalanda, Bihar",
    "summary": "The world's foremost ancient residential Buddhist university, where 10,000 monks and scholars gathered in multi-storey red brick monasteries and libraries.",
    "artwork": "/magazine/nalanda-mahavihara-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nalanda_mahavihara",
    "lat": 25.1358,
    "lng": 85.4439,
    "theme": "red",
    "era": "5th–12th C. CE · Gupta to Pala",
    "circuit": null,
    "culture": [
      "Literature & history: The ancient university is a standard chapter in world-history books and documentaries on Buddhism."
    ]
  },
  "vikramshila-mahavihara": {
    "slug": "vikramshila-mahavihara",
    "name": "Vikramshila Mahavihara",
    "location": "Bhagalpur, Bihar",
    "summary": "A monumental cruciform brick stupa university complex founded by Emperor Dharmapala, serving as the international center for Tantric Buddhist scholarship.",
    "artwork": "/magazine/vikramshila-mahavihara-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Vikramashila",
    "lat": 25.3283,
    "lng": 87.2883,
    "theme": "red",
    "era": "c. 800 CE · Pala (Dharmapala)",
    "circuit": null,
    "culture": []
  },
  "dholavira-harappan-city": {
    "slug": "dholavira-harappan-city",
    "name": "Dholavira Harappan City",
    "location": "Kutch, Gujarat",
    "summary": "A UNESCO-inscribed Harappan metropolis renowned for its geometric city planning, monumental stone fortifications, and 16 massive rainwater reservoirs.",
    "artwork": "/magazine/dholavira-harappan-city-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Dholavira",
    "lat": 23.8867,
    "lng": 70.2133,
    "theme": "warm-stone",
    "era": "3000–1500 BCE · Indus Valley",
    "circuit": null,
    "culture": []
  },
  "lothal-harappan-port": {
    "slug": "lothal-harappan-port",
    "name": "Lothal Harappan Port",
    "location": "Ahmedabad, Gujarat",
    "summary": "The world's earliest known engineered tidal dockyard, connecting the Bronze Age Harappan civilization to ancient Mesopotamian and Persian Gulf maritime routes.",
    "artwork": "/magazine/lothal-harappan-port-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Lothal",
    "lat": 22.5228,
    "lng": 72.2497,
    "theme": "warm-stone",
    "era": "2400–1900 BCE · Indus Valley",
    "circuit": null,
    "culture": []
  },
  "rakhigarhi": {
    "slug": "rakhigarhi",
    "name": "Rakhigarhi",
    "location": "Hisar, Haryana",
    "summary": "The largest metropolis of the Indus Valley Civilization discovered, revealing paved streets, terracotta drainage channels, and monumental granaries.",
    "artwork": "/magazine/rakhigarhi-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Rakhigarhi",
    "lat": 29.2889,
    "lng": 76.1167,
    "theme": "warm-stone",
    "era": "2600–1900 BCE · Indus Valley",
    "circuit": null,
    "culture": []
  },
  "darjeeling-himalayan-railway": {
    "slug": "darjeeling-himalayan-railway",
    "name": "Darjeeling Himalayan Railway",
    "location": "Darjeeling, West Bengal",
    "summary": "At Ghum, the highest station on the line, the two-foot gauge railway reaches the Darjeeling ridge, with tea slopes falling away and Kanchenjunga on the northern horizon.",
    "artwork": "/magazine/darjeeling-himalayan-railway-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Darjeeling_Himalayan_Railway",
    "lat": 27.036,
    "lng": 88.2627,
    "theme": "alpine",
    "era": "1881 · UNESCO 2-ft Narrow Gauge",
    "circuit": null,
    "culture": [
      "Film: The ridge line and Darjeeling station appear in Barfi! (2012) and Parineeta (2005)."
    ]
  },
  "nilgiri-mountain-railway": {
    "slug": "nilgiri-mountain-railway",
    "name": "Nilgiri Mountain Railway",
    "location": "Mettupalayam to Ooty, Tamil Nadu",
    "summary": "A UNESCO meter-gauge engineering marvel climbing steep 1:12.5 gradients up the Blue Mountains using the Swiss Abt alternate rack-and-pinion system.",
    "artwork": "/magazine/nilgiri-mountain-railway-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Nilgiri_Mountain_Railway",
    "lat": 11.4116,
    "lng": 76.7031,
    "theme": "mountain-sage",
    "era": "1908 · Swiss Abt Rack System",
    "circuit": null,
    "culture": [
      "Song: \"Chaiyya Chaiyya\" from Dil Se (1998) was filmed on a train on this mountain railway route."
    ]
  },
  "kalka-shimla-railway": {
    "slug": "kalka-shimla-railway",
    "name": "Kalka–Shimla Railway",
    "location": "Kalka (HR) to Shimla (HP)",
    "summary": "Traversing 96 kilometers through the pine-clad Shivalik mountains via 102 tunnels, 864 arched stone multi-tier bridges, and 919 sharp curves.",
    "artwork": "/magazine/kalka-shimla-railway-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Kalka%E2%80%93Shimla_railway",
    "lat": 31.1048,
    "lng": 77.1734,
    "theme": "alpine",
    "era": "1903 · UNESCO 102 Tunnels Line",
    "circuit": null,
    "culture": [
      "Television: The route is the subject of the BBC series Indian Hill Railways (2010)."
    ]
  },
  "siliguri-darjeeling-railway": {
    "slug": "siliguri-darjeeling-railway",
    "name": "Siliguri to Darjeeling",
    "location": "Siliguri to Darjeeling, West Bengal",
    "summary": "The 1881 line leaves the Siliguri Terai and climbs through sal forest on loops and reverse zigzags, gaining the Darjeeling ridge without a rack.",
    "artwork": "/magazine/siliguri-darjeeling-railway-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Darjeeling_Himalayan_Railway",
    "lat": 26.792,
    "lng": 88.363,
    "theme": "alpine",
    "era": "1881 · Climb from the Terai",
    "circuit": null,
    "culture": [
      "Song: \"Mere Sapno Ki Rani\" from Aradhana (1969) was filmed on this climb, with the road running beside the railway."
    ]
  },
  "pamban-bridge": {
    "slug": "pamban-bridge",
    "name": "Pamban Sea Bridge",
    "location": "Rameswaram, Tamil Nadu",
    "summary": "India's historic two-kilometer cantilever sea bridge spanning the tempestuous Palk Strait, engineered with a central rolling bascule that opens for ships.",
    "artwork": "/magazine/pamban-bridge-watercolor.jpg",
    "wikipedia": "https://en.wikipedia.org/wiki/Pamban_Bridge",
    "lat": 9.2817,
    "lng": 79.2008,
    "theme": "oceanic",
    "era": "1914 · Scherzer Rolling Lift",
    "circuit": null,
    "culture": [
      "Film: The sea bridge and Rameswaram climax feature in Chennai Express (2013)."
    ]
  }
};

// One volume per monograph. places is an ordered list of PLACES keys.
export const VOLUMES = [
  {
    "slug": "forts",
    "title": "Forts",
    "shortTitle": null,
    "kicker": "Illustrated Monograph Series • Vol. 01",
    "description": "The Great Defense Circuit: India’s most formidable strongholds across mountain gorges, desert sands, volcanic cliffs, and oceanic waters.",
    "seo": "The Great Defense Circuit: India’s most formidable strongholds across mountain gorges, desert sands, volcanic cliffs, and oceanic waters.",
    "places": [
      "kangra-fort",
      "red-fort",
      "agra-fort",
      "allahabad-fort",
      "gwalior-fort",
      "bhangarh-fort",
      "nahargarh-fort",
      "amer-fort",
      "junagarh-fort",
      "jaisalmer-fort",
      "mehrangarh-fort",
      "kumbhalgarh-fort",
      "chittorgarh-fort",
      "diu-fort",
      "daulatabad-fort",
      "rajmachi-fort",
      "raigad-fort",
      "murud-janjira-fort",
      "chapora-fort",
      "fort-aguada",
      "golconda-fort",
      "warangal-fort",
      "gingee-fort"
    ]
  },
  {
    "slug": "palaces",
    "title": "Palaces",
    "shortTitle": null,
    "kicker": "Illustrated Monograph Series • Vol. 02",
    "description": "The Grand Royal Residence Circuit: India’s most opulent royal courts across mountain valleys, desert oases, and backwaters.",
    "seo": "The Grand Royal Residence Circuit: India’s most opulent royal courts across mountain valleys, desert oases, and backwaters.",
    "places": [
      "leh-palace",
      "pari-mahal",
      "qila-mubarak-patiala",
      "deeg-palace",
      "city-palace-jaipur",
      "hawa-mahal",
      "jal-mahal",
      "umaid-bhawan-palace",
      "city-palace-udaipur",
      "taj-lake-palace",
      "jai-vilas-mahal",
      "jahangir-mahal-orchha",
      "jahaz-mahal-mandu",
      "laxmi-vilas-palace",
      "chowmahalla-palace",
      "falaknuma-palace",
      "bangalore-palace",
      "mysore-palace",
      "thirumalai-nayakkar-mahal",
      "thanjavur-maratha-palace",
      "mattancherry-palace",
      "padmanabhapuram-palace",
      "hazarduari-palace",
      "ujjayanta-palace"
    ]
  },
  {
    "slug": "tombs",
    "title": "Tombs & Mausoleums",
    "shortTitle": null,
    "kicker": "Illustrated Monograph Series • Vol. 03",
    "description": "The Imperial Funerary Circuit: The evolution of funerary architecture on the subcontinent from early Afghan lake fortresses through Mughal paradise gardens to Deccan acoustic colossi.",
    "seo": "The Imperial Funerary Circuit: The evolution of funerary architecture on the subcontinent from early Afghan lake fortresses through Mughal paradise gardens to Deccan acoustic colossi.",
    "places": [
      "tomb-of-sher-shah-suri",
      "hoshang-shahs-tomb",
      "humayuns-tomb",
      "tomb-of-salim-chishti",
      "tomb-of-akbar-the-great",
      "tomb-of-itimad-ud-daulah",
      "taj-mahal",
      "chhatris-of-orchha",
      "bada-bagh-cenotaphs",
      "safdarjung-tomb",
      "qutb-shahi-tombs",
      "ibrahim-rauza",
      "gol-gumbaz",
      "bibi-ka-maqbara",
      "mahabat-maqbara"
    ]
  },
  {
    "slug": "temples",
    "title": "Temples of India",
    "shortTitle": null,
    "kicker": "Illustrated Monograph Series • Vol. 04",
    "description": "The Sacred Temple Circuit: a pilgrimage across the regional routes, the Char Dham, and the twelve Jyotirlingas—from coastal Kalinga shikhara towers and soaring Dravidian gopurams to ancient monolithic cave sanctuaries and modern marble marvels.",
    "seo": "The Sacred Temple Circuit: a pilgrimage across the regional routes, the Char Dham, and the twelve Jyotirlingas—from coastal Kalinga shikhara towers and soaring Dravidian gopurams to ancient monolithic cave sanctuaries and modern marble marvels.",
    "places": [
      "konark-sun-temple",
      "jagannath-temple-puri",
      "lingaraj-temple",
      "kamakhya-temple",
      "dakshineswar-kali-temple",
      "brihadisvara-temple",
      "meenakshi-amman-temple",
      "ramanathaswamy-temple",
      "padmanabhaswamy-temple",
      "chennakeshava-temple-belur",
      "kandariya-mahadeva-temple",
      "kashi-vishwanath-temple",
      "sas-bahu-temple-gwalior",
      "brahma-temple-pushkar",
      "mahakaleshwar-jyotirlinga",
      "somnath-temple",
      "sun-temple-modhera",
      "dilwara-temples",
      "ranakpur-jain-temple",
      "trimbakeshwar-temple",
      "kailasa-temple-ellora",
      "shore-temple-mamallapuram",
      "elephanta-caves",
      "badami-cave-temples",
      "udayagiri-caves",
      "akshardham-delhi",
      "lotus-temple-delhi",
      "matrimandir-auroville",
      "belur-math",
      "shri-vishwanath-mandir-bhu",
      "global-vipassana-pagoda",
      "deekshabhoomi",
      "iskcon-bengaluru",
      "iskcon-mayapur",
      "iskcon-delhi",
      "iskcon-vrindavan",
      "ram-mandir-ayodhya",
      "adiyogi-coimbatore",
      "sripuram-golden-temple",
      "kedarnath-temple",
      "badrinath-temple",
      "tungnath-temple",
      "jageshwar-dham",
      "baijnath-temple",
      "hadimba-devi-temple",
      "bhimakali-temple",
      "yamunotri-temple",
      "gangotri-temple",
      "mallikarjuna-temple-srisailam",
      "omkareshwar-temple",
      "bhimashankar-temple",
      "baidyanath-temple-deoghar",
      "nageshwar-jyotirlinga",
      "grishneshwar-temple"
    ]
  },
  {
    "slug": "mosques",
    "title": "Mosques of India",
    "shortTitle": "Mosques",
    "kicker": "Illustrated Monograph Series • Vol. 05",
    "description": "A transcendent journey through India’s most monumental Islamic sanctuaries, tracing the evolution from early Sultanate stone screens and provincial Sharqi and Gujarat arcades to imperial Mughal red-and-white marble colossi and high-altitude deodar wood pagoda halls.",
    "seo": "Explore 15 historic mosques across India from 7th-century coastal timber shrines to Mughal marble sanctuaries, illustrated in colored pencil.",
    "places": [
      "cheraman-juma-mosque",
      "quwwat-ul-islam-mosque-qutb-minar",
      "adhai-din-ka-jhonpra",
      "atala-mosque",
      "adina-mosque",
      "jama-masjid-ahmedabad",
      "sarkhej-roza",
      "sidi-saiyyed-mosque",
      "jama-masjid-mandu",
      "jama-masjid-buland-darwaza",
      "jama-masjid-old-delhi",
      "moti-masjid",
      "taj-ul-masajid",
      "jamia-masjid",
      "mecca-masjid"
    ]
  },
  {
    "slug": "churches",
    "title": "Churches of India",
    "shortTitle": "Churches",
    "kicker": "Illustrated Monograph Series • Vol. 06",
    "description": "A transcendent spiritual journey across India's most grand and mesmerizing ecclesiastical landmarks: from the ancient Portuguese Baroque basilicæ of Old Goa and Panaji, across the towering Indo-Gothic spires of Bengal and the Coromandel coast, through the soaring twin towers and frescoed ceilings of Kerala and Karnataka, up to the mystical colonial sanctuaries of the Himalayas.",
    "seo": "Explore 15 grand Indian churches and cathedrals from Portuguese Goa Baroque basilicæ to Himalayan Neo-Gothic sanctuaries.",
    "places": [
      "basilica-of-bom-jesus",
      "se-cathedral",
      "our-lady-of-the-immaculate-conception",
      "st-paul-s-cathedral",
      "san-thome-basilica",
      "st-philomena-s-cathedral",
      "mount-mary-basilica",
      "santa-cruz-cathedral-basilica",
      "our-lady-of-dolours-basilica",
      "immaculate-conception-cathedral",
      "christ-church",
      "st-john-in-the-wilderness",
      "all-saints-cathedral",
      "medak-cathedral",
      "st-aloysius-chapel"
    ]
  },
  {
    "slug": "gurudwaras",
    "title": "Gurudwaras of India",
    "shortTitle": "Gurudwaras",
    "kicker": "Illustrated Monograph Series • Vol. 07",
    "description": "A reverent pilgrimage across the seats of temporal and spiritual authority of Sikhism, tracing the five holy Takhts and foundational historical sanctuaries established by the ten Sikh Gurus.",
    "seo": "Explore the 5 sacred Sikh Takhts and 15 historic Gurudwaras across India, illustrated in colored pencil on warm vellum.",
    "places": [
      "sri-harmandir-sahib-the-golden-temple",
      "akal-takht-sahib",
      "takht-sri-keshgarh-sahib",
      "takht-sri-damdama-sahib",
      "takht-sri-patna-sahib",
      "takht-sachkhand-sri-hazur-abchalnagar-sahib",
      "gurudwara-bangla-sahib",
      "gurudwara-sis-ganj-sahib",
      "gurudwara-sri-hemkund-sahib",
      "gurudwara-fatehgarh-sahib",
      "gurudwara-manikaran-sahib",
      "gurudwara-paonta-sahib",
      "gurudwara-dukh-niwaran-sahib",
      "gurudwara-sri-ber-sahib",
      "gurudwara-data-bandi-chhor-sahib"
    ]
  },
  {
    "slug": "monasteries",
    "title": "Monasteries of India",
    "shortTitle": "Monasteries",
    "kicker": "Illustrated Monograph Series • Vol. 08",
    "description": "A high-altitude spiritual circuit exploring the ancient rock-cut viharas, fort-gompas, and mystical scholastic centers of Mahayana and Vajrayana Buddhism nestled among the trans-Himalayan gorges and rainforest foothills.",
    "seo": "Explore 15 sacred Buddhist gompas and Himalayan monasteries from Ladakh and Spiti to Sikkim and Tawang.",
    "places": [
      "hemis-monastery",
      "thiksey-monastery",
      "diskit-monastery",
      "alchi-monastery",
      "lamayuru-monastery-yuru-gompa",
      "tabo-monastery",
      "key-kye-gompa",
      "dhankar-monastery",
      "namgyal-monastery-tsuglagkhang",
      "rumtek-monastery",
      "pemayangtse-monastery",
      "tawang-monastery",
      "bomdila-monastery",
      "namdroling-monastery-golden-temple",
      "mahabodhi-mahavihara"
    ]
  },
  {
    "slug": "stepwells",
    "title": "Sculptures & Stepwells",
    "shortTitle": "Stepwells & Sculptures",
    "kicker": "Illustrated Monograph Series • Vol. 09",
    "description": "An exploration of India's dual genius in stone: subterranean inverted stepped water palaces engineered into the arid earth, and monumental plastic bas-reliefs chiseled into living cliff faces.",
    "seo": "Explore 15 subterranean stepwells (vavs & baoris) and monumental stone sculptures across India.",
    "places": [
      "rani-ki-vav-the-queen-s-stepwell",
      "chand-baori",
      "adalaj-stepwell",
      "agrasen-ki-baoli",
      "panna-meena-ka-kund",
      "raniji-ki-baori-queen-s-stepwell",
      "surya-kund-modhera",
      "statue-of-gommateshwara-bahubali",
      "descent-of-the-ganges-arjuna-s-penance",
      "varaha-monumental-relief",
      "trimurti-sadashiva",
      "18-armed-dancing-nataraja",
      "konark-sun-chariot-wheels",
      "hoysaleswara-outer-wall-friezes",
      "statue-of-unity"
    ]
  },
  {
    "slug": "capitals",
    "title": "Historic Capitals of India",
    "shortTitle": "Capitals",
    "kicker": "Illustrated Monograph Series • Vol. 10",
    "description": "A chronological and regional journey across the great political and cultural capitals where subcontinental dynasties, laws, trade empires, and philosophies were shaped.",
    "seo": "Explore 15 imperial and cultural capitals of India from Pataliputra and Hampi to Fatehpur Sikri and Lutyens Delhi.",
    "places": [
      "pataliputra",
      "varanasi-kashi",
      "ujjain-avantika",
      "kanchipuram",
      "thanjavur",
      "hampi-vijayanagara",
      "delhi-the-seven-cities",
      "agra-akbarabad",
      "fatehpur-sikri",
      "murshidabad",
      "kolkata-calcutta",
      "jaipur",
      "mysuru",
      "hyderabad",
      "shimla"
    ]
  },
  {
    "slug": "mountains",
    "title": "Hills & Mountains of India",
    "shortTitle": "Hills & Mountains",
    "kicker": "Illustrated Monograph Series • Vol. 11",
    "description": "From the glaciated 8,000-meter massifs of the Himalayas and ancient folded ridges of the Aravallis to the mist-shrouded rainforest escarpments of the Western and Eastern Ghats.",
    "seo": "Explore 15 iconic Himalayan ranges, Sahyadri scarps, and misty highland plateaus across India.",
    "places": [
      "ladakh-range-pangong-tso",
      "pir-panjal-valley-of-kashmir",
      "nanda-devi-valley-of-flowers",
      "dhauladhar-range-kangra-valley",
      "spiti-valley-kinner-kailash",
      "kanchenjunga-singalila-ridge",
      "aravalli-range-mount-abu",
      "satpura-vindhya-ranges-pachmarhi",
      "sahyadri-range-western-ghats",
      "nilgiri-hills-blue-mountains",
      "anamalai-cardamom-hills-munnar",
      "khasi-jaintia-hills-cherrapunji",
      "ziro-valley-mishmi-hills",
      "araku-valley-eastern-ghats",
      "agasthyamalai-biosphere"
    ]
  },
  {
    "slug": "beaches",
    "title": "Coastal Beaches of India",
    "shortTitle": "Beaches",
    "kicker": "Illustrated Monograph Series • Vol. 12",
    "description": "A coastal voyage tracing the 7,500-kilometer shoreline of the Indian subcontinent: from the laterite headlands of the Arabian Sea and palm-shaded Malabar lagoons to the coralline atolls of the Indian Ocean and mystical Bay of Bengal waters.",
    "seo": "Explore 15 coastal beaches and archipelago shores from the Andaman coral reefs and Konkan coves to Malabar and Coromandel.",
    "places": [
      "radhanagar-beach-beach-no-7",
      "palolem-beach",
      "anjuna-vagator-beaches",
      "om-beach-kudle-beach",
      "marari-beach",
      "varkala-beach-papanasam",
      "kovalam-beach-lighthouse-beach",
      "dhanushkodi-beach-arichal-munai",
      "marina-beach",
      "promenade-beach-rock-beach",
      "puri-golden-beach",
      "chandipur-beach",
      "mandvi-beach",
      "tarkarli-devbagh-beaches",
      "bangaram-island-beach"
    ]
  },
  {
    "slug": "museums",
    "title": "Premier Museums of India",
    "shortTitle": "Museums",
    "kicker": "Illustrated Monograph Series • Vol. 13",
    "description": "The premier custodian institutions of India, safeguarding millions of years of subcontinental prehistory, Indus Valley seals, classical Chola bronzes, royal Mughal miniatures, and national freedom archives.",
    "seo": "Explore 15 premier Indian museums and heritage repositories preserving Indus artifacts, Chola bronzes, and royal textiles.",
    "places": [
      "indian-museum",
      "national-museum",
      "chhatrapati-shivaji-maharaj-vastu-sangrahalaya",
      "salar-jung-museum",
      "government-museum-national-art-gallery",
      "victoria-memorial-hall",
      "albert-hall-museum",
      "national-gallery-of-modern-art-ngma",
      "crafts-museum-national-handicrafts-museum",
      "calico-museum-of-textiles",
      "national-rail-museum",
      "city-palace-museum",
      "archaeological-museum-at-sarnath",
      "dakshinachitra-heritage-museum",
      "pradhanmantri-sangrahalaya"
    ]
  },
  {
    "slug": "cuisine",
    "title": "Culinary Heritage of India",
    "shortTitle": "Culinary Heritage",
    "kicker": "Illustrated Monograph Series • Vol. 14",
    "description": "A gastronomic expedition into the foundational culinary cultures of the subcontinent: where ancient royal kitchens, coastal spice routes, arid desert preserves, and temple cooking philosophies converged into an unmatchable edible heritage.",
    "seo": "Explore 15 regional Indian culinary traditions from Kashmiri Wazwan and Awadhi Dum Pukht to Chettinad and Malabar feasts.",
    "places": [
      "awadhi-dastarkhwan",
      "mughlai-dilli-ki-chaat",
      "rajasthani-royal-marwari",
      "kashmiri-wazwan",
      "punjabi-dhaba-tandoor",
      "bengali-rannaghor",
      "hyderabadi-shahi-kitchen",
      "chettinad-spice-kitchen",
      "kerala-sadya-malabar-mappila",
      "goan-saraswat-catholic",
      "gujarati-kathiyawadi-jain",
      "maharashtrian-coastal-deshastha",
      "assamese-north-eastern",
      "udupi-mangalorean-coastal",
      "bihari-bhojan"
    ]
  },
  {
    "slug": "wildlife",
    "title": "National Parks & Wildlife Sanctuaries",
    "shortTitle": "Wildlife",
    "kicker": "Illustrated Monograph Series • Vol. 15",
    "description": "From the Shivalik sal of Corbett and the Brahmaputra grasslands to the central Indian tiger forests, Bharatpur's wetland, and the Nilgiri parks of Bandipur and Nagarhole.",
    "seo": "Explore iconic national parks and tiger reserves across India, preserved as fine architectural plates.",
    "places": [
      "jim-corbett",
      "kaziranga",
      "ranthambore",
      "gir-national-park",
      "sundarbans",
      "kanha-national-park",
      "bandhavgarh-national-park",
      "pench-national-park",
      "tadoba-national-park",
      "keoladeo-national-park",
      "periyar-national-park",
      "bandipur-national-park",
      "nagarhole-national-park"
    ]
  },
  {
    "slug": "lakes",
    "title": "Lakes & Waterways of India",
    "shortTitle": "Lakes",
    "kicker": "Illustrated Monograph Series • Vol. 16",
    "description": "A tranquil expedition navigating India's freshwater jewels, high-altitude alpine lakes, tidal lagoons, and emerald tropical backwaters.",
    "seo": "Explore the most famous alpine lakes, backwaters, and wetlands of India.",
    "places": [
      "dal-lake",
      "pangong-tso",
      "vembanad-lake",
      "loktak-lake",
      "chilika-lake"
    ]
  },
  {
    "slug": "waterfalls",
    "title": "Waterfalls & Gorges of India",
    "shortTitle": "Waterfalls",
    "kicker": "Illustrated Monograph Series • Vol. 17",
    "description": "A thunderous overland circuit celebrating India's sheer plunges, roaring cataracts, and dramatic river gorges cut into ancient basalt and limestone.",
    "seo": "Discover India's greatest waterfalls and river gorges.",
    "places": [
      "jog-falls",
      "dudhsagar-falls",
      "nohkalikai-falls",
      "chitrakote-falls",
      "gandikota-canyon"
    ]
  },
  {
    "slug": "deserts",
    "title": "Deserts & Salt Flats of India",
    "shortTitle": "Deserts",
    "kicker": "Illustrated Monograph Series • Vol. 18",
    "description": "A voyage across the immense salt pans, wind-sculpted sand dunes, and stark high-altitude cold deserts of the subcontinent.",
    "seo": "Explore the Thar desert dunes, white salt flats of Kutch, and cold desert of Nubra.",
    "places": [
      "great-rann-of-kutch",
      "sam-sand-dunes",
      "hunder-sand-dunes",
      "little-rann-of-kutch",
      "spiti-cold-desert"
    ]
  },
  {
    "slug": "islands",
    "title": "Islands of India",
    "shortTitle": "Islands",
    "kicker": "Illustrated Monograph Series • Vol. 19",
    "description": "A voyage through India's tropical archipelagos, coral atolls, and serene riverine islands.",
    "seo": "Explore the islands of Andaman, Lakshadweep, and Majuli.",
    "places": [
      "swaraj-dweep",
      "ross-island",
      "bangaram-island",
      "majuli-island",
      "barren-island"
    ]
  },
  {
    "slug": "stupas",
    "title": "Ancient Buddhist Stupas of India",
    "shortTitle": "Stupas",
    "kicker": "Illustrated Monograph Series • Vol. 20",
    "description": "A monumental circuit following the architectural genesis of the Buddhist hemisphere: from Mauryan dome tumuli and stone torana gateways to relic stupas.",
    "seo": "Discover ancient Buddhist stupas from Sanchi to Sarnath.",
    "places": [
      "sanchi-stupa",
      "dhamek-stupa",
      "kesariya-stupa",
      "amaravati-stupa",
      "shanti-stupa-leh"
    ]
  },
  {
    "slug": "dargahs",
    "title": "Sufi Dargahs of India",
    "shortTitle": "Dargahs",
    "kicker": "Illustrated Monograph Series • Vol. 21",
    "description": "A spiritual journey tracing India's sacred Sufi dargahs: where Chishti, Suhrawardi, and Qadiri mysticism cultivated composite culture, qawwali music, and open-door community kitchens.",
    "seo": "Explore historic Sufi shrines and dargahs across India.",
    "places": [
      "ajmer-sharif",
      "nizamuddin-dargah",
      "haji-ali-dargah",
      "charar-e-sharief",
      "khwaja-bande-nawaz"
    ]
  },
  {
    "slug": "jain-teerths",
    "title": "Jain Teerths & Holy Mountains of India",
    "shortTitle": "Jain Teerths",
    "kicker": "Illustrated Monograph Series • Vol. 22",
    "description": "A circuit through India's premier Jain sacred complexes: where entire mountain peaks were transformed into clustered stone cities of white marble filigree and peace.",
    "seo": "Discover holy Jain pilgrimages from Palitana to Shravanabelagola.",
    "places": [
      "palitana-shatrunjaya",
      "shravanabelagola-gommateshwara",
      "shikharji-parasnath",
      "girnar-jain-temples",
      "ranakpur-chaumukha"
    ]
  },
  {
    "slug": "ghats",
    "title": "Sacred Ghats & Confluences of India",
    "shortTitle": "Ghats",
    "kicker": "Illustrated Monograph Series • Vol. 23",
    "description": "A journey along India's timeless stone stairways and river confluences: where water, sunrise liturgy, stone chhatris, and fire aartis converge into living civilization.",
    "seo": "Explore the sacred river ghats of Varanasi, Haridwar, and Prayagraj.",
    "places": [
      "dashashwamedh-ghat",
      "manikarnika-ghat",
      "har-ki-pauri",
      "triveni-sangam",
      "ahilya-ghat"
    ]
  },
  {
    "slug": "parsi-jewish-heritage",
    "title": "Parsi & Jewish Sanctuaries of India",
    "shortTitle": "Parsi & Jewish",
    "kicker": "Illustrated Monograph Series • Vol. 24",
    "description": "A tribute to India's historic diaspora sanctuaries: where Persian Zoroastrians and ancient Jewish communities built monumental fire temples and synagogues.",
    "seo": "Explore historic Atash Behrams and synagogues across India.",
    "places": [
      "udvada-atash-behram",
      "paradesi-synagogue",
      "keneseth-eliyahoo",
      "magen-david-mumbai",
      "beth-el-kolkata"
    ]
  },
  {
    "slug": "caves",
    "title": "Prehistoric & Classical Caves of India",
    "shortTitle": "Caves",
    "kicker": "Illustrated Monograph Series • Vol. 25",
    "description": "An expedition into India's subterranean rock architecture: from Paleolithic rock shelters with prehistoric pigments to monumental monolithic cave halls.",
    "seo": "Explore the rock-cut cave architecture of Ajanta, Karla, and Barabar.",
    "places": [
      "bhimbetka-rock-shelters",
      "ajanta-caves",
      "karla-caves",
      "bhaja-caves",
      "barabar-caves"
    ]
  },
  {
    "slug": "ancient-ruins",
    "title": "Ancient Ruins & Excavations of India",
    "shortTitle": "Ancient Ruins",
    "kicker": "Illustrated Monograph Series • Vol. 26",
    "description": "A journey through the ruined seats of ancient wisdom, urban planning, and imperial sovereignty: from Harappan grid metropolises to the world's earliest residential universities.",
    "seo": "Discover ancient archaeological excavations from Nalanda to Dholavira.",
    "places": [
      "nalanda-mahavihara",
      "vikramshila-mahavihara",
      "dholavira-harappan-city",
      "lothal-harappan-port",
      "rakhigarhi"
    ]
  },
  {
    "slug": "heritage-railways",
    "title": "Mountain Railways & Historic Engineering",
    "shortTitle": "Railways",
    "kicker": "Illustrated Monograph Series • Vol. 27",
    "description": "A survey of India's mountain railways and historic engineering: the climb from Siliguri to Darjeeling, the Nilgiri rack, the Kalka–Shimla tunnels, and the Pamban sea bridge.",
    "seo": "Explore the mountain railways from Siliguri to Darjeeling, the Nilgiris, and Shimla, and the Pamban sea bridge.",
    "places": [
      "darjeeling-himalayan-railway",
      "nilgiri-mountain-railway",
      "kalka-shimla-railway",
      "siliguri-darjeeling-railway",
      "pamban-bridge"
    ]
  }
];

export const TEMPLE_CIRCUIT_DEFS = [
  {
    "id": "east",
    "slug": "temples-of-the-east",
    "roman": "Circuit I",
    "title": "Temples of the East",
    "region": "Odisha, Bengal, Assam, Bihar",
    "description": "Conceived as colossal stone sun chariots, soaring deula spires, sacred Shakta shrines, and riverfront Navaratna sanctuaries.",
    "places": [
      "konark-sun-temple",
      "jagannath-temple-puri",
      "lingaraj-temple",
      "kamakhya-temple",
      "dakshineswar-kali-temple"
    ]
  },
  {
    "id": "south",
    "slug": "temples-of-the-south",
    "roman": "Circuit II",
    "title": "Temples of the South",
    "region": "Tamil Nadu, Kerala, Karnataka, Andhra, Telangana",
    "description": "Chola granite vimanas, polychrome Nayak gopurams, endless pillared maritime corridors, and Hoysala soapstone filigree.",
    "places": [
      "brihadisvara-temple",
      "meenakshi-amman-temple",
      "ramanathaswamy-temple",
      "padmanabhaswamy-temple",
      "chennakeshava-temple-belur"
    ]
  },
  {
    "id": "north",
    "slug": "temples-of-the-north",
    "roman": "Circuit III",
    "title": "Temples of the North",
    "region": "UP, MP, Bihar, Rajasthan",
    "description": "Mountain-spire Nagara peaks imitating Mount Kailash, holy Ganga riverfront sanctuaries, and cliffside fortress mandapas.",
    "places": [
      "kandariya-mahadeva-temple",
      "kashi-vishwanath-temple",
      "sas-bahu-temple-gwalior",
      "brahma-temple-pushkar",
      "mahakaleshwar-jyotirlinga"
    ]
  },
  {
    "id": "west",
    "slug": "temples-of-the-west",
    "roman": "Circuit IV",
    "title": "Temples of the West",
    "region": "Gujarat, Rajasthan, Maharashtra",
    "description": "Solanki solar architecture, seaside Jyotirlingas, 1,444 uniquely carved pillars, and impossible translucent marble lace.",
    "places": [
      "somnath-temple",
      "sun-temple-modhera",
      "dilwara-temples",
      "ranakpur-jain-temple",
      "trimbakeshwar-temple"
    ]
  },
  {
    "id": "ancient",
    "slug": "ancient-architecture",
    "roman": "Circuit V",
    "title": "Ancient Architecture",
    "region": "Rock-Cut, Monoliths & Cave Temples",
    "description": "Colossal top-down volcanic cliff excavations, coastal granite boulders enduring 1,300 years of waves, and subterranean divine caverns.",
    "places": [
      "kailasa-temple-ellora",
      "shore-temple-mamallapuram",
      "elephanta-caves",
      "badami-cave-temples",
      "udayagiri-caves"
    ]
  },
  {
    "id": "modern",
    "slug": "modern-marvels",
    "roman": "Circuit VI",
    "title": "Modern Marvels",
    "region": "20th & 21st Century Temples",
    "description": "Monumental contemporary sacred landmarks—from Nagara sandstone revivals, columnless meditation domes, and Sri Chakra gold sanctums to Neo-Vedic spires and modernist marble lotuses.",
    "places": [
      "akshardham-delhi",
      "lotus-temple-delhi",
      "matrimandir-auroville",
      "belur-math",
      "shri-vishwanath-mandir-bhu",
      "global-vipassana-pagoda",
      "deekshabhoomi",
      "iskcon-bengaluru",
      "iskcon-mayapur",
      "iskcon-delhi",
      "iskcon-vrindavan",
      "ram-mandir-ayodhya",
      "adiyogi-coimbatore",
      "sripuram-golden-temple"
    ]
  },
  {
    "id": "himalayan",
    "slug": "himalayan-hill-shrines",
    "roman": "Circuit VII",
    "title": "Himalayan & Hill Shrines",
    "region": "Uttarakhand, Himachal Pradesh, Kashmir, Ladakh",
    "description": "High-altitude stone Nagara sanctums, tiered deodar wood pagodas, and Kath-Kuni timber-and-stone temples presiding over sacred alpine valleys.",
    "places": [
      "kedarnath-temple",
      "badrinath-temple",
      "tungnath-temple",
      "jageshwar-dham",
      "baijnath-temple",
      "hadimba-devi-temple",
      "bhimakali-temple"
    ]
  },
  {
    "id": "char-dham",
    "slug": "char-dham",
    "roman": "Circuit VIII",
    "title": "Char Dham",
    "region": "Uttarakhand",
    "description": "The four Himalayan shrines in the order of the yatra: Yamunotri, Gangotri, Kedarnath, and Badrinath.",
    "places": [
      "yamunotri-temple",
      "gangotri-temple",
      "kedarnath-temple",
      "badrinath-temple"
    ]
  },
  {
    "id": "jyotirlingas",
    "slug": "jyotirlingas",
    "roman": "Circuit IX",
    "title": "The Twelve Jyotirlingas",
    "region": "Across India",
    "description": "The twelve Jyotirlingas, from Somnath on the Arabian Sea to Rameshwaram, by way of the Narmada, the Deccan, Varanasi, and Kedarnath.",
    "places": [
      "somnath-temple",
      "mallikarjuna-temple-srisailam",
      "mahakaleshwar-jyotirlinga",
      "omkareshwar-temple",
      "kedarnath-temple",
      "bhimashankar-temple",
      "kashi-vishwanath-temple",
      "trimbakeshwar-temple",
      "baidyanath-temple-deoghar",
      "nageshwar-jyotirlinga",
      "ramanathaswamy-temple",
      "grishneshwar-temple"
    ]
  }
];

export const VOLUME_ALIASES = {
  "mausoleums": "tombs",
  "temple": "temples",
  "mosque": "mosques",
  "church": "churches",
  "gurudwara": "gurudwaras",
  "monastery": "monasteries",
  "gompas": "monasteries",
  "stepwell": "stepwells",
  "sculptures": "stepwells",
  "capital": "capitals",
  "mountain": "mountains",
  "hills": "mountains",
  "beach": "beaches",
  "museum": "museums",
  "culinary": "cuisine",
  "food": "cuisine",
  "wildlife-sanctuaries": "wildlife",
  "safari": "wildlife",
  "lake": "lakes",
  "waterfall": "waterfalls",
  "canyons": "waterfalls",
  "desert": "deserts",
  "island": "islands",
  "stupa": "stupas",
  "dargah": "dargahs",
  "teerths": "jain-teerths",
  "jain": "jain-teerths",
  "ghat": "ghats",
  "parsi": "parsi-jewish-heritage",
  "jewish": "parsi-jewish-heritage",
  "synagogues": "parsi-jewish-heritage",
  "cave": "caves",
  "ruins": "ancient-ruins",
  "railways": "heritage-railways",
  "railway": "heritage-railways"
};

export const ADDITIONAL_MONOGRAPH_SLUGS = ["mosques","churches","gurudwaras","monasteries","stepwells","capitals","mountains","beaches","museums","cuisine","wildlife","lakes","waterfalls","deserts","islands","stupas","dargahs","jain-teerths","ghats","parsi-jewish-heritage","caves","ancient-ruins","heritage-railways"];

export const MONOGRAPH_ALIASES = VOLUME_ALIASES;

function placeRecord(slug) {
  const place = PLACES[slug];
  if (!place) return undefined;
  return { id: slug, ...place };
}

function volumeView(volume) {
  return {
    ...volume,
    entries: volume.places.map(placeRecord),
  };
}

export const MAGAZINES = {};

for (const volume of VOLUMES) {
  MAGAZINES[volume.slug] = volumeView(volume);
}

for (const [alias, target] of Object.entries(VOLUME_ALIASES)) {
  MAGAZINES[alias] = MAGAZINES[target];
}

for (const circuit of TEMPLE_CIRCUIT_DEFS) {
  const view = volumeView({
    slug: circuit.slug,
    title: circuit.title,
    shortTitle: circuit.title,
    kicker: `Temples Series • ${circuit.roman}`,
    description: `${circuit.region}: ${circuit.description}`,
    seo: circuit.description,
    places: circuit.places,
  });
  MAGAZINES[circuit.slug] = view;
  MAGAZINES[`temples/${circuit.id}`] = view;
}

export const TEMPLE_CIRCUITS = TEMPLE_CIRCUIT_DEFS.map((circuit) => ({
  ...circuit,
  entries: circuit.places.map(placeRecord),
}));

export const ADDITIONAL_MONOGRAPHS = ADDITIONAL_MONOGRAPH_SLUGS.map((slug) => MAGAZINES[slug]);

export const FORTS = MAGAZINES.forts.entries;
export const PALACES = MAGAZINES.palaces.entries;
export const TOMBS = MAGAZINES.tombs.entries;
export const TEMPLES = MAGAZINES.temples.entries;

export function getMagazine(slug = 'forts') {
  return MAGAZINES[slug] || MAGAZINES.forts;
}
