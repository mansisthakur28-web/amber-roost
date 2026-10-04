export interface CafeHours {
  days: string;
  time: string;
}

export interface CafeConfig {
  name: string;
  tagline: string;
  subTagline: string;
  storyHeading: string;
  storyP1: string;
  storyP2: string;
  storyP3: string;
  phone: string;
  displayPhone: string;
  whatsapp: string;
  displayWhatsapp: string;
  email: string;
  address: {
    line1: string;
    line2: string;
    area: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMaps: {
    locationUrl: string;
    directionsUrl: string;
    embedUrl: string;
  };
  social: {
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string;
  };
  hours: CafeHours[];
  holidayHours: string;
  amenities: {
    name: string;
    description: string;
  }[];
  attributes: {
    title: string;
    description: string;
  }[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
  };
}

export const cafeConfig: CafeConfig = {
  name: "The Amber Roost",
  tagline: "Coffee, conversations & slow afternoons.",
  subTagline: "Artisan Coffee Roasters, Sourdough Bakes & Seasonal Kitchen in Arera Colony, Bhopal.",
  storyHeading: "A quiet celebration of good beans, honest food, and time well spent.",
  storyP1: "The Amber Roost began with a simple craving: a sanctuary away from the city's frantic pace where coffee is treated with reverence, bread is naturally fermented with patience, and conversations are never rushed.",
  storyP2: "We source single-origin specialty Arabica directly from organic shade-grown estates in the Western Ghats (Chikmagalur & Coorg), roasting small batches in-house to celebrate origin profiles. Our sourdough loaves undergo a 36-hour wild cold-ferment, baked fresh at dawn every single morning.",
  storyP3: "Whether you drop by for an early morning espresso on the sunlit verandah, settle into a book nook with a cortado, or share evening small plates with friends, you are welcome here.",
  phone: "+917554928841",
  displayPhone: "+91 (0755) 492-8841",
  whatsapp: "919826012345",
  displayWhatsapp: "+91 98260 12345",
  email: "hello@amberroostcafe.in",
  address: {
    line1: "Plot 14, E-4, Arera Colony",
    line2: "Opposite Silver Birch Park",
    area: "Arera Colony",
    city: "Bhopal",
    state: "Madhya Pradesh",
    postalCode: "462016",
    country: "India",
    landmark: "2 mins from Bittan Market & 10 mins from Shahpura Lake",
  },
  geo: {
    latitude: 23.2167,
    longitude: 77.4326,
  },
  googleMaps: {
    // Replace with exact cafe Google Maps link
    locationUrl: "https://maps.google.com/?q=Arera+Colony+Bhopal+Madhya+Pradesh",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Arera+Colony,+Bhopal,+Madhya+Pradesh+462016",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14668.653496058985!2d77.4253303!3d23.2167098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c42502758dbaf%3A0xbce5c73297f6c382!2sE-4%2C%20Arera%20Colony%2C%20Bhopal%2C%20Madhya%20Pradesh%20462016!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },
  social: {
    instagramUrl: "https://instagram.com/theamberroost",
    instagramHandle: "@theamberroost",
    facebookUrl: "https://facebook.com/theamberroostcafe",
  },
  hours: [
    { days: "Monday – Thursday", time: "8:00 AM – 10:30 PM" },
    { days: "Friday – Sunday", time: "8:00 AM – 11:30 PM" },
  ],
  holidayHours: "Open all national holidays (special brunch menu 9 AM – 3 PM)",
  amenities: [
    { name: "Verandah & Garden", description: "Lush outdoor seating nestled in native plants" },
    { name: "High-Speed Wi-Fi", description: "Quiet ergonomic corners with ample power outlets" },
    { name: "Pet Friendly", description: "Water bowls & healthy pup treats on the patio" },
    { name: "Dedicated Parking", description: "Easy parking space right in front of the cafe" },
  ],
  attributes: [
    {
      title: "Specialty Roasted Beans",
      description: "Direct-trade 100% Arabica from Chikmagalur & Biligirirangana Hills, dialled in daily.",
    },
    {
      title: "36-Hour Sourdough",
      description: "Natural wild fermentation, unbleached stoneground flours, baked fresh daily.",
    },
    {
      title: "Clean, Honest Sourcing",
      description: "Locally sourced Malwa farm dairy, cold-pressed oils, and no artificial sweeteners or syrups.",
    },
    {
      title: "Slow Space & Community",
      description: "A warm, sunlit haven for book lovers, writers, quiet brainstorms, and slow conversations.",
    },
  ],
  seo: {
    title: "The Amber Roost | Specialty Coffee & Sourdough Kitchen in Bhopal",
    description: "Experience handcrafted pour-overs, single-origin espresso, freshly baked sourdough, and slow conversations at The Amber Roost in Arera Colony, Bhopal.",
    keywords: [
      "cafe in Bhopal",
      "specialty coffee Bhopal",
      "best cafe in Arera Colony",
      "sourdough bakery Bhopal",
      "aesthetic cafe Bhopal",
      "work friendly cafe Bhopal",
      "artisan coffee shop",
    ],
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://amberroostcafe.in",
  },
};
