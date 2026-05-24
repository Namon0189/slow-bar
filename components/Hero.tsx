export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 60% 40%, #d4956a22 0%, transparent 60%), linear-gradient(160deg, #fdf6ee 0%, #f5e6d0 50%, #eedfc8 100%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[#c8864a]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-[#8b5e3c]/10 blur-2xl pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        {/* Tagline chip */}
        <span className="inline-block mb-6 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase font-[family-name:var(--font-lato)] font-700 bg-[#c8864a]/15 text-[#7a4a22] border border-[#c8864a]/30">
          Specialty Coffee · Bangkok
        </span>

        <h1 className="font-[family-name:var(--font-playfair)] text-6xl md:text-8xl font-bold leading-tight text-[#2c1a0e] mb-6">
          Slow Bar
        </h1>

        <p className="font-[family-name:var(--font-lato)] text-lg md:text-xl text-[#5a3a22]/80 leading-relaxed mb-10">
          ดื่มช้า ๆ ให้รสชาติบอกเล่าเรื่องราว
          <br className="hidden md:block" />
          เพราะบางทีการหยุดพักก็คือของขวัญที่ดีที่สุด
        </p>

        <a
          href="#menu"
          className="inline-block px-8 py-4 rounded-full bg-[#5c3317] text-[#fdf6ee] text-sm font-[family-name:var(--font-lato)] font-700 tracking-wider uppercase transition-all duration-200 hover:bg-[#7a4a22] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          ดูเมนู
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs font-[family-name:var(--font-lato)] tracking-widest uppercase text-[#5c3317]">
          scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[#5c3317] to-transparent" />
      </div>
    </section>
  );
}
