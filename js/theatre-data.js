
const theatreCities = ["Coimbatore", "Chennai", "Bengaluru", "Mumbai"];

const theatres = [
  {
    id: "grand",
    name: "SCREENGATE GRAND",
    city: "Coimbatore",
    area: "RS Puram",
    description: "An elegant cinema experience with immersive picture and sound.",
    formats: ["2D", "3D"],
    facilities: ["Dolby Atmos", "Recliner", "Food Court", "Parking"],
    screens: 5,
    priceFrom: 180,
    rating: "4.8",
    accent: "gold",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: "aurora",
    name: "AURORA IMAX",
    city: "Coimbatore",
    area: "Peelamedu",
    description: "A larger-than-life screen built for spectacular storytelling.",
    formats: ["2D", "3D", "IMAX"],
    facilities: ["IMAX Screen", "Dolby Atmos", "Premium Seats", "Parking"],
    screens: 7,
    priceFrom: 250,
    rating: "4.9",
    accent: "burgundy",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: "cinesphere",
    name: "CINESPHERE LUXE",
    city: "Coimbatore",
    area: "Avinashi Road",
    description: "A refined setting for people who love the art of cinema.",
    formats: ["2D", "3D"],
    facilities: ["Recliner", "Premium Lounge", "Food Court", "Parking"],
    screens: 4,
    priceFrom: 200,
    rating: "4.7",
    accent: "gold",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: "metro",
    name: "METRO CINEMA",
    city: "Chennai",
    area: "T. Nagar",
    description: "Contemporary comfort for the latest cinematic releases.",
    formats: ["2D", "3D"],
    facilities: ["Dolby Sound", "Food Court", "Parking"],
    screens: 6,
    priceFrom: 190,
    rating: "4.6",
    accent: "gold",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: "eclipse",
    name: "ECLIPSE SCREEN",
    city: "Bengaluru",
    area: "Indiranagar",
    description: "A modern destination for unforgettable movie nights.",
    formats: ["2D", "3D", "IMAX"],
    facilities: ["IMAX Screen", "Recliner", "Dolby Atmos", "Parking"],
    screens: 8,
    priceFrom: 240,
    rating: "4.9",
    accent: "burgundy",
    image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: "royale",
    name: "ROYALE PICTURES",
    city: "Mumbai",
    area: "Bandra",
    description: "Premium cinema, curated comfort, and exceptional sound.",
    formats: ["2D", "3D"],
    facilities: ["Premium Lounge", "Recliner", "Food Court"],
    screens: 5,
    priceFrom: 220,
    rating: "4.8",
    accent: "gold",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=85"
  }
];

const showtimeSlots = [
  { time: "10:00 AM", label: "Morning" },
  { time: "01:15 PM", label: "Afternoon" },
  { time: "04:30 PM", label: "Afternoon" },
  { time: "07:45 PM", label: "Evening" },
  { time: "10:30 PM", label: "Late Night" }
];

const demoPrices = {
  "2D": 180,
  "3D": 250,
  "IMAX": 350
};

function getTheatreById(id) {
  return theatres.find(theatre => theatre.id === id);
}

function getDemoShowtimes(theatre, date) {
  return showtimeSlots.map((slot, index) => ({
    ...slot,
    format: theatre.formats[index % theatre.formats.length],
    price: demoPrices[theatre.formats[index % theatre.formats.length]] || theatre.priceFrom,
    availability: index === 2 ? "Filling fast" : "Available"
  }));
}
