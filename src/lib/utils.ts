import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Site constants
export const SITE_CONFIG = {
  name: "UPS Consulting Ltd",
  description: "Physical Planning, GIS Specialists, and Land Surveyors. Professional environmental services including EIA, EA, GIS mapping, land subdivisions, and large format printing in Nairobi, Kenya.",
  url: "https://upsconsulting.co.ke", // Update with actual domain
  ogImage: "/images/og-image.jpg",
  links: {
    email: "upslargeformat@gmail.com", // Update with actual email
    phone: "+254 714 259 968", // Update with actual phone
    address: "Ruiru Town, CK Business Center, 4th Floor Room No 165"
  },
  location: {
    city: "Ruiru",
    county: "Kiambu",
    region: "Nairobi Metropolitan"
  }
}

// Service data - Updated with actual services
export const SERVICES = {
  planning: {
    title: "Physical Planning & Master Plans",
    short: "Physical Planning",
    description: "Comprehensive physical planning services including master plans, change of use applications, and land development planning.",
    icon: "🏗️",
    features: ["Master Plans", "Change of Use", "Development Planning"]
  },
  eia: {
    title: "Environmental Impact Assessment (EIA)",
    short: "EIA",
    description: "NEMA licensed Environmental Impact Assessments ensuring compliance with environmental regulations for development projects.",
    icon: "🌍",
    features: ["NEMA License", "Environmental Compliance", "Impact Studies"]
  },
  ea: {
    title: "Environmental Audit (EA)",
    short: "Environmental Audit", 
    description: "Professional environmental audits to evaluate environmental compliance and identify improvement opportunities.",
    icon: "📊",
    features: ["Compliance Audits", "Environmental Reports", "Monitoring"]
  },
  gis: {
    title: "GIS Mapping & Surveying",
    short: "GIS & Surveying",
    description: "Advanced GIS mapping, land surveying, remote sensing, and spatial data analysis services.",
    icon: "🗺️",
    features: ["GIS Mapping", "Land Surveying", "Remote Sensing", "Spatial Analysis"]
  },
  subdivisions: {
    title: "Land Subdivisions",
    short: "Land Subdivisions",
    description: "Professional land subdivision services and land-related advocacy reports.",
    icon: "📐",
    features: ["Property Subdivision", "Legal Documentation", "Advocacy Reports"]
  },
  printing: {
    title: "Large Format Printing",
    short: "Printing Services",
    description: "Large format printing from A4 to A0, blueprints, CAD drawings, and GIS works.",
    icon: "🖨️",
    features: ["A4-A0 Printing", "Blueprints", "CAD & GIS Prints"]
  }
}

// Navigation items
export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" }
]

// Format phone number for display
export function formatPhoneNumber(phone: string): string {
  return phone.replace(/(\+254)(\d{3})(\d{3})(\d{3})/, '$1 $2 $3 $4')
}

// Validate email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Format text for URLs
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
}