export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isChefSpecial?: boolean;
  allergens?: string[];
  image?: string;
  tags?: string[];
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export interface MenuBookPage {
  pageNumber: number;
  categoryTitle: string;
  categorySubtitle?: string;
  type: "cover" | "menu" | "specials" | "backcover";
  heroImage?: string;
  items?: MenuItem[];
  notes?: string;
}

export const menuCategories: MenuCategory[] = [
  {
    id: "hot-coffee",
    title: "Specialty Hot Coffee",
    subtitle: "Direct-trade Arabica roasted in small batches, pulled on our manual pressure espresso machine.",
    items: [
      {
        id: "double-espresso",
        name: "Double Shot Espresso",
        description: "Intense, syrupy extraction with notes of dark cocoa and dried fig. 100% Chikmagalur washed Arabica.",
        price: 130,
        category: "hot-coffee",
        isVegetarian: true,
        isVegan: true,
        tags: ["Single Origin"],
      },
      {
        id: "cortado",
        name: "Spanish Cortado",
        description: "Equal parts double espresso and silky warm textured milk. Served in a 130ml tempered gibraltar glass.",
        price: 160,
        category: "hot-coffee",
        isVegetarian: true,
        isChefSpecial: true,
        tags: ["Barista Favorite"],
      },
      {
        id: "flat-white",
        name: "Velvet Flat White",
        description: "Ristretto double shot blended with micro-foamed farm milk. Rich, creamy, sweet natural profile.",
        price: 180,
        category: "hot-coffee",
        isVegetarian: true,
        image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80",
        tags: ["Best Seller"],
      },
      {
        id: "amber-cappuccino",
        name: "Amber House Cappuccino",
        description: "Classic 1:1:1 proportion with dense wet foam, dusted with pure single-estate Kerala cacao powder.",
        price: 170,
        category: "hot-coffee",
        isVegetarian: true,
      },
      {
        id: "v60-pourover",
        name: "Manual V60 Pour-Over",
        description: "Slow, precision-dripped single origin batch. Clean clarity highlighting bright citrus and jasmine notes.",
        price: 210,
        category: "hot-coffee",
        isVegetarian: true,
        isVegan: true,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
        tags: ["Single Origin", "Slow Brew"],
      },
      {
        id: "spanish-latte",
        name: "Dulce Spanish Latte",
        description: "Fresh espresso paired with slow-condensed milk and warm whole milk with a hint of whole Madagascar vanilla.",
        price: 210,
        category: "hot-coffee",
        isVegetarian: true,
      },
    ],
  },
  {
    id: "cold-brews",
    title: "Chilled Brews & Coolers",
    subtitle: "Steeped cold for 20 hours or shaken over ice for restorative afternoons.",
    items: [
      {
        id: "classic-cold-brew",
        name: "20-Hour Nitro Steep Cold Brew",
        description: "Slow cold steeped using coarse-ground high-altitude estate beans. Low acidity, chocolate undertone.",
        price: 190,
        category: "cold-brews",
        isVegetarian: true,
        isVegan: true,
      },
      {
        id: "citrus-tonic-brew",
        name: "Cold Brew Tonic & Valencia Orange",
        description: "Signature cold brew poured over craft Indian tonic water, fresh orange zest and crushed rosemary.",
        price: 230,
        category: "cold-brews",
        isVegetarian: true,
        isVegan: true,
        isChefSpecial: true,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
        tags: ["Signature"],
      },
      {
        id: "vietnamese-iced-coffee",
        name: "Hanoi Style Shaken Iced Coffee",
        description: "Dark dark roasted blend brewed through traditional phin filter over sweetened condensed milk and ice.",
        price: 220,
        category: "cold-brews",
        isVegetarian: true,
        tags: ["Staff Pick"],
      },
      {
        id: "hibiscus-mint-sparkler",
        name: "Wild Hibiscus & Pomegranate Fizz",
        description: "Sundried Nilgiri organic hibiscus flowers cold-infused with crushed mint, pomegranate arils, and sparkling water.",
        price: 190,
        category: "cold-brews",
        isVegetarian: true,
        isVegan: true,
      },
    ],
  },
  {
    id: "artisanal-teas",
    title: "Loose Leaf Teas & Infusions",
    subtitle: "Estate plucks from Darjeeling, Assam & Nilgiris served in unglazed stoneware.",
    items: [
      {
        id: "first-flush-darjeeling",
        name: "Darjeeling First Flush Muskatel",
        description: "Single-estate spring harvest with delicate amber hue, floral muscatel perfume and crisp finish.",
        price: 170,
        category: "artisanal-teas",
        isVegetarian: true,
        isVegan: true,
      },
      {
        id: "kashmiri-saffron-kahwa",
        name: "Artisan Saffron & Almond Kahwa",
        description: "Whole green tea leaves brewed with crushed green cardamom, cinnamon, slivered almonds and pure Pampore saffron.",
        price: 200,
        category: "artisanal-teas",
        isVegetarian: true,
        isVegan: true,
        isChefSpecial: true,
        tags: ["Heritage"],
      },
      {
        id: "chamomile-lavender-tisane",
        name: "Egyptian Chamomile & Lavender",
        description: "Caffeine-free whole flower tisane. Naturally calming, fragrant and soothing.",
        price: 180,
        category: "artisanal-teas",
        isVegetarian: true,
        isVegan: true,
      },
    ],
  },
  {
    id: "sourdough-toasties",
    title: "Sourdough Tartines & Melts",
    subtitle: "Baked on 36-hour cold-fermented wild sourdough with local artisan cheeses.",
    items: [
      {
        id: "avocado-stracciatella",
        name: "Hass Avocado & Lemon Ricotta Tartine",
        description: "Thick slice of toasted sourdough topped with whipped lemon ricotta, crushed Hass avocado, toasted pumpkin seeds and chili flakes.",
        price: 280,
        category: "sourdough-toasties",
        isVegetarian: true,
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
        tags: ["Customer Favorite"],
      },
      {
        id: "truffled-mushroom-brioche",
        name: "Pan-Seared Portobello & Truffle Toast",
        description: "Shimeji and button mushrooms sautéed in garlic thyme butter, smoked provolone cheese, finished with cold-pressed truffle oil.",
        price: 310,
        category: "sourdough-toasties",
        isVegetarian: true,
        isChefSpecial: true,
      },
      {
        id: "four-cheese-jalapeno-melt",
        name: "Smoked Cheddar & Jalapeño Sourdough Melt",
        description: "Sharp aged cheddar, mozzarella, gouda, and pickled jalapeños grilled in salted cultured butter until deeply golden.",
        price: 260,
        category: "sourdough-toasties",
        isVegetarian: true,
      },
      {
        id: "roasted-tomato-burrata",
        name: "Heirloom Tomato & Buffalo Burrata Melt",
        description: "Confit heirloom tomatoes, creamy artisanal burrata ball, cold-pressed basil olive oil and aged balsamic glaze.",
        price: 340,
        category: "sourdough-toasties",
        isVegetarian: true,
        tags: ["Chef Special"],
      },
    ],
  },
  {
    id: "pasta-bowls",
    title: "Handcrafted Pastas & Bowls",
    subtitle: "Fresh durum pasta rolled daily and wholesome warm grain bowls.",
    items: [
      {
        id: "wild-mushroom-tagliatelle",
        name: "Handmade Tagliatelle ai Funghi",
        description: "Eggless durum wheat tagliatelle tossed in slow-reduced porcini mushroom stock, garlic, parmesan and fresh Italian parsley.",
        price: 360,
        category: "pasta-bowls",
        isVegetarian: true,
        image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281691?auto=format&fit=crop&w=800&q=80",
        tags: ["Signature"],
      },
      {
        id: "aglio-olio-peperoncino",
        name: "Spaghetti Aglio, Olio e Peperoncino",
        description: "Toasted garlic slivers, spicy birds eye chili, extra virgin cold-pressed olive oil, roasted black olives and kalamata tapenade.",
        price: 320,
        category: "pasta-bowls",
        isVegetarian: true,
        isVegan: true,
      },
      {
        id: "mediterranean-quinoa-bowl",
        name: "Roasted Veg & Chickpea Quinoa Harvest",
        description: "Fluffy tri-color quinoa, charred bell peppers, spiced roasted chickpeas, kalamata olives, pickled shallots and creamy tahini lemon dressing.",
        price: 310,
        category: "pasta-bowls",
        isVegetarian: true,
        isVegan: true,
      },
    ],
  },
  {
    id: "desserts-bakes",
    title: "Bakery & Sweet Finishes",
    subtitle: "All desserts crafted in-house using French butter, Belgian cocoa, and unrefined sugars.",
    items: [
      {
        id: "basque-cheesecake",
        name: "Caramelized Basque Burnt Cheesecake",
        description: "Velvety, molten center with a dark caramelized exterior. Made with pure cream cheese and vanilla bean paste.",
        price: 240,
        category: "desserts-bakes",
        isVegetarian: true,
        isChefSpecial: true,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
        tags: ["Must Try"],
      },
      {
        id: "sea-salt-ganache-tart",
        name: "70% Dark Callebaut & Sea Salt Tart",
        description: "Buttery almond sable crust filled with rich bittersweet chocolate ganache, sprinkled with crunchy Maldon sea salt flakes.",
        price: 220,
        category: "desserts-bakes",
        isVegetarian: true,
      },
      {
        id: "warm-almond-croissant",
        name: "Twice-Baked Almond Frangipane Croissant",
        description: "Flaky laminated butter croissant soaked in orange blossom syrup, loaded with creamy almond paste and toasted almond flakes.",
        price: 190,
        category: "desserts-bakes",
        isVegetarian: true,
      },
      {
        id: "tiramisu-classico",
        name: "Cold Brew Tiramisù Classico",
        description: "Savoiardi sponge dipped in our 20-hour cold brew, layered with whipped mascarpone cream and generous cocoa dust.",
        price: 250,
        category: "desserts-bakes",
        isVegetarian: true,
        tags: ["House Favorite"],
      },
    ],
  },
];

// Pages specifically organized for the 8-Page Interactive Menu Book
export const menuBookPages: MenuBookPage[] = [
  {
    pageNumber: 1,
    type: "cover",
    categoryTitle: "Menu Cover",
    notes: "Estd 2022 · Bhopal",
  },
  {
    pageNumber: 2,
    type: "menu",
    categoryTitle: "Specialty Hot Coffee",
    categorySubtitle: "100% Single-Origin Arabica · Western Ghats Estates",
    items: menuCategories[0].items,
  },
  {
    pageNumber: 3,
    type: "menu",
    categoryTitle: "Cold Brews & Coolers",
    categorySubtitle: "Slow Steeped for 20 Hours · Refreshing & Bright",
    items: menuCategories[1].items,
  },
  {
    pageNumber: 4,
    type: "menu",
    categoryTitle: "Artisanal Teas & Tisanes",
    categorySubtitle: "Estate Harvests from Darjeeling & the Nilgiris",
    items: menuCategories[2].items,
  },
  {
    pageNumber: 5,
    type: "menu",
    categoryTitle: "Sourdough Toasties & Melts",
    categorySubtitle: "36-Hour Naturally Fermented Country Sourdough",
    items: menuCategories[3].items,
  },
  {
    pageNumber: 6,
    type: "menu",
    categoryTitle: "Handmade Pastas & Grain Bowls",
    categorySubtitle: "Fresh Semolina Durum Dough & Farm Produce",
    items: menuCategories[4].items,
  },
  {
    pageNumber: 7,
    type: "specials",
    categoryTitle: "Bakes & Sweet Indulgences",
    categorySubtitle: "Small Batch Pastry · Pure Butter & Dark Cocoa",
    items: menuCategories[5].items,
  },
  {
    pageNumber: 8,
    type: "backcover",
    categoryTitle: "Hospitality & Origins",
    notes: "The Amber Roost, Arera Colony, Bhopal",
  },
];
