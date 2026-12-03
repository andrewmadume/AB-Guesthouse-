// Add only business-approved information. Empty entries remain unpublished.
export const site = {
  name: "AB Guesthouse",
  tagline: "A beautifully considered stay",
  mfaroBookingUrl: "YOUR_MFAROBOOKING_URL",
  telephone: "",
  whatsapp: "",
  email: "",
  address: "",
  operatingHours: "",
  mapsEmbedUrl: "",
  social: [] as { name: string; url: string }[],
  // Public enquiry endpoint; never put service credentials in this file.
  enquiryEndpoint: "",
  // Set to the final HTTPS origin (without trailing slash) before indexing.
  siteUrl: "https://andrewmadume.github.io/AB-Guesthouse-",
};
export type Room = {
  slug: string;
  name: string;
  description: string;
  image: string;
  images: string[];
  beds?: string;
  capacity?: number;
  size?: string;
  facilities: string[];
  bathroom?: string;
  entertainment?: string;
  climate?: string;
  complimentary?: string;
};
export const rooms: Room[] = [];
export const facilities: {
  name: string;
  description: string;
  image?: string;
}[] = [];
export const experiences: {
  name: string;
  description: string;
  image?: string;
}[] = [];
export const testimonials: {
  name: string;
  text: string;
  verifiedRating?: number;
}[] = [];
export const galleryCategories = [
  "Exterior & Property",
  "Luxury Bedrooms",
  "Suites",
  "Bathrooms",
  "Lounge & Reception",
  "Dining & Breakfast",
  "Swimming Pool",
  "Outdoor Spaces",
  "Guest Experiences",
];
// Temporary Unsplash photography, NOT photographs of AB Guesthouse.
export const gallery = [
  {
    id: "photo-1611892440504-42a792e24d32",
    category: "Luxury Bedrooms",
    alt: "Illustrative bedroom with soft neutral linens and warm lighting",
  },
  {
    id: "photo-1600210492486-724fe5c67fb0",
    category: "Lounge & Reception",
    alt: "Illustrative lounge with natural textures and generous seating",
  },
  {
    id: "photo-1613977257363-707ba9348227",
    category: "Exterior & Property",
    alt: "Illustrative contemporary residence surrounded by greenery",
  },
  {
    id: "photo-1571896349842-33c89424de2d",
    category: "Swimming Pool",
    alt: "Illustrative resort pool with sun loungers",
  },
  {
    id: "photo-1566665797739-1674de7a421a",
    category: "Luxury Bedrooms",
    alt: "Illustrative bedroom with a neatly dressed bed",
  },
  {
    id: "photo-1600607687939-ce8a6c25118c",
    category: "Bathrooms",
    alt: "Illustrative bathroom with refined neutral finishes",
  },
];
export const photo = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=72`;
