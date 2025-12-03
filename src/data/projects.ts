// Import your project images here
import bjelasnica1 from "@/assets/bjelasnica-1.jpg";
import bjelasnica2 from "@/assets/bjelasnica-2.jpg";
import bjelasnica3 from "@/assets/bjelasnica-3.jpg";
import bjelasnica4 from "@/assets/bjelasnica-4.jpg";
import bjelasnica5 from "@/assets/bjelasnica-5.jpg";
import bjelasnica6 from "@/assets/bjelasnica-6.jpg";
import bjelasnica7 from "@/assets/bjelasnica-7.jpg";
import bjelasnica8 from "@/assets/bjelasnica-8.jpg";
import bjelasnica9 from "@/assets/bjelasnica-9.jpg";
import bjelasnica10 from "@/assets/bjelasnica-10.jpg";
import bjelasnica11 from "@/assets/bjelasnica-11.jpg";
import bjelasnica12 from "@/assets/bjelasnica-12.jpg";
import montessori1 from "@/assets/montessori-1.jpg";
import montessori2 from "@/assets/montessori-2.jpg";
import montessori3 from "@/assets/montessori-3.jpg";
import montessori4 from "@/assets/montessori-4.jpg";
import montessori5 from "@/assets/montessori-5.jpg";
import montessori6 from "@/assets/montessori-6.jpg";
import montessori7 from "@/assets/montessori-7.jpg";
import montessori8 from "@/assets/montessori-8.jpg";
import montessori9 from "@/assets/montessori-9.jpg";
import montessori10 from "@/assets/montessori-10.jpg";
import montessori11 from "@/assets/montessori-11.jpg";
import montessori12 from "@/assets/montessori-12.jpg";
import montessori13 from "@/assets/montessori-13.jpg";
import montessori14 from "@/assets/montessori-14.jpg";
import restaurant1 from "@/assets/restaurant-1.jpg";
import restaurant2 from "@/assets/restaurant-2.jpg";
import restaurant3 from "@/assets/restaurant-3.jpg";
import restaurant4 from "@/assets/restaurant-4.jpg";
import restaurant5 from "@/assets/restaurant-5.jpg";
import restaurant6 from "@/assets/restaurant-6.jpg";
import restaurant7 from "@/assets/restaurant-7.jpg";
import restaurant8 from "@/assets/restaurant-8.jpg";
import restaurant9 from "@/assets/restaurant-9.jpg";
import restaurant10 from "@/assets/restaurant-10.jpg";
import restaurant11 from "@/assets/restaurant-11.jpg";
import restaurant12 from "@/assets/restaurant-12.jpg";
import restaurant13 from "@/assets/restaurant-13.jpg";
import restaurant14 from "@/assets/restaurant-14.jpg";
import restaurant15 from "@/assets/restaurant-15.jpg";
import restaurant16 from "@/assets/restaurant-16.jpg";
import restaurant17 from "@/assets/restaurant-17.jpg";
import restaurant18 from "@/assets/restaurant-18.jpg";
import restaurant19 from "@/assets/restaurant-19.jpg";
import sarajevo1 from "@/assets/sarajevo-1.jpg";
import sarajevo2 from "@/assets/sarajevo-2.jpg";
import sarajevo3 from "@/assets/sarajevo-3.jpg";
import sarajevo4 from "@/assets/sarajevo-4.jpg";
import sarajevo5 from "@/assets/sarajevo-5.jpg";
import bedroom1 from "@/assets/bedroom-1.jpg";
import bedroom2 from "@/assets/bedroom-2.jpg";
import bedroom3 from "@/assets/bedroom-3.jpg";
import bedroom4 from "@/assets/bedroom-4.jpg";
import bedroom5 from "@/assets/bedroom-5.jpg";
import bedroom6 from "@/assets/bedroom-6.jpg";
import bedroom7 from "@/assets/bedroom-7.jpg";
import trebevic1 from "@/assets/trebevic-1.png";
import trebevic2 from "@/assets/trebevic-2.png";
import trebevic3 from "@/assets/trebevic-3.png";
import trebevic4 from "@/assets/trebevic-4.png";
import trebevic5 from "@/assets/trebevic-5.png";
import trebevic6 from "@/assets/trebevic-6.png";
import apartment1 from "@/assets/apartment-1.jpg";
import apartment2 from "@/assets/apartment-2.jpg";
import apartment3 from "@/assets/apartment-3.jpg";
import apartment4 from "@/assets/apartment-4.jpg";
import cafe1_1 from "@/assets/cafe1-1.jpg";
import cafe1_2 from "@/assets/cafe1-2.jpg";
import cafe1_3 from "@/assets/cafe1-3.jpg";
import cafe1_4 from "@/assets/cafe1-4.jpg";
import cafe1_5 from "@/assets/cafe1-5.jpg";
import cafe1_6 from "@/assets/cafe1-6.jpg";
import cafe1_7 from "@/assets/cafe1-7.jpg";
import cafe2_1 from "@/assets/cafe2-1.jpg";
import cafe2_2 from "@/assets/cafe2-2.jpg";
import cafe2_3 from "@/assets/cafe2-3.jpg";
import cafe2_4 from "@/assets/cafe2-4.jpg";
import cafe2_5 from "@/assets/cafe2-5.jpg";
import cafe2_6 from "@/assets/cafe2-6.jpg";
import cafe2_7 from "@/assets/cafe2-7.jpg";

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
    images: [bjelasnica1, bjelasnica2, bjelasnica3, bjelasnica4, bjelasnica5, bjelasnica6, bjelasnica7, bjelasnica8, bjelasnica9, bjelasnica10, bjelasnica11, bjelasnica12],
    featured: true,
  },
  {
    id: 2,
    slug: "montessori-playroom",
    title: "Montessori Playroom",
    description: "Imaginative children's educational playroom designed with Montessori principles, featuring whimsical hot air balloon themed wallpaper, child-sized furniture, and carefully curated learning zones that inspire creativity and independent exploration.",
    category: "Commercial",
    image: montessori1,
    images: [montessori1, montessori2, montessori3, montessori4, montessori5, montessori6, montessori7, montessori8, montessori9, montessori10, montessori11, montessori12, montessori13, montessori14],
    featured: true,
  },
  {
    id: 3,
    slug: "restaurant",
    title: "Restaurant",
    description: "Contemporary cafe and restaurant space combining elegant dark accent walls, warm wood elements, and distinctive patterned flooring. The design creates an inviting atmosphere with sophisticated lighting, versatile seating arrangements, and a striking bar area perfect for both casual dining and social gatherings.",
    category: "Hospitality",
    image: restaurant1,
    images: [restaurant1, restaurant2, restaurant3, restaurant4, restaurant5, restaurant6, restaurant7, restaurant8, restaurant9, restaurant10, restaurant11, restaurant12, restaurant13, restaurant14, restaurant15, restaurant16, restaurant17, restaurant18, restaurant19],
    featured: true,
  },
  {
    id: 4,
    slug: "sarajevo-apartment",
    title: "Sarajevo Apartment",
    description: "Luminous urban apartment showcasing minimalist elegance with a pristine white and light gray palette. Featuring contemporary artwork, sculptural furniture pieces, and floor-to-ceiling windows that flood the space with natural light, creating a serene and sophisticated living environment.",
    category: "Residential",
    image: sarajevo1,
    images: [sarajevo1, sarajevo2, sarajevo3, sarajevo4, sarajevo5],
    featured: true,
  },
  {
    id: 5,
    slug: "bedroom",
    title: "Bedroom",
    description: "Serene bedroom retreat featuring a harmonious blend of soft textures, warm lighting, and thoughtful spatial arrangement. The design emphasizes comfort and tranquility with carefully curated furnishings and a calming color palette that promotes rest and relaxation.",
    category: "Residential",
    image: bedroom1,
    images: [bedroom1, bedroom2, bedroom3, bedroom4, bedroom5, bedroom6, bedroom7],
    featured: true,
  },
  {
    id: 6,
    slug: "trebevic-apartment",
    title: "Trebević Apartment",
    description: "Stunning duplex apartment near Trebević mountain featuring an open-plan living space with dramatic floor-to-ceiling windows, a striking floating staircase with wooden treads, and a cozy fireplace. The design harmoniously blends natural wood elements, modern furnishings, and panoramic mountain views.",
    category: "Residential",
    image: trebevic1,
    images: [trebevic1, trebevic2, trebevic3, trebevic4, trebevic5, trebevic6],
    featured: true,
  },
  {
    id: 7,
    slug: "apartment",
    title: "Apartment",
    description: "Bright and airy modern apartment featuring an open-plan layout with elegant cream-toned furnishings, custom built-in shelving, and a sophisticated kitchen with warm wood accents. Floor-to-ceiling windows fill the space with natural light while contemporary artwork adds visual interest.",
    category: "Residential",
    image: apartment1,
    images: [apartment1, apartment2, apartment3, apartment4],
    featured: true,
  },
  {
    id: 8,
    slug: "cafe-1",
    title: "Cafe 1",
    description: "Contemporary cafe space featuring warm ambient lighting, textured wall treatments, and a blend of modern and rustic design elements. The interior showcases cozy seating arrangements, industrial-inspired fixtures, and a welcoming atmosphere perfect for coffee enthusiasts and social gatherings.",
    category: "Hospitality",
    image: cafe1_1,
    images: [cafe1_1, cafe1_2, cafe1_3, cafe1_4, cafe1_5, cafe1_6, cafe1_7],
    featured: true,
  },
  {
    id: 9,
    slug: "cafe-2",
    title: "Cafe 2",
    description: "Elegant coffee house featuring distinctive arched wall niches with textured plaster finishes, luxurious teal velvet seating, and warm natural wood tables. The sophisticated design combines brass accent strips, lush greenery, and ambient cove lighting to create an inviting atmosphere for relaxation and conversation.",
    category: "Hospitality",
    image: cafe2_1,
    images: [cafe2_1, cafe2_2, cafe2_3, cafe2_4, cafe2_5, cafe2_6, cafe2_7],
    featured: true,
  },
];
