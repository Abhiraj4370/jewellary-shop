"use client";

export default function LookbookSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="py-0">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Lookbook Image from actual website */}
        <div className="relative h-[500px] lg:h-[600px] overflow-hidden">
          <img
            src="https://manomayasparkles.com/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-31-at-00.27.25.jpeg"
            alt="Manomaya Lookbook"
            className="w-full h-full object-cover"
          />
          {/* Hotspot Dots */}
          <div className="absolute top-1/3 left-1/3 w-4 h-4">
            <span className="absolute inline-flex w-full h-full rounded-full bg-gold opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-gold border-2 border-white" />
          </div>
          <div className="absolute top-1/2 left-2/3 w-4 h-4">
            <span className="absolute inline-flex w-full h-full rounded-full bg-gold opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-gold border-2 border-white" />
          </div>
          <div className="absolute top-2/3 left-1/2 w-4 h-4">
            <span className="absolute inline-flex w-full h-full rounded-full bg-gold opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-gold border-2 border-white" />
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-dark flex items-center justify-center p-12 lg:p-16">
          <div className="text-center max-w-md">
            <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
              Lookbook
            </p>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Jewelry you&apos;ll Love,
              <br />
              Quality you can{" "}
              <span className="text-gold italic">Trust</span>
            </h2>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              Discover our curated collection of handcrafted jewelry featuring
              lab-grown diamonds set in premium 14K gold. Each piece is designed
              to be as unique as you are.
            </p>
            <button
              onClick={() => scrollTo("products")}
              className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer"
            >
              View All
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
