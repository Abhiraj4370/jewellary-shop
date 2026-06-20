"use client";

import { useEffect, useState } from "react";

interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string | null;
  productCount: number | null;
}

export default function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then(setCategories)
      .catch(() => {});
  }, []);

  const fallbackCategories: Category[] = [
    { id: 1, name: "Rings", slug: "rings", icon: "https://manomayasparkles.com/wp-content/uploads/2023/04/h3-cat-01.png", productCount: 2 },
    { id: 2, name: "Earrings", slug: "earrings", icon: "https://manomayasparkles.com/wp-content/uploads/2023/04/h3-cat-02.png", productCount: 1 },
    { id: 3, name: "Bracelets", slug: "bracelets", icon: "https://manomayasparkles.com/wp-content/uploads/2023/04/h3-cat-03.png", productCount: 5 },
    { id: 4, name: "Necklaces", slug: "necklaces", icon: "https://manomayasparkles.com/wp-content/uploads/2023/04/h3-cat-04.png", productCount: 1 },
    { id: 5, name: "Custom Orders", slug: "custom-orders", icon: "https://mygoalthemes.com/demo/lindo/wp-content/uploads/2023/04/h3-cat-05.png", productCount: 0 },
  ];

  const cats = categories.length > 0 ? categories : fallbackCategories;

  const scrollTo = (slug: string) => {
    const el = document.getElementById("products");
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    // Optionally trigger tab filter — not wired here but scrolls to products
    void slug;
  };

  return (
    <section className="py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {cats.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => scrollTo(cat.slug)}
              className="category-item group flex flex-col items-center text-center cursor-pointer"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="category-icon w-24 h-24 rounded-full bg-white shadow-md flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-lg group-hover:bg-gold/10 overflow-hidden">
                {cat.icon ? (
                  <img
                    src={cat.icon}
                    alt={cat.name}
                    className="w-16 h-16 object-contain"
                  />
                ) : (
                  <span className="text-4xl">💍</span>
                )}
              </div>
              <h3
                className="text-base font-semibold text-dark group-hover:text-gold transition-colors"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {cat.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {cat.productCount} {cat.productCount === 1 ? "Product" : "Products"}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
