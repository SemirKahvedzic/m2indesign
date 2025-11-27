# How to Add Instagram Images to Your Portfolio

## Quick Steps

### 1. Download Images from Instagram
- Go to your Instagram post
- Use browser tools or Instagram's "Save" feature
- Or use tools like [DownloadGram](https://downloadgram.com/) or [Inflact](https://inflact.com/downloader/instagram/photo/)

### 2. Add Images to Your Project

**Place images in:** `src/assets/` folder
- Name them descriptively (e.g., `project-modern-apartment.jpg`)
- Recommended format: JPG or PNG
- Optimize images for web (keep under 2MB if possible)

### 3. Update the Projects Data File

Open `src/data/projects.ts` and:

```typescript
// 1. Import your new image at the top
import modernApartment from "@/assets/project-modern-apartment.jpg";

// 2. Add a new project object to the array
export const projects: Project[] = [
  // ... existing projects
  {
    id: 5, // Use next available ID
    title: "Modern Apartment",
    description: "Sleek urban living space with industrial touches",
    category: "Residential", // or "Commercial", "Hospitality", etc.
    image: modernApartment,
    featured: false, // Set to true for homepage highlights
  },
];
```

### 4. Categories

Projects are automatically filtered by category. Available categories include:
- Residential
- Commercial
- Hospitality
- Office
- Retail
- Custom (add any category you want!)

Just type a new category name in the project object, and it will automatically appear as a filter button.

## Tips

- **Image dimensions**: Aim for landscape images around 1200x900px
- **Consistent style**: Keep similar crops/compositions across projects
- **Descriptions**: Keep them concise but descriptive (1-2 sentences)
- **Order matters**: Projects appear in the order they're listed in the array

## Example: Adding Multiple Projects

```typescript
import project1 from "@/assets/loft-renovation.jpg";
import project2 from "@/assets/cafe-interior.jpg";
import project3 from "@/assets/boutique-hotel.jpg";

export const projects: Project[] = [
  // ... existing projects
  {
    id: 5,
    title: "Industrial Loft Renovation",
    description: "Converting warehouse space into a modern home",
    category: "Residential",
    image: project1,
  },
  {
    id: 6,
    title: "Artisan Café",
    description: "Cozy neighborhood coffee shop with natural materials",
    category: "Commercial",
    image: project2,
  },
  {
    id: 7,
    title: "Boutique Hotel Suite",
    description: "Luxury hospitality design with local character",
    category: "Hospitality",
    image: project3,
    featured: true,
  },
];
```

## Need Help?

Just ask me to add projects for you! You can either:
- Upload images directly in chat
- Provide image URLs
- Describe what you want and I'll generate placeholder images
