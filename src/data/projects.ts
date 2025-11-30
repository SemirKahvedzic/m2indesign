// Import your project images here
import bjelasnica1 from "@/assets/bjelasnica/bjelasnica-1.png";
import bjelasnica2 from "@/assets/bjelasnica/bjelasnica-2.png";
import bjelasnica3 from "@/assets/bjelasnica/bjelasnica-3.png";
import bjelasnica4 from "@/assets/bjelasnica/bjelasnica-4.png";
import montessori1 from "@/assets/montessori/montessori-1.png";
import montessori2 from "@/assets/montessori/montessori-2.png";
import montessori3 from "@/assets/montessori/montessori-3.png";
import ugostiteljski1 from "@/assets/restaurant/ugostiteljski-1.png";
import ugostiteljski2 from "@/assets/restaurant/ugostiteljski-2.png";
import ugostiteljski3 from "@/assets/restaurant/ugostiteljski-3.png";
import sarajevo1 from "@/assets/sarajevo/sarajevo-1.png";
import sarajevo2 from "@/assets/sarajevo/sarajevo-2.png";
import sarajevo3 from "@/assets/sarajevo/sarajevo-3.png";

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: string;
  image: string;
  images?: string[]; // Multiple images for project gallery
  featured?: boolean;
}

// Add your projects here
export const projects: Project[] = [
  {
    id: 1,
    slug: "bjelasnica-apartment",
    title: "Bjelašnica Apartment",
    description: "Modern mountain apartment with sophisticated interior design featuring warm wood tones, integrated lighting, and contemporary furnishings.",
    category: "Residential",
    image: bjelasnica1,
    images: [bjelasnica1, bjelasnica2, bjelasnica3, bjelasnica4],
    featured: true,
  },
  {
    id: 2,
    slug: "montessori-playroom",
    title: "Montessori Playroom",
    description: "Imaginative children's educational playroom designed with Montessori principles, featuring whimsical hot air balloon themed wallpaper, child-sized furniture, and carefully curated learning zones that inspire creativity and independent exploration.",
    category: "Commercial",
    image: montessori1,
    images: [montessori1, montessori2, montessori3],
    featured: true,
  },
  {
    id: 3,
    slug: "restaurant",
    title: "Restaurant",
    description: "Contemporary cafe and restaurant space combining elegant dark accent walls, warm wood elements, and distinctive patterned flooring. The design creates an inviting atmosphere with sophisticated lighting, versatile seating arrangements, and a striking bar area perfect for both casual dining and social gatherings.",
    category: "Hospitality",
    image: ugostiteljski1,
    images: [ugostiteljski1, ugostiteljski2, ugostiteljski3],
    featured: true,
  },
  {
    id: 4,
    slug: "sarajevo-apartment",
    title: "Sarajevo Apartment",
    description: "Luminous urban apartment showcasing minimalist elegance with a pristine white and light gray palette. Featuring contemporary artwork, sculptural furniture pieces, and floor-to-ceiling windows that flood the space with natural light, creating a serene and sophisticated living environment.",
    category: "Residential",
    image: sarajevo1,
    images: [sarajevo1, sarajevo2, sarajevo3],
    featured: true,
  },
];
