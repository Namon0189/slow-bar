export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Visual block */}
        <div className="relative">
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#d4956a] to-[#8b5e3c] overflow-hidden flex items-center justify-center">
            {/* Coffee cup illustration using CSS */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-16 rounded-b-full bg-[#fdf6ee]/20 border-4 border-[#fdf6ee]/40 relative">
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-16 h-3 rounded-full bg-[#2c1a0e]/30" />
              </div>
              <div className="w-32 h-2 rounded-full bg-[#fdf6ee]/30" />
            </div>
          </div>
          {/* Floating card */}
          <div className="absolute -bottom-6 -right-6 bg-[#fdf6ee] border border-[#e8d5b7] rounded-2xl p-4 shadow-xl">
            <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#5c3317]">
              2019
            </p>
            <p className="text-xs font-[family-name:var(--font-lato)] text-[#7a5c3c] mt-1">
              ก่อตั้งร้าน
            </p>
          </div>
        </div>

        {/* Text */}
        <div>
          <span className="inline-block mb-4 text-xs tracking-widest uppercase font-[family-name:var(--font-lato)] text-[#a0522d]">
            เรื่องราวของเรา
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-[#2c1a0e] mb-6 leading-tight">
            กาแฟดี <br /> ต้องใช้เวลา
          </h2>
          <div className="space-y-4 font-[family-name:var(--font-lato)] text-[#5a3a22]/85 leading-relaxed">
            <p>
              Slow Bar เริ่มต้นจากความเชื่อว่ากาแฟที่ดีที่สุดคือกาแฟที่ชงด้วยใจ
              เราคัดสรรเมล็ดกาแฟ single origin จากไร่กาแฟในประเทศไทยและภูมิภาค
              เพื่อนำเสนอรสชาติที่แท้จริงของกาแฟในแต่ละแก้ว
            </p>
            <p>
              ที่นี่คุณจะไม่มีแถวยาวหรือเสียงเร่งรีบ
              เพียงแค่นั่งลง ผ่อนคลาย และให้เรื่องราวในแก้วกาแฟพาคุณไป
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { value: "12+", label: "ออริจิน" },
              { value: "5", label: "วิธีชง" },
              { value: "∞", label: "ความสุข" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#5c3317]">
                  {stat.value}
                </p>
                <p className="text-xs font-[family-name:var(--font-lato)] text-[#7a5c3c] mt-1 tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
