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
  images?: string[];
  imageAlts?: string[];
  featured?: boolean;
}

// Add your projects here
export const projects: Project[] = [
  {
    id: 1,
    slug: "bjelasnica-apartment",
    title: "Bjelašnica Apartment",
    description: "Luxury mountain apartment interior design in Bjelašnica, Bosnia featuring sophisticated spatial planning, warm wood ceiling treatments, integrated ambient lighting, and contemporary Scandinavian-inspired furnishings. This alpine residential project showcases expert space optimization with panoramic mountain views, custom built-in storage solutions, and a harmonious blend of natural materials creating a cozy yet modern retreat.",
    category: "Residential",
    image: bjelasnica1,
    images: [bjelasnica1, bjelasnica2, bjelasnica3, bjelasnica4, bjelasnica5, bjelasnica6, bjelasnica7, bjelasnica8, bjelasnica9, bjelasnica10, bjelasnica11, bjelasnica12],
    imageAlts: [
      "Modern mountain apartment living room with warm wood ceiling and integrated lighting in Bjelašnica, Bosnia",
      "Contemporary open-plan kitchen and dining area with mountain views and natural wood finishes",
      "Cozy bedroom design with panoramic Bjelašnica mountain views and soft neutral textiles",
      "Elegant bathroom interior with modern fixtures and warm wood accents",
      "Living space featuring built-in storage solutions and Scandinavian furniture design",
      "Kitchen detail showing custom cabinetry and integrated appliances",
      "Dining area with natural light and contemporary pendant lighting",
      "Master bedroom with walk-in closet and mountain landscape views",
      "Hallway design with hidden storage and ambient lighting details",
      "Second bedroom with functional layout and modern minimalist decor",
      "Bathroom vanity with designer fixtures and natural stone surfaces",
      "Balcony terrace with mountain panorama and outdoor seating area"
    ],
    featured: true,
  },
  {
    id: 2,
    slug: "montessori-playroom",
    title: "Montessori Playroom",
    description: "Award-worthy Montessori educational playroom design featuring child-centered spatial planning, whimsical hot air balloon themed wall murals, and carefully curated learning zones in Sarajevo. This commercial children's space incorporates low-level furniture, sensory play areas, reading nooks, and organized activity stations that foster creativity, independence, and developmental exploration following Montessori principles.",
    category: "Commercial",
    image: montessori1,
    images: [montessori1, montessori2, montessori3, montessori4, montessori5, montessori6, montessori7, montessori8, montessori9, montessori10, montessori11, montessori12, montessori13, montessori14],
    imageAlts: [
      "Montessori playroom entrance with colorful hot air balloon wall mural and child-sized furniture",
      "Educational play zone with low shelving units and organized learning materials",
      "Reading corner with soft cushions and accessible book display for children",
      "Sensory play area with tactile activities and natural wooden toys",
      "Art station with child-height tables and creative supplies storage",
      "Movement area with soft flooring and climbing elements for active play",
      "Practical life zone featuring child-accessible kitchen play equipment",
      "Quiet corner with cozy seating for rest and individual activities",
      "Nature-inspired learning space with plants and natural materials",
      "Music and rhythm area with age-appropriate instruments display",
      "Building and construction zone with blocks and manipulatives",
      "Dress-up and dramatic play corner with mirror and costume storage",
      "Fine motor skills station with puzzles and threading activities",
      "Outdoor connection area with natural light and garden views"
    ],
    featured: true,
  },
  {
    id: 3,
    slug: "restaurant",
    title: "Restaurant",
    description: "Contemporary restaurant and bar interior design in Sarajevo combining elegant dark accent walls, warm wood elements, and distinctive geometric patterned flooring. This hospitality project features sophisticated ambient lighting design, versatile seating arrangements including intimate booths and communal tables, and a striking bar area with custom millwork perfect for fine dining and social gatherings.",
    category: "Hospitality",
    image: restaurant1,
    images: [restaurant1, restaurant2, restaurant3, restaurant4, restaurant5, restaurant6, restaurant7, restaurant8, restaurant9, restaurant10, restaurant11, restaurant12, restaurant13, restaurant14, restaurant15, restaurant16, restaurant17, restaurant18, restaurant19],
    imageAlts: [
      "Restaurant entrance with dramatic dark accent walls and warm ambient lighting",
      "Main dining room featuring geometric floor tiles and contemporary pendant lights",
      "Bar area with custom millwork, brass details, and illuminated shelving",
      "Intimate dining booth with velvet upholstery and decorative wall panels",
      "Open kitchen view with chef's counter and modern equipment display",
      "Communal dining table with industrial-style chairs and overhead lighting",
      "Wine display wall with temperature-controlled storage and accent lighting",
      "Lounge seating area with comfortable armchairs and coffee tables",
      "Private dining room with elegant chandelier and wood paneling",
      "Restroom interior with designer fixtures and artistic mirror installation",
      "Outdoor terrace seating with weather-resistant furniture and greenery",
      "Host station with welcoming design and reservation management area",
      "Secondary bar counter with cocktail preparation workspace",
      "Ceiling detail showing acoustic panels and integrated track lighting",
      "Corner seating arrangement with window views and natural light",
      "Kitchen pass with expediting station and order management display",
      "Decorative wall installation featuring local artwork and textures",
      "Staircase design connecting dining levels with custom railing",
      "Evening ambiance with dimmed lighting and candle accents"
    ],
    featured: true,
  },
  {
    id: 4,
    slug: "sarajevo-apartment",
    title: "Sarajevo Apartment",
    description: "Luminous urban apartment interior design in Sarajevo showcasing minimalist elegance with a pristine white and light gray color palette. This residential project features contemporary artwork integration, sculptural furniture pieces, floor-to-ceiling windows maximizing natural light, and carefully curated decor creating a serene, sophisticated living environment in the heart of Bosnia's capital.",
    category: "Residential",
    image: sarajevo1,
    images: [sarajevo1, sarajevo2, sarajevo3, sarajevo4, sarajevo5],
    imageAlts: [
      "Bright minimalist living room with floor-to-ceiling windows and white interior design in Sarajevo",
      "Contemporary apartment kitchen with sleek white cabinetry and integrated appliances",
      "Modern bedroom design featuring neutral tones and sculptural bedside lighting",
      "Elegant bathroom with freestanding tub and marble-effect surfaces",
      "Open-plan living and dining area with gallery wall and designer furniture"
    ],
    featured: true,
  },
  {
    id: 5,
    slug: "bedroom",
    title: "Bedroom",
    description: "Serene bedroom interior design showcasing a harmonious blend of soft textures, warm ambient lighting, and thoughtful spatial arrangement. This residential project emphasizes comfort and tranquility with carefully curated luxury bedding, custom headboard design, integrated reading lights, and a calming neutral color palette that promotes rest, relaxation, and quality sleep.",
    category: "Residential",
    image: bedroom1,
    images: [bedroom1, bedroom2, bedroom3, bedroom4, bedroom5, bedroom6, bedroom7],
    imageAlts: [
      "Tranquil master bedroom with upholstered headboard and soft neutral color scheme",
      "Bedroom detail showing luxury bedding layers and decorative throw pillows",
      "Integrated reading nook with ambient lighting and cozy seating",
      "Walk-in closet design with organized storage and full-length mirror",
      "Bedroom window treatment with blackout curtains and sheer panels",
      "Nightstand styling with designer lamp and decorative accessories",
      "Bedroom ceiling detail with cove lighting and architectural interest"
    ],
    featured: true,
  },
  {
    id: 6,
    slug: "trebevic-apartment",
    title: "Trebević Apartment",
    description: "Stunning duplex apartment interior design near Trebević mountain in Sarajevo featuring an open-plan living concept with dramatic floor-to-ceiling windows, a striking floating staircase with wooden treads and glass balustrade, and a cozy fireplace focal point. This luxury residential project harmoniously blends natural wood elements, modern furnishings, and panoramic mountain views.",
    category: "Residential",
    image: trebevic1,
    images: [trebevic1, trebevic2, trebevic3, trebevic4, trebevic5, trebevic6],
    imageAlts: [
      "Duplex apartment living room with floating staircase and Trebević mountain views through floor-to-ceiling windows",
      "Modern fireplace feature wall with built-in wood storage and TV integration",
      "Open kitchen design with island seating and premium appliances in mountain apartment",
      "Upper level mezzanine overlooking double-height living space with natural light",
      "Master suite with panoramic balcony access and mountain landscape views",
      "Bathroom design featuring freestanding tub with scenic window positioning"
    ],
    featured: true,
  },
  {
    id: 7,
    slug: "apartment",
    title: "Apartment",
    description: "Bright and airy modern apartment interior design featuring an open-plan layout with elegant cream-toned furnishings, custom built-in shelving units, and a sophisticated kitchen with warm wood accents. This residential project maximizes natural light through strategic window placement while contemporary artwork and designer lighting add visual interest throughout the space.",
    category: "Residential",
    image: apartment1,
    images: [apartment1, apartment2, apartment3, apartment4],
    imageAlts: [
      "Modern apartment living room with cream furnishings and custom built-in bookshelf wall",
      "Contemporary kitchen design featuring warm wood accents and stone countertops",
      "Dining area with designer chairs and statement pendant lighting fixture",
      "Bedroom interior with upholstered bed frame and coordinated soft furnishings"
    ],
    featured: true,
  },
  {
    id: 8,
    slug: "cafe-1",
    title: "Cafe 1",
    description: "Contemporary cafe interior design in Sarajevo featuring warm ambient lighting, textured terracotta wall treatments, and a sophisticated blend of modern and rustic design elements. This hospitality project showcases cozy banquette seating arrangements, industrial-inspired pendant fixtures, exposed brick details, and an inviting atmosphere perfect for coffee enthusiasts and social gatherings.",
    category: "Hospitality",
    image: cafe1_1,
    images: [cafe1_1, cafe1_2, cafe1_3, cafe1_4, cafe1_5, cafe1_6, cafe1_7],
    imageAlts: [
      "Contemporary cafe entrance with warm terracotta walls and ambient pendant lighting",
      "Coffee bar counter with espresso machine display and pastry case styling",
      "Cozy banquette seating area with textured cushions and small bistro tables",
      "Industrial-style ceiling detail with exposed ductwork and track lighting",
      "Window seating zone with natural light and street views for people watching",
      "Retail merchandise display featuring local coffee beans and cafe accessories",
      "Interior cafe view showing full layout with mixed seating options and warm atmosphere"
    ],
    featured: true,
  },
  {
    id: 9,
    slug: "cafe-2",
    title: "Cafe 2",
    description: "Elegant coffee house interior design featuring distinctive arched wall niches with textured plaster finishes, luxurious teal velvet seating, and warm natural wood tables. This sophisticated hospitality project in Sarajevo combines brass accent strips, lush indoor greenery, and ambient cove lighting to create an inviting, Instagram-worthy atmosphere for relaxation and conversation.",
    category: "Hospitality",
    image: cafe2_1,
    images: [cafe2_1, cafe2_2, cafe2_3, cafe2_4, cafe2_5, cafe2_6, cafe2_7],
    imageAlts: [
      "Elegant cafe interior with arched wall niches and teal velvet seating in Sarajevo",
      "Coffee bar design featuring textured plaster walls and brass detail accents",
      "Intimate seating alcove with curved booth and decorative pendant lighting",
      "Natural wood table arrangement with designer chairs and indoor plants",
      "Cafe ceiling detail showing cove lighting and architectural arched elements",
      "Service counter with pastry display and specialty coffee equipment",
      "Full cafe interior view showcasing luxurious materials and sophisticated ambiance"
    ],
    featured: true,
  },
];
