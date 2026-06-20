import { db } from "./index";
import { categories, products, blogPosts } from "./schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await db.execute(sql`TRUNCATE TABLE newsletter, contacts, blog_posts, products, categories RESTART IDENTITY CASCADE`);

  // Seed categories
  const cats = await db
    .insert(categories)
    .values([
      { name: "Rings", slug: "rings", icon: "https://manomayasparkles.com/wp-content/uploads/2023/04/h3-cat-01.png", productCount: 2 },
      { name: "Earrings", slug: "earrings", icon: "https://manomayasparkles.com/wp-content/uploads/2023/04/h3-cat-02.png", productCount: 1 },
      { name: "Bracelets", slug: "bracelets", icon: "https://manomayasparkles.com/wp-content/uploads/2023/04/h3-cat-03.png", productCount: 5 },
      { name: "Necklaces", slug: "necklaces", icon: "https://manomayasparkles.com/wp-content/uploads/2023/04/h3-cat-04.png", productCount: 1 },
      { name: "Custom Orders", slug: "custom-orders", icon: "https://mygoalthemes.com/demo/lindo/wp-content/uploads/2023/04/h3-cat-05.png", productCount: 0 },
    ])
    .returning();

  console.log(`✅ Seeded ${cats.length} categories`);

  // Seed products with actual manomayasparkles.com images
  const prods = await db
    .insert(products)
    .values([
      {
        name: "SOL-01 | Bracelet",
        slug: "sol-01-bracelet",
        sku: "SOL-01",
        description: "An exquisite handcrafted bracelet featuring lab-grown diamonds set in 14K gold. This piece combines modern elegance with timeless design, perfect for everyday wear or special occasions.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0043-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0043-scaled-300x300.jpg",
        categoryId: cats[2].id,
        featured: true,
      },
      {
        name: "SOL-05 | Brooch",
        slug: "sol-05-brooch",
        sku: "SOL-05",
        description: "A stunning brooch crafted with precision using ethically sourced lab-grown diamonds. This versatile accessory adds a touch of sophistication to any outfit.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0037-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0037-scaled-300x300.jpg",
        categoryId: cats[3].id,
        featured: true,
      },
      {
        name: "SOL-11 | Pendant",
        slug: "sol-11-pendant",
        sku: "SOL-11",
        description: "A beautiful pendant featuring a brilliant lab-grown diamond suspended from a delicate 14K gold chain. This piece captures light beautifully and sits perfectly at the neckline.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0042-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0042-scaled-300x300.jpg",
        categoryId: cats[3].id,
        featured: true,
      },
      {
        name: "SOL-21 | Bracelet",
        slug: "sol-21-bracelet",
        sku: "SOL-21",
        description: "A contemporary bracelet design featuring a continuous row of lab-grown diamonds in a channel setting. Crafted in 14K gold for lasting beauty.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0034-1-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0034-1-scaled-300x300.jpg",
        categoryId: cats[2].id,
        featured: true,
      },
      {
        name: "SOL-30 | Earrings",
        slug: "sol-30-earrings",
        sku: "SOL-30",
        description: "Elegant drop earrings featuring brilliant lab-grown diamonds. These earrings catch and reflect light beautifully, adding sparkle to any look.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0047-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0047-300x300.jpg",
        categoryId: cats[1].id,
        featured: true,
      },
      {
        name: "SOL-33 | Bracelet",
        slug: "sol-33-bracelet",
        sku: "SOL-33",
        description: "A delicate bracelet with intricate diamond detailing. Each stone is carefully selected for maximum brilliance and set in premium 14K gold.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0050-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0050-scaled-300x300.jpg",
        categoryId: cats[2].id,
        featured: false,
      },
      {
        name: "SOL-40 | Bracelet",
        slug: "sol-40-bracelet",
        sku: "SOL-40",
        description: "A statement bracelet featuring a bold design with multiple lab-grown diamonds. This piece is perfect for those who love to make an impression.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0049-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0049-scaled-300x300.jpg",
        categoryId: cats[2].id,
        featured: false,
      },
      {
        name: "SOL-62 | Ring",
        slug: "sol-62-ring",
        sku: "SOL-62",
        description: "A breathtaking ring featuring a center lab-grown diamond surrounded by a halo of smaller stones. Crafted in 14K gold with meticulous attention to detail.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250714-WA0025-min-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250714-WA0025-min-scaled-300x300.jpg",
        categoryId: cats[0].id,
        featured: true,
      },
      {
        name: "SOL-66 | Ring",
        slug: "sol-66-ring",
        sku: "SOL-66",
        description: "An elegant solitaire ring with a stunning lab-grown diamond. The classic design in 14K gold makes this piece a timeless symbol of love and commitment.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250714-WA0022-min-1-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250714-WA0022-min-1-scaled-300x300.jpg",
        categoryId: cats[0].id,
        featured: true,
      },
      {
        name: "Demo 1",
        slug: "demo-1",
        sku: "DEMO-01",
        description: "A stunning demonstration piece showcasing our finest craftsmanship and design aesthetics.",
        imageUrl: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250709-WA0049-scaled-300x300.jpg",
        imageUrl2: "https://manomayasparkles.com/wp-content/uploads/2025/08/IMG-20250714-WA0022-min-scaled-300x300.jpg",
        categoryId: cats[2].id,
        featured: false,
      },
    ])
    .returning();

  console.log(`✅ Seeded ${prods.length} products`);

  // Seed blog posts
  const posts = await db
    .insert(blogPosts)
    .values([
      {
        title: "Craft a narrative that emphasizes the unique meaning and personal connection behind your jewelry brand",
        slug: "craft-a-narrative-jewelry-brand",
        excerpt: "The Story of Manomaya At Manomaya, every piece begins with a vision — to create jewelry that resonates deeply with the wearer...",
        content: "The Story of Manomaya At Manomaya, every piece begins with a vision — to create jewelry that resonates deeply with the wearer. Our founder's passion for combining traditional craftsmanship with modern aesthetics has resulted in a brand that speaks to the heart. Every gemstone is carefully selected, every setting meticulously crafted, ensuring that each piece tells a unique story.",
        author: "admin",
        category: "Jewelry, Rings",
        publishedAt: new Date("2025-08-27"),
      },
      {
        title: "The Art of Wire Wrapping: Crafting Jewellery with Soul",
        slug: "art-of-wire-wrapping",
        excerpt: "Jewellery has always been more than ornamentation — it is art, self-expression, and a tangible connection to beauty...",
        content: "Jewellery has always been more than ornamentation — it is art, self-expression, and a tangible connection to beauty. Wire wrapping is one of the oldest and most intimate forms of jewelry making. It requires no soldering, no casting — just wire, stones, and the maker's hands. The result is a piece that carries the energy of its creation.",
        author: "admin",
        category: "Jewelry, Rings",
        publishedAt: new Date("2023-02-25"),
      },
      {
        title: "A New Era of Diamonds: The Brilliance of Choosing Lab-Grown",
        slug: "new-era-lab-grown-diamonds",
        excerpt: "Diamonds have always been a symbol of love, celebration, and permanence. But the way we source them is evolving...",
        content: "Diamonds have always been a symbol of love, celebration, and permanence. But the way we source them is evolving. Lab-grown diamonds offer the same chemical, physical, and optical properties as mined diamonds — at a fraction of the environmental and ethical cost. At Manomaya Sparkles, we believe in making luxury accessible and responsible.",
        author: "admin",
        category: "Necklace",
        publishedAt: new Date("2023-02-25"),
      },
    ])
    .returning();

  console.log(`✅ Seeded ${posts.length} blog posts`);
  console.log("🌱 Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
