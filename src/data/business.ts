export interface BusinessConfig {
  name: string;
  category: string;
  location: string;
  address: string;
  rating: number;
  reviewCount: number;
  phone: string;     // Configurable phone number (e.g. "+91XXXXXXXXXX")
  whatsapp: string;  // Configurable WhatsApp link/phone (e.g. "+91XXXXXXXXXX")
  email: string;     // Configurable email address
  googleMapsUrl: string; // Configurable Google Maps Embed or URL link
  openingHours: string;
}

export const business: BusinessConfig = {
  name: "RMB Waran Interiors",
  category: "Interior Designer",
  location: "Chennai, Tamil Nadu",
  address: "No. 6/416, Sakthi Nagar, 4th Cross Street, Poondhandalam, Chennai, Tamil Nadu",
  rating: 5.0,
  reviewCount: 14,
  phone: "", // Keep empty for development placeholders, user can configure here
  whatsapp: "", // Keep empty for development placeholders, user can configure here
  email: "", // Keep empty for development placeholders, user can configure here
  googleMapsUrl: "", // Keep empty for development placeholders, user can configure here
  openingHours: "Monday - Saturday: 9:00 AM - 6:00 PM"
};
