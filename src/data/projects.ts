// Import your project images here
import bjelasnica1 from "@/assets/bjelasnica-1.png";
import bjelasnica2 from "@/assets/bjelasnica-2.png";
import bjelasnica3 from "@/assets/bjelasnica-3.png";
import bjelasnica4 from "@/assets/bjelasnica-4.png";
import montessori1 from "@/assets/montessori-1.png";
import montessori2 from "@/assets/montessori-2.png";
import montessori3 from "@/assets/montessori-3.png";

export interface Project {
  id: number;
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
    title: "Bjelasnica Apartman",
    description: "Modern mountain apartment with sophisticated interior design featuring warm wood tones, integrated lighting, and contemporary furnishings.",
    category: "Residential",
    image: bjelasnica1,
    images: [bjelasnica1, bjelasnica2, bjelasnica3, bjelasnica4],
    featured: true,
  },
  {
    id: 2,
    title: "Montessori Igraona",
    description: "Imaginative children's educational playroom designed with Montessori principles, featuring whimsical hot air balloon themed wallpaper, child-sized furniture, and carefully curated learning zones that inspire creativity and independent exploration.",
    category: "Commercial",
    image: montessori1,
    images: [montessori1, montessori2, montessori3],
    featured: true,
  },
];
