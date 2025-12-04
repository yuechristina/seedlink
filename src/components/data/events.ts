export interface EventData {
  id: string;
  title: string;
  date: string;
  time: string;
  endTime: string;
  location: string;
  locationDetails: string;
  distance: string;
  price: string;
  image: string;
  host: {
    name: string;
    initial: string;
  };
  tags: string[];
  description: string[];
  attendeeCount: number;
  maybeCount: number;
  attendees: Array<{
    initial: string;
    name: string;
  }>;
}

export const eventsData: Record<string, EventData> = {
  "indie-night": {
    id: "indie-night",
    title: "Indie Night",
    date: "Friday, Nov 22",
    time: "8:00 PM",
    endTime: "11:30 PM",
    location: "The Chapel",
    locationDetails: "777 Valencia St, Mission · 1.2 mi away",
    distance: "1.2 mi",
    price: "Free",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&auto=format&fit=crop",
    host: {
      name: "Marcus",
      initial: "M",
    },
    tags: ["Music", "Indie", "Nightlife"],
    description: [
      "Join us for an unforgettable night of indie music! 🎸",
      "We're bringing together the best local indie bands for a night of live performances in the heart of the Mission. The Chapel's incredible acoustics and intimate atmosphere make it the perfect venue for discovering new music and connecting with fellow music lovers.",
      "Whether you're into alternative rock, indie folk, or experimental sounds, there's something for everyone. Come solo or bring friends—either way, you'll leave with new connections and great memories.",
    ],
    attendeeCount: 24,
    maybeCount: 8,
    attendees: [
      { initial: "S", name: "Shryas" },
      { initial: "L", name: "Luna" },
      { initial: "K", name: "Kenya" },
      { initial: "J", name: "Jeongmin" },
      { initial: "A", name: "Alistair" },
      { initial: "E", name: "Eva" },
    ],
  },
  "designer-coffee": {
    id: "designer-coffee",
    title: "Designer Coffee Chat @ SoMa",
    date: "Saturday, Nov 23",
    time: "10:00 AM",
    endTime: "12:00 PM",
    location: "Blue Bottle Coffee",
    locationDetails: "66 Mint St, SoMa · 0.8 mi away",
    distance: "0.8 mi",
    price: "Free",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&auto=format&fit=crop",
    host: {
      name: "Shanna",
      initial: "S",
    },
    tags: ["Design", "Coffee", "Networking"],
    description: [
      "Get ready for casual coffee connections! ☕",
      "This morning meetup is perfect for designers new to the city. We'll grab specialty brews, chat about our craft, and maybe discover your next creative collaboration.",
      "Whether you're a UX designer fresh out of school or switching careers into product design, this is your space to connect and grow.",
    ],
    attendeeCount: 64,
    maybeCount: 11,
    attendees: [
      { initial: "S", name: "Shryas" },
      { initial: "R", name: "Running (Eva)" },
      { initial: "P", name: "Precious" },
      { initial: "K", name: "Kenya" },
      { initial: "J", name: "Jeongmin" },
      { initial: "A", name: "Alistair" },
    ],
  },
};
