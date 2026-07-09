import iceCreamImage from "../assets/images/icecream/icecream.png";
import shoeImage from "../assets/images/shoes/shoe.jpg";
import graphicImage from "../assets/images/graphics/graphics.png";
import websiteImage from "../assets/images/webdevelopment/website.jpg";
import logisticsImage from "../assets/images/logistics/Logistics.jpg";
import tshirtImage from "../assets/images/tshirts/Shirts.jpg";
import eggImage from "../assets/images/eggs/Egg.jpg";
import traditionalImage from "../assets/images/traditional/traditional.jpg";

const businesses = [

  {
    id: 1,

    category: "Food & Beverage",

    title: "Momento Vivere Ice Cream",

    slug: "icecream",

    image: iceCreamImage,

    link: "/icecream",

    shortDescription:
      "Premium handcrafted ice cream made for unforgettable moments.",

    description:
      "Momento Vivere Ice Cream creates handcrafted premium ice cream using carefully selected ingredients. Whether you're ordering for yourself, your family, birthdays, weddings, schools, churches or corporate events, every scoop is made to deliver unforgettable flavour and lasting memories.",

    heroTitle:
      "Premium Handcrafted Ice Cream",

    heroSubtitle:
      "Creating unforgettable moments with every scoop.",

    buttonText:
      "Order Now",

    accentColor:
      "#C9A227",

    features: [
      "Premium Ingredients",
      "Over 20 Delicious Flavours",
      "Bulk Orders",
      "Event Catering",
      "Fast Delivery",
      "Family Packs"
    ],

    services: [
      "Single Scoop",
      "Double Scoop",
      "Family Bucket",
      "Birthday Packages",
      "Wedding Catering",
      "Corporate Events"
    ],

    gallery: [
      iceCreamImage
    ]
  },

  {
    id: 2,

    category: "Fashion",

    title: "Handmade Shoes",

    slug: "shoes",

    image: shoeImage,

    link: "/shoes",

    shortDescription:
      "Luxury handcrafted footwear made with precision.",

    description:
      "We produce premium handmade footwear designed for comfort, elegance and durability. Every pair is handcrafted using quality materials to create shoes that stand the test of time.",

    heroTitle:
      "Luxury Handmade Shoes",

    heroSubtitle:
      "Crafted for elegance, comfort and durability.",

    buttonText:
      "Shop Collection",

    accentColor:
      "#8B4513",

    features: [
      "Handcrafted",
      "Premium Leather",
      "Luxury Finish",
      "Custom Sizes",
      "Long Lasting",
      "Nationwide Delivery"
    ],

    services: [
      "Corporate Shoes",
      "Loafers",
      "Slides",
      "Sandals",
      "Custom Designs",
      "Bulk Orders"
    ],

    gallery: [
      shoeImage
    ]
  },

  {
    id: 3,

    category: "Creative",

    title: "Graphic Design",

    slug: "graphics",

    image: graphicImage,

    link: "/graphics",

    shortDescription:
      "Creative branding, flyers, logos and social media designs.",

    description:
      "We help brands grow through creative design solutions including branding, logo creation, social media designs, advertising materials and complete visual identity systems.",

    heroTitle:
      "Creative Graphic Design",

    heroSubtitle:
      "Building brands through beautiful design.",

    buttonText:
      "View Portfolio",

    accentColor:
      "#FF6B35",

    features: [
      "Brand Identity",
      "Logo Design",
      "Flyers",
      "Business Cards",
      "Social Media",
      "Print Ready Files"
    ],

    services: [
      "Logo Design",
      "Flyers",
      "Brand Identity",
      "Packaging",
      "Social Media",
      "Print Design"
    ],

    gallery: [
      graphicImage
    ]
  },

  {
    id: 4,

    category: "Technology",

    title: "Website Development",

    slug: "webdevelopment",

    image: websiteImage,

    link: "/webdevelopment",

    shortDescription:
      "Modern websites built for businesses and brands.",

    description:
      "We design and develop responsive, modern websites that help businesses establish a strong online presence and convert visitors into customers.",

    heroTitle:
      "Modern Website Development",

    heroSubtitle:
      "Building fast and beautiful digital experiences.",

    buttonText:
      "Start Project",

    accentColor:
      "#0077FF",

    features: [
      "Responsive Design",
      "React Development",
      "SEO Ready",
      "Fast Performance",
      "Secure Hosting",
      "Maintenance"
    ],

    services: [
      "Business Websites",
      "Portfolio Websites",
      "E-Commerce",
      "Landing Pages",
      "Website Maintenance",
      "UI/UX Design"
    ],

    gallery: [
      websiteImage
    ]
  },
    {
    id: 5,

    category: "Logistics",

    title: "Logistics",

    slug: "logistics",

    image: logisticsImage,

    link: "/logistics",

    shortDescription:
      "Reliable delivery and logistics services you can trust.",

    description:
      "Our logistics division provides dependable delivery solutions for individuals and businesses. We focus on speed, safety and reliability, ensuring every package reaches its destination on time.",

    heroTitle:
      "Reliable Logistics",

    heroSubtitle:
      "Moving your goods safely and efficiently.",

    buttonText:
      "Book Delivery",

    accentColor:
      "#009966",

    features: [
      "Fast Delivery",
      "Secure Handling",
      "Nationwide Service",
      "Business Logistics",
      "Real-Time Updates",
      "Affordable Pricing"
    ],

    services: [
      "Same-Day Delivery",
      "Interstate Delivery",
      "Corporate Logistics",
      "Parcel Delivery",
      "Bulk Delivery",
      "Scheduled Pickups"
    ],

    gallery: [
      logisticsImage
    ]
  },

  {
    id: 6,

    category: "Apparel",

    title: "Plain T-Shirts",

    slug: "tshirts",

    image: tshirtImage,

    link: "/tshirts",

    shortDescription:
      "Quality plain T-shirts available in all colours.",

    description:
      "We supply premium-quality plain T-shirts suitable for fashion brands, schools, churches, events and corporate organizations. Available in different colours and sizes.",

    heroTitle:
      "Premium Plain T-Shirts",

    heroSubtitle:
      "Comfort, quality and style for every occasion.",

    buttonText:
      "Order Shirts",

    accentColor:
      "#111111",

    features: [
      "Premium Cotton",
      "All Colours",
      "Bulk Orders",
      "Custom Branding",
      "Long Lasting",
      "Affordable"
    ],

    services: [
      "Wholesale Supply",
      "Retail Orders",
      "Custom Printing",
      "School Shirts",
      "Event Shirts",
      "Corporate Branding"
    ],

    gallery: [
      tshirtImage
    ]
  },

  {
    id: 7,

    category: "Agriculture",

    title: "Egg Supply",

    slug: "eggsupply",

    image: eggImage,

    link: "/eggsupply",

    shortDescription:
      "Fresh eggs supplied in wholesale and retail quantities.",

    description:
      "We supply fresh, hygienically produced eggs to homes, supermarkets, hotels, restaurants and distributors with consistent quality and reliable delivery.",

    heroTitle:
      "Fresh Egg Supply",

    heroSubtitle:
      "Quality eggs delivered fresh every day.",

    buttonText:
      "Place Order",

    accentColor:
      "#F5B700",

    features: [
      "Farm Fresh",
      "Wholesale",
      "Retail",
      "Reliable Supply",
      "Daily Production",
      "Fast Delivery"
    ],

    services: [
      "Wholesale Eggs",
      "Retail Supply",
      "Hotel Supply",
      "Restaurant Supply",
      "Supermarket Supply",
      "Bulk Distribution"
    ],

    gallery: [
      eggImage
    ]
  },

  {
    id: 8,

    category: "Traditional Fashion",

    title: "Traditional Wear",

    slug: "traditionalwear",

    image: traditionalImage,

    link: "/traditionalwear",

    shortDescription:
      "Premium Yoruba traditional attire crafted with excellence.",

    description:
      "Our traditional fashion brand celebrates African heritage through expertly tailored native attire, combining luxury fabrics with exceptional craftsmanship.",

    heroTitle:
      "Premium Traditional Wear",

    heroSubtitle:
      "Celebrating culture with style and excellence.",

    buttonText:
      "Explore Collection",

    accentColor:
      "#C9A227",

    features: [
      "Custom Tailoring",
      "Luxury Fabrics",
      "Traditional Styles",
      "Premium Finish",
      "Perfect Fitting",
      "Nationwide Delivery"
    ],

    services: [
      "Agbada",
      "Senator Wear",
      "Aso-Oke",
      "Wedding Attire",
      "Custom Sewing",
      "Group Orders"
    ],

    gallery: [
      traditionalImage
    ]
  }

];

export default businesses;