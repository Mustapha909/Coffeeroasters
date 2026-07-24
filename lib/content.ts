/**
 * Page copy as data.
 *
 * The old build repeated this markup by hand. Keeping it here means a typo
 * gets fixed once, and the Plan page's option groups are already in the shape
 * the Phase-5 state model will want to read from.
 */

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/plan", label: "Create your plan" },
] as const;

export const socialLinks = [
  {
    href: "#",
    label: "Facebook",
    icon: "/assets/shared/desktop/icon-facebook.svg",
  },
  {
    href: "#",
    label: "Instagram",
    icon: "/assets/shared/desktop/icon-instagram.svg",
  },
  {
    href: "#",
    label: "Twitter",
    icon: "/assets/shared/desktop/icon-twitter.svg",
  },
] as const;

/* ------------------------------------------------------------------ Home */

export const coffees = [
  {
    name: "Gran Espresso",
    image: "/assets/home/desktop/image-gran-espresso.png",
    description:
      "Light and flavorful blend with cocoa and black pepper for an intense experience",
  },
  {
    name: "Planalto",
    image: "/assets/home/desktop/image-planalto.png",
    description:
      "Brazilian dark roast with rich and velvety body, and hints of fruits and nuts",
  },
  {
    name: "Piccollo",
    image: "/assets/home/desktop/image-piccollo.png",
    description:
      "Mild and smooth blend featuring notes of toasted almond and dried cherry",
  },
  {
    name: "Danche",
    image: "/assets/home/desktop/image-danche.png",
    description:
      "Ethiopian hand-harvested blend densely packed with vibrant fruit notes",
  },
] as const;

export const benefits = [
  {
    title: "Best quality",
    icon: "/assets/home/desktop/icon-coffee-bean.svg",
    description:
      "Discover an endless variety of the world’s best artisan coffee from each of our roasters.",
  },
  {
    title: "Exclusive benefits",
    icon: "/assets/home/desktop/icon-gift.svg",
    description:
      "Special offers and swag when you subscribe, including 30% off your first shipment.",
  },
  {
    title: "Free shipping",
    icon: "/assets/home/desktop/icon-truck.svg",
    description:
      "We cover the cost and coffee is delivered fast. Peak freshness: guaranteed.",
  },
] as const;

/** Shared by the Home "How it works" section and the Plan page hero steps. */
export const howItWorks = [
  {
    number: "01",
    title: "Pick your coffee",
    description:
      "Select from our evolving range of artisan coffees. Our beans are ethically sourced and we pay fair prices for them. There are new coffees in all profiles every month for you to try out.",
  },
  {
    number: "02",
    title: "Choose the frequency",
    description:
      "Customize your order frequency, quantity, even your roast style and grind type. Pause, skip or cancel your subscription with no commitment through our online portal.",
  },
  {
    number: "03",
    title: "Receive and enjoy!",
    description:
      "We ship your package within 48 hours, freshly roasted. Sit back and enjoy award-winning world-class coffees curated to provide a distinct tasting experience.",
  },
] as const;

/* ----------------------------------------------------------------- About */

export const headquarters = [
  {
    country: "United Kingdom",
    illustration: "/assets/about/desktop/illustration-uk.svg",
    lines: ["68 Asfordby Rd", "Alcaston", "SY6 1YA"],
    phone: "+44 1241 918425",
  },
  {
    country: "Canada",
    illustration: "/assets/about/desktop/illustration-canada.svg",
    lines: ["1528 Eglinton Avenue", "Toronto", "Ontario M4P 1A6"],
    phone: "+1 416 485 2997",
  },
  {
    country: "Australia",
    illustration: "/assets/about/desktop/illustration-australia.svg",
    lines: ["36 Swanston Street", "Kewell", "Victoria"],
    phone: "+61 4 9928 3629",
  },
] as const;

/* ------------------------------------------------------------------ Plan */

export type PlanStep = {
  /** Radio group `name` — unique per group, and the key the summary reads. */
  name: string;
  /** Sidebar label (the 01–05 list). */
  label: string;
  /** Fieldset legend. */
  legend: string;
  options: readonly { value: string; title: string; description: string }[];
};

export const planSteps: readonly PlanStep[] = [
  {
    name: "brew-method",
    label: "Preferences",
    legend: "How do you drink your coffee?",
    options: [
      {
        value: "capsule",
        title: "Capsule",
        description: "Compatible with Nespresso systems and similar brewers",
      },
      {
        value: "filter",
        title: "Filter",
        description:
          "For pour over or drip methods like Aeropress, Chemex, and V60",
      },
      {
        value: "espresso",
        title: "Espresso",
        description:
          "Dense and finely ground beans for an intense, flavorful experience",
      },
    ],
  },
  {
    name: "bean-type",
    label: "Bean type",
    legend: "What type of coffee?",
    options: [
      {
        value: "single-origin",
        title: "Single origin",
        description:
          "Distinct, high quality coffee from a specific family-owned farm",
      },
      {
        value: "decaf",
        title: "Decaf",
        description:
          "Just like regular coffee, except the caffeine has been removed",
      },
      {
        value: "blended",
        title: "Blended",
        description:
          "Combination of two or three dark roasted beans of organic coffees",
      },
    ],
  },
  {
    name: "quantity",
    label: "Quantity",
    legend: "How much would you like?",
    options: [
      {
        value: "250g",
        title: "250g",
        description:
          "Perfect for the solo drinker. Yields about 12 delicious cups.",
      },
      {
        value: "500g",
        title: "500g",
        description:
          "Perfect option for a couple. Yields about 40 delectable cups.",
      },
      {
        value: "1000g",
        title: "1000g",
        description:
          "Perfect for offices and events. Yields about 90 delightful cups.",
      },
    ],
  },
  {
    name: "grind-type",
    label: "Grind option",
    legend: "Want us to grind them?",
    options: [
      {
        value: "wholebean",
        title: "Wholebean",
        description: "Best choice if you cherish the full sensory experience",
      },
      {
        value: "filter",
        title: "Filter",
        description:
          "For drip or pour-over coffee methods such as V60 or Aeropress",
      },
      {
        value: "cafetiere",
        title: "Cafetiére",
        description:
          "Course ground beans specially suited for french press coffee",
      },
    ],
  },
  {
    name: "delivery-frequency",
    label: "Deliveries",
    legend: "How often should we deliver?",
    options: [
      {
        value: "weekly",
        title: "Every week",
        description: "$14.00 per shipment. Includes free first-class shipping.",
      },
      {
        value: "biweekly",
        title: "Every 2 weeks",
        description: "$17.25 per shipment. Includes free priority shipping.",
      },
      {
        value: "monthly",
        title: "Every month",
        description: "$22.50 per shipment. Includes free priority shipping.",
      },
    ],
  },
];

export const pricePerShipment: Record<string, Record<string, number>> = {
  "250g": { weekly: 720, biweekly: 960, monthly: 1200 },
  "500g": { weekly: 1300, biweekly: 1750, monthly: 2200 },
  "1000g": { weekly: 2200, biweekly: 3200, monthly: 4200 },
};

/** Shipments per month — the multiplier for the modal's monthly total. */
export const shipmentsPerMonth: Record<string, number> = {
  weekly: 4,
  biweekly: 2,
  monthly: 1,
};
