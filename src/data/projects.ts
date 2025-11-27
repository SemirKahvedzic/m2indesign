// Import your project images here
import bjelasnica1 from "@/assets/bjelasnica-1.png";
import bjelasnica2 from "@/assets/bjelasnica-2.png";
import bjelasnica3 from "@/assets/bjelasnica-3.png";
import bjelasnica4 from "@/assets/bjelasnica-4.png";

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
];
