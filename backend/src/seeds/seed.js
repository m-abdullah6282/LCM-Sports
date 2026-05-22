require("dotenv").config();
require("reflect-metadata");
const { AppDataSource } = require("../config/data-source");
const bcrypt = require("bcryptjs");

const seed = async () => {
  await AppDataSource.initialize();
  console.log("✅ Database connected");

  const userRepo = AppDataSource.getRepository("User");
  const categoryRepo = AppDataSource.getRepository("Category");
  const productRepo = AppDataSource.getRepository("Product");

  // ============ USERS ============
  console.log("🌱 Seeding users...");

  const adminPassword = await bcrypt.hash("admin123", 10);
  const sellerPassword = await bcrypt.hash("seller123", 10);
  const customerPassword = await bcrypt.hash("customer123", 10);

  const admin = userRepo.create({
    name: "LCM Admin",
    email: "admin@lcmsports.com",
    password: adminPassword,
    role: "admin",
  });

  const seller = userRepo.create({
    name: "LCM Seller",
    email: "seller@lcmsports.com",
    password: sellerPassword,
    role: "seller",
  });

  const customer = userRepo.create({
    name: "Ahmed Khan",
    email: "customer@lcmsports.com",
    password: customerPassword,
    role: "customer",
  });

  await userRepo.save([admin, seller, customer]);
  console.log("✅ Users seeded");

  // ============ CATEGORIES ============
  console.log("🌱 Seeding categories...");

  const categories = categoryRepo.create([
    { name: "Shoes", slug: "shoes", description: "Sports, running and training shoes" },
    { name: "Cricket", slug: "cricket", description: "Cricket bats, balls, pads and gloves" },
    { name: "Football", slug: "football", description: "Football boots, shin guards and balls" },
    { name: "Badminton", slug: "badminton", description: "Badminton rackets, shuttlecocks and grips" },
  ]);

  await categoryRepo.save(categories);
  console.log("✅ Categories seeded");

  const [shoes, cricket, football, badminton] = categories;

  // ============ PRODUCTS ============
  console.log("🌱 Seeding products...");

  const products = productRepo.create([
    // SHOES
    {
      name: "Nike Air Max Running Shoes",
      slug: "nike-air-max-running-shoes-" + Date.now(),
      description: "Lightweight and comfortable running shoes with air cushioning",
      price: 12999,
      discountPrice: 10999,
      stock: 50,
      brand: "Nike",
      images: [],
      category: shoes,
      seller,
    },
    {
      name: "Adidas Ultraboost Training Shoes",
      slug: "adidas-ultraboost-training-shoes-" + (Date.now() + 1),
      description: "Premium training shoes with boost technology for energy return",
      price: 14999,
      discountPrice: 12999,
      stock: 35,
      brand: "Adidas",
      images: [],
      category: shoes,
      seller,
    },
    {
      name: "Puma Sports Shoes",
      slug: "puma-sports-shoes-" + (Date.now() + 2),
      description: "Versatile sports shoes for all types of training",
      price: 8999,
      discountPrice: 7499,
      stock: 60,
      brand: "Puma",
      images: [],
      category: shoes,
      seller,
    },
    {
      name: "Under Armour HOVR Running Shoes",
      slug: "under-armour-hovr-running-shoes-" + (Date.now() + 3),
      description: "Zero gravity feel with HOVR technology for runners",
      price: 11999,
      discountPrice: null,
      stock: 25,
      brand: "Under Armour",
      images: [],
      category: shoes,
      seller,
    },

    // CRICKET
    {
      name: "Ihsan Gold Cricket Bat",
      slug: "ihsan-gold-cricket-bat-" + (Date.now() + 4),
      description: "Premium English willow cricket bat for professional players",
      price: 8500,
      discountPrice: 7500,
      stock: 20,
      brand: "Ihsan",
      images: [],
      category: cricket,
      seller,
    },
    {
      name: "Gray Nicolls Cricket Bat",
      slug: "gray-nicolls-cricket-bat-" + (Date.now() + 5),
      description: "Grade 1 English willow bat used by professionals worldwide",
      price: 15000,
      discountPrice: 13500,
      stock: 15,
      brand: "Gray Nicolls",
      images: [],
      category: cricket,
      seller,
    },
    {
      name: "Kookaburra Cricket Ball",
      slug: "kookaburra-cricket-ball-" + (Date.now() + 6),
      description: "Official match cricket ball with premium leather construction",
      price: 2500,
      discountPrice: 2200,
      stock: 100,
      brand: "Kookaburra",
      images: [],
      category: cricket,
      seller,
    },
    {
      name: "Cricket Batting Pads",
      slug: "cricket-batting-pads-" + (Date.now() + 7),
      description: "Lightweight batting pads with maximum protection and mobility",
      price: 3500,
      discountPrice: 3000,
      stock: 30,
      brand: "Ihsan",
      images: [],
      category: cricket,
      seller,
    },
    {
      name: "Cricket Wicket Keeping Gloves",
      slug: "cricket-wicket-keeping-gloves-" + (Date.now() + 8),
      description: "Professional wicket keeping gloves with superior grip",
      price: 2800,
      discountPrice: null,
      stock: 25,
      brand: "DSP",
      images: [],
      category: cricket,
      seller,
    },

    // FOOTBALL
    {
      name: "Nike Phantom Football Boots",
      slug: "nike-phantom-football-boots-" + (Date.now() + 9),
      description: "Professional football boots with precision fit collar",
      price: 18000,
      discountPrice: 15999,
      stock: 20,
      brand: "Nike",
      images: [],
      category: football,
      seller,
    },
    {
      name: "Adidas Predator Football Boots",
      slug: "adidas-predator-football-boots-" + (Date.now() + 10),
      description: "Control-focused football boots with rubber elements for grip",
      price: 16500,
      discountPrice: 14500,
      stock: 18,
      brand: "Adidas",
      images: [],
      category: football,
      seller,
    },
    {
      name: "Adidas FIFA Football",
      slug: "adidas-fifa-football-" + (Date.now() + 11),
      description: "FIFA approved match football with thermobonded construction",
      price: 4500,
      discountPrice: 3999,
      stock: 50,
      brand: "Adidas",
      images: [],
      category: football,
      seller,
    },
    {
      name: "Nike Shin Guards",
      slug: "nike-shin-guards-" + (Date.now() + 12),
      description: "Lightweight shin guards with ankle protection for all players",
      price: 1800,
      discountPrice: 1500,
      stock: 45,
      brand: "Nike",
      images: [],
      category: football,
      seller,
    },

    // BADMINTON
    {
      name: "Yonex Astrox 88D Racket",
      slug: "yonex-astrox-88d-racket-" + (Date.now() + 13),
      description: "Professional badminton racket for doubles players with steep attack",
      price: 22000,
      discountPrice: 19999,
      stock: 15,
      brand: "Yonex",
      images: [],
      category: badminton,
      seller,
    },
    {
      name: "Victor Thruster Racket",
      slug: "victor-thruster-racket-" + (Date.now() + 14),
      description: "Head heavy badminton racket for powerful smashes",
      price: 12000,
      discountPrice: 10500,
      stock: 20,
      brand: "Victor",
      images: [],
      category: badminton,
      seller,
    },
    {
      name: "Yonex Mavis Shuttlecocks (Pack of 6)",
      slug: "yonex-mavis-shuttlecocks-" + (Date.now() + 15),
      description: "Nylon shuttlecocks for training and recreational play",
      price: 1200,
      discountPrice: 999,
      stock: 80,
      brand: "Yonex",
      images: [],
      category: badminton,
      seller,
    },
    {
      name: "Badminton Overgrip Pack",
      slug: "badminton-overgrip-pack-" + (Date.now() + 16),
      description: "High quality overgrips for better racket control and comfort",
      price: 500,
      discountPrice: 399,
      stock: 100,
      brand: "Yonex",
      images: [],
      category: badminton,
      seller,
    },
  ]);

  await productRepo.save(products);
  console.log("✅ Products seeded");

  console.log("\n🎉 Seed completed successfully!");
  console.log("================================");
  console.log("👤 Admin    → admin@lcmsports.com    / admin123");
  console.log("👤 Seller   → seller@lcmsports.com   / seller123");
  console.log("👤 Customer → customer@lcmsports.com / customer123");
  console.log("================================");

  await AppDataSource.destroy();
  process.exit(0);
};

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});