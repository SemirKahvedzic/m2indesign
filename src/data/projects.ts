// Import your Instagram project images here
import livingRoom from "@/assets/project-living-room.jpg";
import kitchen from "@/assets/project-kitchen.jpg";
import bedroom from "@/assets/project-bedroom.jpg";
import office from "@/assets/project-office.jpg";

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  featured?: boolean;
}

// Add your Instagram projects here - just import the image and add a new object
export const projects: Project[] = [
  {
    id: 1,
    title: "Living Room",
    description: "Modern minimalist living space",
    category: "Residential",
    image: livingRoom,
    featured: true,
  },
  {
    id: 2,
    title: "Kitchen",
    description: "Contemporary kitchen design",
    category: "Residential",
    image: kitchen,
    featured: true,
  },
  {
    id: 3,
    title: "Bedroom",
    description: "Serene bedroom retreat",
    category: "Residential",
    image: bedroom,
  },
  {
    id: 4,
    title: "Home Office",
    description: "Functional workspace design",
    category: "Residential",
    image: office,
  },
];
