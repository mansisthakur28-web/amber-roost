export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "interior" | "coffee" | "food" | "atmosphere";
  aspect: "square" | "portrait" | "landscape";
  featured?: boolean;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "gal-1",
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85",
    alt: "Sunlit cafe seating area with warm timber tables and ambient pendant lighting",
    caption: "The morning light over our wood verandah tables.",
    category: "interior",
    aspect: "landscape",
    featured: true,
  },
  {
    id: "gal-2",
    src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=85",
    alt: "Handcrafted pour-over coffee being gently poured through glass dripper",
    caption: "Pour-over V60 in progress with single-origin beans.",
    category: "coffee",
    aspect: "portrait",
    featured: true,
  },
  {
    id: "gal-3",
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85",
    alt: "Freshly baked sourdough country loaves with golden scored crust",
    caption: "Freshly baked morning sourdough boules out of the oven.",
    category: "food",
    aspect: "landscape",
  },
  {
    id: "gal-4",
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=85",
    alt: "Quiet corner with armchair, brass reading lamp and potted fiddle-leaf fig",
    caption: "The library reading nook designed for long quiet afternoons.",
    category: "interior",
    aspect: "portrait",
  },
  {
    id: "gal-5",
    src: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=1000&q=85",
    alt: "Velvety flat white coffee cup with delicate rosetta latte art on wooden saucer",
    caption: "Silky flat white with velvety microfoam.",
    category: "coffee",
    aspect: "square",
  },
  {
    id: "gal-6",
    src: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85",
    alt: "Thick sourdough avocado toast with edible flowers and toasted sesame seeds",
    caption: "Hass avocado & whipped ricotta tartine on toasted sourdough.",
    category: "food",
    aspect: "landscape",
    featured: true,
  },
  {
    id: "gal-7",
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85",
    alt: "Espresso machine brewing coffee with warm bar counter in background",
    caption: "Our bar team dialling in the morning espresso extraction.",
    category: "coffee",
    aspect: "landscape",
  },
  {
    id: "gal-8",
    src: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1000&q=85",
    alt: "Basque burnt cheesecake slice with caramelized crown on ceramic plate",
    caption: "Basque burnt cheesecake with molten center.",
    category: "food",
    aspect: "square",
  },
  {
    id: "gal-9",
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85",
    alt: "Patio with lush greenery, dappled shade and terracotta planter pots",
    caption: "Our garden verandah framed by monsoon green foliage.",
    category: "atmosphere",
    aspect: "landscape",
  },
  {
    id: "gal-10",
    src: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85",
    alt: "Tall glass of iced cold brew coffee with fresh orange slice and ice cubes",
    caption: "Cold brew tonic with fresh Valencia orange slice.",
    category: "coffee",
    aspect: "portrait",
  },
  {
    id: "gal-11",
    src: "https://images.unsplash.com/photo-1621996346565-e3d5d6281691?auto=format&fit=crop&w=1200&q=85",
    alt: "Freshly tossed tagliatelle pasta with forest mushrooms and fresh herbs",
    caption: "Eggless hand-rolled tagliatelle with sautéed wild mushrooms.",
    category: "food",
    aspect: "landscape",
  },
  {
    id: "gal-12",
    src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=85",
    alt: "Friends gathered around rustic cafe table enjoying coffee and conversation",
    caption: "Evenings at the roost — warm mugs and shared stories.",
    category: "atmosphere",
    aspect: "landscape",
  },
];
