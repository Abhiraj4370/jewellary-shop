"use client";

import { useEffect, useState, useCallback } from "react";

// Update: Changed imageUrl to an array of images to support at least 3 images
interface Product {
  id: number;
  name: string;
  slug: string;
  sku: string | null;
  description: string | null;
  images: string[];
  categorySlug: string;
  featured: boolean | null;
}

const tabs = [
  { label: "All", slug: "" },
  { label: "Rings", slug: "rings" },
  { label: "Earrings", slug: "earrings" },
  { label: "Bracelets", slug: "bracelets" },
  { label: "Necklaces", slug: "necklaces" },
];

// DUMMY DATA: Added hardcoded products with 3 images each so it works on localhost
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Classic Diamond Ring",
    slug: "classic-diamond-ring",
    sku: "RNG-001",
    description: "A beautiful 14k gold diamond ring perfect for any occasion.",
    categorySlug: "rings",
    featured: true,
    images: [
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dwedc096b4/images/hi-res/50D2PTFYXAA09_1.jpg?sw=1000&sh=1000&sm=fit",
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dwe3a47385/images/hi-res/50D2PTFYXAA09_2.jpg?sw=1000&sh=1000&sm=fit",
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dwe3a47385/images/hi-res/50D2PTFYXAA09_3.jpg?sw=1000&sh=1000&sm=fit"
    ],
  },
  {
    id: 2,
    name: "Pearl Drop Earrings",
    slug: "pearl-drop-earrings",
    sku: "EAR-002",
    description: "Elegant pearl drop earrings that add a touch of grace.",
    categorySlug: "earrings",
    featured: false,
    images: [
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw1d5ee909/images/hi-res/511096DCCABA18_1.jpg?sw=1000&sh=1000&sm=fit",
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw1d5ee909/images/hi-res/511096DCCABA18_2.jpg?sw=1000&sh=1000",
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw1d5ee909/images/hi-res/511096DCCABA18_3.jpg?sw=1000&sh=1000&sm=fit"
    ],
  },
  {
    id: 3,
    name: "Gold Chain Bracelet",
    slug: "gold-chain-bracelet",
    sku: "BRC-003",
    description: "Minimalist gold chain bracelet for daily wear.",
    categorySlug: "bracelets",
    featured: true,
    images: [
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw98b4df0f/images/hi-res/51D3B2BBVAA00_1.jpg?sw=1000&sh=1000&sm=fit",
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw98b4df0f/images/hi-res/51D3B2BBVAA00_2.jpg?sw=1000&sh=1000&sm=fit",
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw98b4df0f/images/hi-res/51D3B2BBVAA00_3.jpg?sw=1000&sh=1000&sm=fit"
    ],
  },
  {
    id: 4,
    name: "Classic Necklace Set",
    slug: "classic-necklace-set",
    sku: "NCK-004",
    description: "Stunning classic necklace with a gold set.",
    categorySlug: "necklaces",
    featured: true,
    images: [
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw7fb55af3/images/hi-res/51D3B22DWABA00_1.jpg?sw=640&sh=640&sm=fit",
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw7fb55af3/images/hi-res/51D3B22DWABA00_2.jpg?sw=640&sh=640&sm=fit",
      "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw7fb55af3/images/hi-res/51D3B22DWABA00_3.jpg?sw=640&sh=640&sm=fit"
    ],
  }
];

export default function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Update: Replaced real API call with mock data filtering
  useEffect(() => {
    setLoading(true);
    // Simulate a slight network delay
    const timer = setTimeout(() => {
      const filteredData = activeTab
        ? mockProducts.filter((p) => p.categorySlug === activeTab)
        : mockProducts;
      setProducts(filteredData);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [activeTab]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setSelectedProduct(null);
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProduct, handleKeyDown]);

  return (
    <>
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3">Our Products</p>
            <h2
              className="text-3xl md:text-4xl font-bold text-dark"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Top Selling Products
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.slug}
                onClick={() => setActiveTab(tab.slug)}
                className={`px-6 py-2.5 text-sm font-medium tracking-wide rounded-full border transition-all duration-300 ${activeTab === tab.slug
                  ? "bg-yellow-500 text-white border-yellow-500" // using tailwind colors since custom classes might be missing
                  : "bg-transparent text-gray-800 border-gray-300 hover:border-yellow-500 hover:text-yellow-500"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 aspect-square rounded-lg" />
                  <div className="mt-3 h-4 bg-gray-200 rounded w-3/4" />
                  <div className="mt-2 h-3 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <p className="text-center text-gray-500">No products found in this category.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <button
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="product-card group block text-left cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                    {/* Shows the first image as the thumbnail */}
                    {product.images && product.images.length > 0 && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="product-image w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="product-overlay absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="bg-white text-gray-900 px-4 py-2 rounded-full text-xs font-medium tracking-wide">
                        View Details
                      </span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-900 group-hover:text-yellow-600 transition-colors">
                      {product.name}
                    </h3>
                    {product.sku && (
                      <p className="text-xs text-gray-400 mt-1">SKU: {product.sku}</p>
                    )}
                    <span className="inline-block mt-2 text-xs text-yellow-600 font-medium tracking-wide">
                      Read More →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Product Detail Modal ─── */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <div
            className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Product Images Gallery (Shows all 3+ images) */}
              <div className="p-4 flex flex-col gap-2">
                {selectedProduct.images && selectedProduct.images.length > 0 && (
                  <>
                    <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                      <img
                        src={selectedProduct.images[0]}
                        alt={selectedProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Smaller thumbnail images */}
                    <div className="grid grid-cols-2 gap-2">
                      {selectedProduct.images.slice(1).map((img, index) => (
                        <div key={index} className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                          <img
                            src={img}
                            alt={`${selectedProduct.name} - View ${index + 2}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <h2
                  className="text-2xl md:text-3xl font-bold text-gray-900 mb-2"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {selectedProduct.name}
                </h2>

                {selectedProduct.sku && (
                  <p className="text-sm text-gray-400 mb-4">SKU: {selectedProduct.sku}</p>
                )}

                <div className="w-12 h-0.5 bg-yellow-500 mb-5" />

                <p className="text-gray-600 leading-relaxed text-sm mb-6">
                  {selectedProduct.description}
                </p>

                <div className="bg-gray-50 rounded-xl p-5 mb-6">
                  <h4 className="text-xs font-semibold text-gray-900 mb-3 tracking-wide uppercase">
                    Product Features
                  </h4>
                  <ul className="space-y-2">
                    {[
                      "Lab-grown diamonds",
                      "14K gold setting",
                      "Ethically sourced materials",
                      "Handcrafted with precision",
                      "Certificate of authenticity included",
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <svg className="w-3.5 h-3.5 text-yellow-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="#contact"
                    onClick={() => setSelectedProduct(null)}
                    className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white text-center py-3 px-5 text-sm tracking-widest uppercase transition-all duration-300 rounded-lg"
                  >
                    Inquire Now
                  </a>
                  <a
                    href="https://wa.me/917690866666?text=Hello%2C%20I%20am%20interested%20in%20the%20product%20named%20'Classic%20Diamond%20Ring'."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 border-2 border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-white text-center py-3 px-5 text-sm tracking-widest uppercase transition-all duration-300 rounded-lg"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}