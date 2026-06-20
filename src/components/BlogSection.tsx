"use client";

import { useEffect, useState, useCallback } from "react";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  author: string | null;
  category: string | null;
  publishedAt: string | null;
}

// Dummy data ko component ke bahar rakh diya taaki clean rahe
const dummyPosts: BlogPost[] = [
  {
    id: 1,
    title: "Craft a narrative that emphasizes the unique meaning and personal connection behind your jewelry brand",
    slug: "craft-a-narrative-jewelry-brand",
    excerpt: "The Story of Manomaya At Manomaya, every piece begins with a vision...",
    content: "The Story of Manomaya At Manomaya, every piece begins with a vision — to create jewelry that resonates deeply with the wearer. Our founder's passion for combining traditional craftsmanship with modern aesthetics has resulted in a brand that speaks to the heart.",
    author: "admin",
    category: "Jewelry, Rings",
    publishedAt: "2025-08-27",
  },
  {
    id: 2,
    title: "The Art of Wire Wrapping: Crafting Jewellery with Soul",
    slug: "art-of-wire-wrapping",
    excerpt: "Jewellery has always been more than ornamentation — it is art...",
    content: "Jewellery has always been more than ornamentation — it is art, self-expression, and a tangible connection to beauty. Wire wrapping is one of the oldest and most intimate forms of jewelry making.",
    author: "admin",
    category: "Jewelry, Rings",
    publishedAt: "2023-02-25",
  },
  {
    id: 3,
    title: "A New Era of Diamonds: The Brilliance of Choosing Lab-Grown",
    slug: "new-era-lab-grown-diamonds",
    excerpt: "Diamonds have always been a symbol of love, celebration, and permanence...",
    content: "Diamonds have always been a symbol of love, celebration, and permanence. But the way we source them is evolving. Lab-grown diamonds offer the same chemical, physical, and optical properties as mined diamonds.",
    author: "admin",
    category: "Necklace",
    publishedAt: "2023-02-25",
  },
];

export default function BlogSection() {
  // Direct dummy data ko state mein set kar diya, ab API call ki zarurat nahi
  const [posts] = useState<BlogPost[]>(dummyPosts);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const accents = [
    "from-gold/20 to-transparent",
    "from-amber-200/20 to-transparent",
    "from-yellow-200/20 to-transparent",
  ];

  // Close modal on Escape
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setSelectedPost(null);
  }, []);

  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPost, handleKeyDown]);

  return (
    <>
      <section id="blog" className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3">
              Blog &amp; Articles
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-dark"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Our Recent Posts
            </h2>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* YAHAN FIX KIYA HAI: displayPosts ki jagah posts kar diya */}
            {posts.map((post, i) => (
              <article
                key={post.id}
                className="blog-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className={`h-2 bg-gradient-to-r ${accents[i % accents.length]}`} />
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      {post.author}
                    </span>
                    {post.category && (
                      <span className="text-xs bg-gold/10 text-gold px-2 py-0.5 rounded-full">
                        {post.category.split(",")[0]}
                      </span>
                    )}
                  </div>

                  <h4
                    className="text-lg font-semibold text-dark leading-snug mb-3 group-hover:text-gold transition-colors line-clamp-2"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {post.title}
                  </h4>

                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400">
                      {formatDate(post.publishedAt)}
                    </span>
                    <span className="text-xs text-gold font-medium tracking-wide">
                      Read More →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Blog Detail Modal ─── */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div
            className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Gold top bar */}
            <div className="h-2 bg-gradient-to-r from-gold to-gold-light rounded-t-2xl" />

            <div className="p-8 md:p-10">
              {/* Meta */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {selectedPost.author}
                </span>
                <span className="text-xs text-gray-500">
                  {formatDate(selectedPost.publishedAt)}
                </span>
                {selectedPost.category && (
                  <span className="text-xs bg-gold/10 text-gold px-2 py-0.5 rounded-full">
                    {selectedPost.category}
                  </span>
                )}
              </div>

              <h2
                className="text-2xl md:text-3xl font-bold text-dark leading-tight mb-6"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {selectedPost.title}
              </h2>

              <div className="w-16 h-0.5 bg-gold mb-6" />

              <p className="text-gray-600 leading-relaxed text-base">
                {selectedPost.content}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}