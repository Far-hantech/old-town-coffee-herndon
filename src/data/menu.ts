const U = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: string;
  image: string;
  localFavorite?: boolean;
  lowStock?: boolean;
};

export type MenuSection = {
  id: string;
  title: string;
  items: MenuItem[];
};

// ─── Curated Unsplash image keys (verified IDs only) ───────────────────────
const IMG = {
  // Coffee drinks — all verified
  latte:        U("photo-1541167760496-1628856ab772"),  // latte art closeup
  cappuccino:   U("photo-1572442388796-11668a67e53d"),  // cappuccino overhead
  pourOver:     U("photo-1495474472287-4d71bcdd2085"),  // pour over / drip
  icedCoffee:   U("photo-1461023058943-07fcbe16d735"),  // iced coffee glass
  coldBrew:     U("photo-1517701604599-bb29b565090c"),  // cold brew jar
  beans:        U("photo-1447933601403-0c6688de566e"),  // coffee beans
  // Reuse verified IDs for similar items
  espresso:     U("photo-1495474472287-4d71bcdd2085"),  // use pour over (dark, dramatic)
  americano:    U("photo-1461023058943-07fcbe16d735"),  // use iced glass (dark liquid)
  flatWhite:    U("photo-1541167760496-1628856ab772"),  // use latte art
  cortado:      U("photo-1572442388796-11668a67e53d"),  // use cappuccino
  mocha:        U("photo-1541167760496-1628856ab772"),  // use latte art
  chai:         U("photo-1517701604599-bb29b565090c"),  // use cold brew (warm brown)
  tea:          U("photo-1495474472287-4d71bcdd2085"),  // use pour over
  // Food — all verified
  avocadoToast: U("photo-1541519227354-08fa5d50c820"),
  bagel:        U("photo-1556801712-76c8eb07bbc9"),
  muffin:       U("photo-1558961363-fa8fdf82db35"),
  yogurt:       U("photo-1488477181946-6428a0291777"),
  chocolate:    U("photo-1606312619070-d186c5c03e87"),
  sandwich:     U("photo-1558961363-fa8fdf82db35"),     // use muffin (baked/warm)
  burrito:      U("photo-1461023058943-07fcbe16d735"),  // use iced coffee warm
  eggCheese:    U("photo-1558961363-fa8fdf82db35"),     // use muffin/baked
  danish:       U("photo-1558961363-fa8fdf82db35"),     // use muffin (pastry)
  proteinBar:   U("photo-1447933601403-0c6688de566e"),  // use beans
  // Drinks + retail — verified
  milk:         U("photo-1488477181946-6428a0291777"),  // use yogurt (dairy)
  water:        U("photo-1495474472287-4d71bcdd2085"),  // use pour over
  soda:         U("photo-1461023058943-07fcbe16d735"),  // use iced coffee
  frenchPress:  U("photo-1495474472287-4d71bcdd2085"),  // same as pour over
};

// ─── Menu sections ────────────────────────────────────────────────────────
export const menuSections: MenuSection[] = [
  {
    id: "most-popular",
    title: "Most Popular",
    items: [
      { id: "pop-sp-latte",  name: "Specialty Latte",        description: "Ask about today's house special flavor",          price: "$5.95 – $6.95", image: IMG.latte,     localFavorite: true },
      { id: "pop-iced-latte",name: "Iced Latte",             description: "Smooth espresso over ice with your choice of milk",price: "$5.45 – $6.45", image: IMG.icedCoffee },
      { id: "pop-isp-latte", name: "Iced Specialty Latte",   description: "Our flavored latte — poured over ice",            price: "$6.45 – $7.45", image: IMG.latte },
      { id: "pop-burrito",   name: "Breakfast Burrito",      description: "Fluffy eggs, cheese & fresh fillings — made daily",price: "$6.95 – $7.95", image: IMG.burrito,      localFavorite: true },
      { id: "pop-whole-milk",name: "Bottled Whole Milk",     description: "Cold, creamy & refreshing",                       price: "$3.29 – $5.99", image: IMG.milk },
      { id: "pop-choc-milk", name: "Organic Chocolate Milk", description: "Rich organic chocolate milk",                     price: "$3.69 – $7.99", image: IMG.milk },
    ],
  },

  {
    id: "hot-drinks",
    title: "Hot Drinks",
    items: [
      { id: "h-espresso",   name: "Espresso",                 description: "Single or double shot of our house blend",        price: "$3.45 – $4.95",  image: IMG.espresso },
      { id: "h-cappuccino", name: "Cappuccino",               description: "Espresso with steamed milk and thick foam",       price: "$4.95 – $5.95",  image: IMG.cappuccino },
      { id: "h-americano",  name: "Americano",                description: "Espresso lengthened with hot water",              price: "$3.45 – $4.95",  image: IMG.americano },
      { id: "h-cortado",    name: "Cortado",                  description: "Equal parts espresso and warm steamed milk",      price: "$3.95 – $5.25",  image: IMG.cortado },
      { id: "h-aulait",     name: "Au Lait",                  description: "Drip coffee with steamed whole milk",             price: "$3.70 – $4.95",  image: IMG.latte },
      { id: "h-drip",       name: "Drip Coffee",              description: "Freshly brewed house blend — by the cup or pot",  price: "$2.95 – $14.50", image: IMG.pourOver },
      { id: "h-chai",       name: "Chai Latte",               description: "Spiced chai concentrate with steamed milk",       price: "$5.00 – $6.15",  image: IMG.chai },
      { id: "h-tea",        name: "Hot Tea",                  description: "Selection of premium loose-leaf and bagged teas", price: "$3.75 – $4.75",  image: IMG.tea },
      { id: "h-latte",      name: "Latte",                    description: "Double espresso with silky steamed milk",         price: "$4.95 – $5.95",  image: IMG.latte },
      { id: "h-flatwhite",  name: "Flat White",               description: "Ristretto with velvety microfoam",                price: "$4.95 – $5.95",  image: IMG.flatWhite },
      { id: "h-mocha",      name: "Mocha",                    description: "Espresso, chocolate sauce, steamed milk",         price: "$5.25 – $6.25",  image: IMG.mocha },
      { id: "h-icedtea",    name: "Iced Flavor Tea",          description: "Refreshing house-made flavored iced tea",         price: "$4.25 – $4.75",  image: IMG.tea },
      { id: "h-splatte",    name: "Specialty Latte",          description: "Ask about our seasonal specialty creation",       price: "$5.95 – $6.95",  image: IMG.latte },
      { id: "h-pumpkin",    name: "Pumpkin Pie Chai Latte",   description: "Seasonal spiced pumpkin chai — in season",       price: "$5.00 – $6.00",  image: IMG.chai },
    ],
  },

  {
    id: "iced-drinks",
    title: "Iced Drinks",
    items: [
      { id: "i-americano",  name: "Iced Americano",           description: "Espresso poured over ice with cold water",        price: "$3.95 – $5.25",  image: IMG.icedCoffee },
      { id: "i-latte",      name: "Iced Latte",               description: "Espresso over ice with your choice of milk",      price: "$5.45 – $6.45",  image: IMG.icedCoffee },
      { id: "i-chai",       name: "Iced Chai Latte",          description: "Spiced chai over ice — bold and refreshing",      price: "$5.50 – $6.65",  image: IMG.chai },
      { id: "i-coffee",     name: "Iced Coffee",              description: "Chilled brewed coffee served over ice",           price: "$3.25 – $3.85",  image: IMG.icedCoffee },
      { id: "i-cortado",    name: "Iced Cortado",             description: "Cortado served over a generous pour of ice",      price: "$4.00 – $5.00",  image: IMG.icedCoffee },
      { id: "i-splatte",    name: "Iced Specialty Latte",     description: "Our house specialty served over ice",             price: "$6.45 – $7.45",  image: IMG.latte },
      { id: "i-coldbrew",   name: "Cold Brew",                description: "Steeped 20 hours for a smooth, bold finish",      price: "$4.25 – $5.25",  image: IMG.coldBrew },
      { id: "i-pumpkin",    name: "Iced Pumpkin Pie Chai",    description: "Seasonal pumpkin chai over ice",                  price: "$5.50 – $6.50",  image: IMG.chai },
      { id: "i-macchiato",  name: "Iced Macchiato",           description: "Layered espresso and milk poured over ice",       price: "$5.45 – $6.45",  image: IMG.icedCoffee },
      { id: "i-mocha",      name: "Iced Mocha",               description: "Espresso, chocolate & milk over ice",             price: "$5.75 – $6.75",  image: IMG.mocha },
    ],
  },

  {
    id: "food",
    title: "Food",
    items: [
      { id: "f-yogurt",     name: "6oz Yogurt",                            description: "Fresh and creamy — a light bite anytime",       price: "$2.99",          image: IMG.yogurt },
      { id: "f-sandwich",   name: "Old Town Sandwich",                     description: "House specialty on artisan bread",               price: "$8.99",          image: IMG.sandwich,     localFavorite: true },
      { id: "f-egg",        name: "Egg and Cheese",                        description: "Classic breakfast sandwich",                     price: "$6.95",          image: IMG.eggCheese },
      { id: "f-burrito",    name: "Breakfast Burrito",                     description: "Eggs, cheese & fresh fillings, made to order",   price: "$6.95 – $7.95",  image: IMG.burrito },
      { id: "f-avocado",    name: "Avocado Toast",                         description: "Smashed avocado on sourdough with toppings",     price: "$6.45",          image: IMG.avocadoToast },
      { id: "f-bagel",      name: "Bagel",                                 description: "Freshly baked — ask about today's spreads",      price: "$3.95",          image: IMG.bagel },
      { id: "f-muffin",     name: "Muffins",                               description: "Baked fresh in-house daily",                     price: "$3.75 – $4.25",  image: IMG.muffin },
      { id: "f-danish",     name: "Danish",                                description: "Flaky, buttery pastry baked fresh",              price: "$5.50",          image: IMG.danish },
      { id: "f-protein",    name: "Amrita Plant-Based Protein Bar",        description: "Nourishing, plant-powered fuel",                 price: "$3.99",          image: IMG.proteinBar },
      { id: "f-dubai",      name: "Dubaï Chocolates",                      description: "Premium imported chocolate — limited supply",    price: "$9.00 – $30.00", image: IMG.chocolate,    localFavorite: true, lowStock: true },
    ],
  },

  {
    id: "bottled",
    title: "Bottled Drinks",
    items: [
      { id: "b-water",   name: "Bottled Water",                 price: "$2.00",          image: IMG.water },
      { id: "b-pepsi",   name: "Pepsi",                         price: "$2.50",          image: IMG.soda },
      { id: "b-rbeer",   name: "Root Beer",                     price: "$2.95",          image: IMG.soda },
      { id: "b-liquid",  name: "Liquid Death Sparkling Water",  price: "$2.49 – $3.99",  image: IMG.water },
    ],
  },
];

export const retailItems: MenuItem[] = [
  { id: "r-nutbutter",   name: "Big Spoon Roasters Nut Butters",   description: "Small-batch, craft nut butters",           price: "$10.99 – $17.99", image: IMG.proteinBar },
  { id: "r-coldbrew",    name: "Cold Brew Coffee Maker",            description: "Café-quality cold brew at home",           price: "$29.95",          image: IMG.coldBrew },
  { id: "r-frenchpress", name: "French Press Coffee/Tea Maker",    description: "Timeless ritual in every press",           price: "$19.99",          image: IMG.frenchPress },
  { id: "r-storage",     name: "Coffee Storage Container",          description: "Keeps your beans fresh longer",            price: "$29.00",          image: IMG.beans },
  { id: "r-storage12",   name: "Coffee Storage Container 12oz",    description: "Compact, everyday bean storage",           price: "$24.50",          image: IMG.beans },
  { id: "r-grinder",     name: "Electric Blade Coffee Grinder",    description: "Fresh grinds for the perfect brew",        price: "$29.99",          image: IMG.beans },
  { id: "r-frother",     name: "Handheld Milk Frother",             description: "Café lattes made right at home",          price: "$27.00",          image: IMG.latte },
  { id: "r-cups",        name: "Double Wall Espresso Cups",         description: "Keeps espresso at perfect temperature",    price: "$23.00",          image: IMG.espresso },
  { id: "r-set",         name: "4-Piece Set",                       description: "The complete home coffee experience",      price: "$39.99",          image: IMG.pourOver },
  { id: "r-protein",     name: "Amrita Plant-Based Protein Bar",   description: "Plant-powered nourishment",               price: "$3.99",           image: IMG.proteinBar },
  { id: "r-beans",       name: "Coffee Beans",                      description: "Freshly roasted whole beans",             price: "$14.00 – $34.00", image: IMG.beans },
  { id: "r-creamcheese", name: "Locally Made Cream Cheese",        description: "Locally sourced, handcrafted",             price: "$5.99 – $6.24",   image: IMG.yogurt },
];
