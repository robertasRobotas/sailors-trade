import type { WidgetName } from "@/components/widgets";

/** One animated widget design. `tagline` is the line the widget itself shows under the discount. */
export type WidgetInfo = { name: string; tagline: string; description: string };

export const WIDGET_INFO: Record<WidgetName, WidgetInfo> = {
  Shirt: { name: "Sew the buttons", tagline: "A button per $1,000", description: "A shirt gets one more button sewn on at every tier until it is finished." },
  Gem: { name: "Gemstone polishing", tagline: "A facet polished per $1,000", description: "A rough gem gains a polished, glowing facet at every tier." },
  House: { name: "Build the house", tagline: "Build a home, $1,000 a step", description: "A house goes up from blueprint to finished home, one part per tier." },
  Barbell: { name: "Load the barbell", tagline: "Load a plate per $1,000", description: "A barbell gets heavier with a new weight plate at every tier." },
  Perfume: { name: "Perfume bottle", tagline: "A spritz per $1,000", description: "A perfume bottle fills a little more with every tier reached." },
  Mirror: { name: "Magic mirror", tagline: "Clears a bit per $1,000", description: "A fogged mirror clears step by step to reveal its glow." },
  Striker: { name: "Power meter", tagline: "Swing harder every $1,000", description: "A high-striker puck flies higher each tier until it rings the bell." },
  Pizza: { name: "Pizza slices", tagline: "A slice per $1,000", description: "A pizza is topped one slice at a time as the cart grows." },
  Popcorn: { name: "Popcorn machine", tagline: "Pop a batch per $1,000", description: "The popcorn machine pops a fresh batch and fills up at every tier." },
  Candy: { name: "Candy machine", tagline: "A treat drops per $1,000", description: "A vending machine drops one candy into the tray for every tier unlocked." },
  Latte: { name: "Latte art", tagline: "The art grows per $1,000", description: "A cup fills and its latte art grows more detailed with each tier." },
  Espresso: { name: "Espresso machine", tagline: "A shot per $1,000", description: "An espresso machine pulls one more shot at every tier." },
  Roast: { name: "Bean roasting", tagline: "Roast deeper per $1,000", description: "Coffee beans roast darker with every tier the shopper reaches." },
  Hoops: { name: "Basketball", tagline: "A bucket per $1,000", description: "A ball sinks a basket and the scoreboard ticks up at every tier." },
  Dog: { name: "Dog bowl", tagline: "A scoop per $1,000", description: "A happy dog watches its bowl fill one scoop per tier." },
  DogRun: { name: "Dog run", tagline: "A treat every $1,000", description: "A dog runs along the track and grabs a treat at each tier." },
  Cat: { name: "Cat tower", tagline: "Climb a level per $1,000", description: "A cat climbs one level of its tower for every tier unlocked." },
  Robot: { name: "Toy robot", tagline: "A robot part per $1,000", description: "A toy robot gets assembled part by part as the cart grows." },
  Marble: { name: "Marble machine", tagline: "A bell rings per $1,000", description: "A marble rolls down the ramps and rings a bell at each tier." },
  Capsule: { name: "Capsule machine", tagline: "One capsule per $1,000", description: "A capsule toy machine dispenses one prize per tier." },
  XP: { name: "XP leveling", tagline: "Level up per $1,000", description: "A game-style XP bar levels the shopper up at every tier." },
  Chest: { name: "Loot chest", tagline: "A gem per $1,000", description: "A treasure chest gets one more gem set into it at every tier." },
  Boss: { name: "Boss gate", tagline: "Break a seal per $1,000", description: "Each tier breaks one seal on a boss gate until it opens." },
  Pills: { name: "Pill box and heartbeat", tagline: "A daily dose per $1,000", description: "Seven pill boxes pop open one by one while a heart-monitor trace speeds up with every tier." },
  Crowd: { name: "Friends join", tagline: "A friend joins per $1,000", description: "One more cartoon friend joins and waves at every tier; at the top the whole group cheers." },
  Piano: { name: "Piano", tagline: "Play a note per $1,000", description: "Each tier presses the next piano key and lands a note on the staff; the top tier plays a full run." },
  Stepper: { name: "Refined stepper", tagline: "Spend more, save more", description: "A clean line of seven numbered steps fills in with a checkmark at every tier and fits any brand." },
  Stamp: { name: "Stamp card", tagline: "A stamp per $1,000", description: "A loyalty-style card collects one stamp per tier." },
  Balloon: { name: "Hot air balloon", tagline: "One sandbag per $1,000", description: "A hot air balloon drops a sandbag and climbs higher with every tier as the sky turns to sunset." },
  Fireworks: { name: "Fireworks", tagline: "A rocket per $1,000", description: "One rocket launches and bursts for every tier, ending in a grand finale at the top." },
};

export type Category = {
  slug: string;
  /** Category name as merchants know it (e.g. Shopify / Google product taxonomy). */
  name: string;
  /** Short label for tabs and chips. */
  short: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Why tiered rewards suit this category. */
  why: string;
  storeTypes: string[];
  widgets: WidgetName[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "clothing-accessories",
    name: "Clothing & accessories",
    short: "Clothing & accessories",
    h1: "Tiered discount widgets for clothing and accessories stores",
    metaTitle: "Shopify Tiered Discount Widget for Clothing & Accessories Stores",
    metaDescription:
      "Raise average order value in your Shopify fashion store. Animated tiered discount widgets for clothing, jewelry and accessories: a button sewn or a gem polished at every spend tier.",
    intro:
      "Fashion shoppers already build outfits. A tiered discount widget turns that habit into a goal: every $1,000 tier sews another button onto the shirt or polishes another facet of the gem, and the next percent off is always one item away.",
    why:
      "Apparel carts grow naturally with a belt, a second size or a matching accessory. Showing exactly how much more unlocks the next tier gives shoppers a reason to add that piece now instead of in a later order.",
    storeTypes: ["Clothing boutiques", "Streetwear brands", "Jewelry stores", "Bags and accessories", "Shoe stores"],
    widgets: ["Shirt", "Gem"],
  },
  {
    slug: "home-garden",
    name: "Home & garden",
    short: "Home & garden",
    h1: "Tiered discount widgets for home and garden stores",
    metaTitle: "Shopify Tiered Discount Widget for Home & Garden Stores",
    metaDescription:
      "Increase AOV for your Shopify home, furniture or garden store with an animated tiered discount widget. A house gets built one step per spend tier.",
    intro:
      "Home projects are bought in sets: a lamp with the side table, seeds with the planter. The build-the-house widget raises a home from blueprint to finished building as the cart crosses each spend tier.",
    why:
      "Home and garden orders often include add-ons that are easy to say yes to. A visible next tier nudges shoppers to complete the room or the bed now, with a better discount as the reward.",
    storeTypes: ["Furniture stores", "Home decor", "Garden and outdoor", "Kitchenware", "Lighting stores"],
    widgets: ["House"],
  },
  {
    slug: "beauty-fitness",
    name: "Beauty & fitness",
    short: "Beauty & fitness",
    h1: "Tiered discount widgets for beauty and fitness stores",
    metaTitle: "Shopify Tiered Discount Widget for Beauty & Fitness Stores",
    metaDescription:
      "Animated tiered discount widgets for Shopify beauty, cosmetics and fitness stores. Fill the perfume bottle, clear the magic mirror or load the barbell to lift average order value.",
    intro:
      "Beauty routines and training plans are built from several products. These widgets make each spend tier feel like progress: a perfume bottle fills, a magic mirror clears, a barbell gets another plate or the power meter rings the bell.",
    why:
      "Skincare sets, refills and supplements are natural add-ons. When the widget shows the exact amount left to the next percent off, adding the serum or the second tub becomes the obvious choice.",
    storeTypes: ["Cosmetics and skincare", "Fragrance", "Gym equipment", "Sports nutrition", "Activewear"],
    widgets: ["Perfume", "Mirror", "Barbell", "Striker"],
  },
  {
    slug: "food-drink",
    name: "Food & drink",
    short: "Food & drink",
    h1: "Tiered discount widgets for food and drink stores",
    metaTitle: "Shopify Tiered Discount Widget for Food, Drink & Coffee Stores",
    metaDescription:
      "Grow basket size in your Shopify food, snack or coffee store. Animated tiered discount widgets: pizza slices, a candy machine, popcorn, latte art, espresso shots and bean roasting.",
    intro:
      "Food is the easiest category to add one more of. Six widgets turn spend tiers into something tasty: a pizza filled slice by slice, a candy machine dropping treats, popcorn popping, latte art growing, espresso shots pulling and beans roasting darker.",
    why:
      "Snacks, drinks and coffee are bought often and in multiples. A tiered discount that is visible in the cart encourages stocking up in one order, which lifts average order value and cuts shipping per item.",
    storeTypes: ["Coffee roasters", "Snack and candy shops", "Specialty food", "Tea and beverages", "Meal kits"],
    widgets: ["Pizza", "Popcorn", "Candy", "Latte", "Espresso", "Roast"],
  },
  {
    slug: "health",
    name: "Health",
    short: "Health",
    h1: "Tiered discount widgets for health and wellness stores",
    metaTitle: "Shopify Tiered Discount Widget for Health & Wellness Stores",
    metaDescription:
      "An animated tiered discount widget for Shopify health, vitamin and wellness stores. A weekly pill box fills one daily dose per spend tier to raise average order value.",
    intro:
      "Wellness products are used every day, so stocking up makes sense. The pill box widget fills one daily dose per spend tier, with a calm heartbeat that rewards each step.",
    why:
      "Vitamins, supplements and personal care refills are repeat purchases. Tiered discounts reward buying a longer supply at once, and the widget makes the saving visible before checkout.",
    storeTypes: ["Vitamins and supplements", "Wellness brands", "Personal care", "Medical supplies", "Natural remedies"],
    widgets: ["Pills"],
  },
  {
    slug: "people-society",
    name: "People & society",
    short: "People & society",
    h1: "Tiered discount widgets for community and gift stores",
    metaTitle: "Shopify Tiered Discount Widget for People & Society Stores",
    metaDescription:
      "An animated tiered discount widget for Shopify stores that sell gifts, family, education and community products. A friend joins the group at every spend tier.",
    intro:
      "Some stores sell to groups: families, classrooms, teams and communities. The friends-join widget adds one more person to the crowd for every tier, so a bigger order literally brings more people along.",
    why:
      "Group and gift orders are often bought for several people at once. A tier ladder encourages adding one more gift or one more seat to reach the next reward.",
    storeTypes: ["Gift shops", "Family and parenting", "Education and courses", "Nonprofit merchandise", "Community brands"],
    widgets: ["Crowd"],
  },
  {
    slug: "sports",
    name: "Sports",
    short: "Sports",
    h1: "Tiered discount widgets for sports stores",
    metaTitle: "Shopify Tiered Discount Widget for Sports Stores",
    metaDescription:
      "Animated tiered discount widgets for Shopify sports and outdoor stores. Sink a basket or ring the high-striker bell at every spend tier to raise average order value.",
    intro:
      "Sports shoppers love a scoreboard. The basketball widget sinks a bucket and ticks the score up at every tier, and the power meter swings harder until the bell rings at your top discount.",
    why:
      "Gear is bought in kits: the ball with the pump, the racket with the grip tape. Turning each spend tier into a point scored gives shoppers a reason to complete the kit in one order.",
    storeTypes: ["Team sports gear", "Outdoor and camping", "Cycling", "Racket sports", "Fan merchandise"],
    widgets: ["Hoops", "Striker"],
  },
  {
    slug: "arts-entertainment",
    name: "Arts & entertainment",
    short: "Arts & entertainment",
    h1: "Tiered discount widgets for arts and entertainment stores",
    metaTitle: "Shopify Tiered Discount Widget for Arts & Entertainment Stores",
    metaDescription:
      "An animated tiered discount widget for Shopify music, art supply, book and entertainment stores. The piano plays one more note at every spend tier.",
    intro:
      "Creative shoppers collect: one more record, one more set of brushes, one more book in the series. The piano widget plays a note for every tier, building a melody as the cart grows.",
    why:
      "Arts and entertainment products pair well together. A visible tier ladder rewards completing the set or the collection in one go.",
    storeTypes: ["Music and instruments", "Art supplies", "Books and comics", "Vinyl and media", "Event merchandise"],
    widgets: ["Piano"],
  },
  {
    slug: "pets-animals",
    name: "Pets & animals",
    short: "Pets & animals",
    h1: "Tiered discount widgets for pet stores",
    metaTitle: "Shopify Tiered Discount Widget for Pet Stores",
    metaDescription:
      "Animated tiered discount widgets for Shopify pet stores. Fill the dog bowl, send a dog running for treats or help a cat climb its tower at every spend tier.",
    intro:
      "Pet owners buy food, treats and toys again and again. Three widgets reward a bigger order: the dog bowl fills scoop by scoop, a dog runs to grab a treat at each tier, and a cat climbs its tower level by level.",
    why:
      "Food and litter are heavy repeat purchases, which makes larger orders attractive to both shopper and store. Tiered discounts encourage buying the bigger bag and the extra toy in the same order.",
    storeTypes: ["Pet food", "Treats and chews", "Pet accessories", "Aquarium supplies", "Pet care"],
    widgets: ["Dog", "DogRun", "Cat"],
  },
  {
    slug: "toys-hobbies",
    name: "Toys & hobbies",
    short: "Toys & hobbies",
    h1: "Tiered discount widgets for toy, game and hobby stores",
    metaTitle: "Shopify Tiered Discount Widget for Toy, Gaming & Hobby Stores",
    metaDescription:
      "Gamified tiered discount widgets for Shopify toy, gaming and hobby stores: build a robot, run a marble machine, open a capsule machine, level up XP, fill a loot chest or break a boss gate.",
    intro:
      "Toy and hobby shoppers already love collecting and leveling up. Six widgets lean into that: a toy robot gets built part by part, a marble machine rings bells, a capsule machine drops prizes, and gamers level up XP, fill a loot chest or break the seals on a boss gate.",
    why:
      "Collectibles, sets and add-on packs make it easy to add one more item. Game mechanics give every spend tier a small win, which keeps shoppers adding to the cart.",
    storeTypes: ["Toy stores", "Board and video games", "Collectibles", "Model kits and crafts", "Trading cards"],
    widgets: ["Robot", "Marble", "Capsule", "XP", "Chest", "Boss"],
  },
  {
    slug: "any-store",
    name: "Generic widgets for any store",
    short: "Any store",
    h1: "Tiered discount widgets that fit any Shopify store",
    metaTitle: "Generic Tiered Discount Widgets for Any Shopify Store",
    metaDescription:
      "Universal animated tiered discount widgets for any Shopify store: a refined stepper, a stamp card, a hot air balloon and fireworks. Show the next spend tier and raise average order value.",
    intro:
      "Not every store fits a niche. These designs work for any catalog: a clean stepper that matches your brand, a loyalty-style stamp card, a hot air balloon that rises as sandbags drop, and fireworks that launch one rocket per tier.",
    why:
      "Whatever you sell, shoppers respond to a clear goal. Each widget shows the current discount, the amount left to the next tier and a celebration at the top, without tying your store to a theme.",
    storeTypes: ["General stores", "Multi-category shops", "Dropshipping stores", "Subscription brands", "Seasonal and gift shops"],
    widgets: ["Stepper", "Stamp", "Balloon", "Fireworks"],
  },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const categoryPath = (c: Category) => `/widgets/${c.slug}`;

/** Questions shown on the home page and marked up as FAQPage structured data. */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "What is a tiered discount widget?",
    a: "It is a small animated panel in your Shopify store that shows the discount the shopper has unlocked so far and how much more they need to spend for the next tier, for example 1% off at $1,000 up to 7% off at $7,000.",
  },
  {
    q: "How does it increase average order value?",
    a: "Shoppers see the next reward one step away. When the gap to the next tier is small and clearly shown, many add one more item to reach it, which raises the average order value (AOV) of your store.",
  },
  {
    q: "Can I keep the discount tiers I already run?",
    a: "Yes. You set your own spend tiers and percentages; the widget visualizes them.",
  },
  {
    q: "Which store categories have their own widgets?",
    a: "There are custom widgets for clothing & accessories, home & garden, beauty & fitness, food & drink, health, people & society, sports, arts & entertainment, pets & animals and toys & hobbies, plus generic designs that fit any store.",
  },
  {
    q: "What happens when a shopper reaches the top tier?",
    a: "Every widget has a reward moment at each new tier and a full confetti celebration at the top tier, so the biggest orders feel like the best ones.",
  },
];
