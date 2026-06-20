"use client";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-gold text-sm tracking-[0.2em] uppercase mb-3">
            Our Story
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-dark"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            About Manomaya Sparkles
          </h2>
        </div>

        {/* Image + Text Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-[380px] rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://manomayasparkles.com/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-31-at-00.27.25.jpeg"
              alt="Manomaya Sparkles Jewelry"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              We believe luxury should be ethical, affordable, and timeless.
              That&apos;s why we specialize exclusively in lab-grown diamonds —
              offering the same brilliance and purity as mined stones, without
              compromise.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Our jewelry is meticulously crafted in high-quality 14K gold,
              designed with precision to last for generations. With fast service
              and unmatched attention to detail, we deliver not just fine
              jewelry, but also trust and excellence.
            </p>
          </div>
        </div>

        {/* What We Do + Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="bg-cream rounded-2xl p-8">
            <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3
              className="text-xl font-bold text-dark mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              What We Do
            </h3>
            <p className="text-gray-600 leading-relaxed">
              We design and craft exquisite fine and fashion jewellery using
              ethically sourced materials and innovative techniques. From
              everyday elegance to statement pieces, we offer a versatile
              jewellery collection that speaks to your personal style.
            </p>
          </div>

          <div className="bg-cream rounded-2xl p-8">
            <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3
              className="text-xl font-bold text-dark mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To be a globally recognized jewellery brand known for artistic
              excellence, ethical craftsmanship, and empowering self-expression
              through every piece we create.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: "💎", title: "Ethical Sourcing", desc: "Lab-grown diamonds with the same brilliance, zero compromise." },
            { icon: "🏆", title: "Premium Quality", desc: "Crafted in 14K gold with meticulous attention to detail." },
            { icon: "⚡", title: "Fast Service", desc: "Quick turnaround without sacrificing quality or care." },
          ].map((v) => (
            <div key={v.title} className="group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{v.icon}</div>
              <h4
                className="text-lg font-semibold text-dark mb-2"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {v.title}
              </h4>
              <p className="text-sm text-gray-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
