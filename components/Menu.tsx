const menuItems = [
  {
    name: "Pour Over",
    thai: "พัวโอเวอร์",
    description:
      "ชงด้วยมือ ดึงรสละเอียดของเมล็ด single origin ออกมาทีละหยด หวาน นุ่ม และหอมกรุ่น",
    price: 120,
    badge: "แนะนำ",
    tag: "filter",
    color: "from-[#c8864a] to-[#9c6534]",
  },
  {
    name: "Espresso",
    thai: "เอสเปรสโซ",
    description:
      "กาแฟเข้มข้นแบบคลาสสิก แรงอ่อนตามใจ หัวใจของเครื่องดื่มกาแฟทุกแก้ว",
    price: 80,
    badge: null,
    tag: "espresso",
    color: "from-[#7a4a22] to-[#5c3317]",
  },
  {
    name: "Oat Latte",
    thai: "ลาเตนมข้าวโอ๊ต",
    description:
      "เอสเปรสโซผสมนมข้าวโอ๊ตออร์แกนิก หอมหวาน ครีมมี่ เหมาะสำหรับทุกคน",
    price: 135,
    badge: "Best Seller",
    tag: "milk",
    color: "from-[#d4956a] to-[#b07040]",
  },
  {
    name: "Cold Brew Tonic",
    thai: "โคลด์บรูโทนิค",
    description:
      "cold brew แช่ 24 ชม. ผสม tonic water เย็นจัด รสชาติสดชื่น ฟอง ซ่า",
    price: 130,
    badge: null,
    tag: "iced",
    color: "from-[#8fa8a0] to-[#5c7a72]",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 px-6 bg-[#f5e6d0]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block mb-4 text-xs tracking-widest uppercase font-[family-name:var(--font-lato)] text-[#a0522d]">
            สิ่งที่เราชง
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-[#2c1a0e]">
            เมนูของเรา
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="group bg-[#fdf6ee] rounded-2xl overflow-hidden border border-[#e8d5b7] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Color band */}
              <div
                className={`h-2 bg-gradient-to-r ${item.color}`}
              />

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs font-[family-name:var(--font-lato)] uppercase tracking-widest text-[#a0522d] mb-1 block">
                      {item.tag}
                    </span>
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#2c1a0e]">
                      {item.name}
                    </h3>
                    <p className="text-sm font-[family-name:var(--font-lato)] text-[#7a5c3c]">
                      {item.thai}
                    </p>
                  </div>
                  {item.badge && (
                    <span className="shrink-0 px-3 py-1 rounded-full text-xs font-[family-name:var(--font-lato)] bg-[#5c3317] text-[#fdf6ee]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <p className="font-[family-name:var(--font-lato)] text-sm text-[#5a3a22]/75 leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#5c3317]">
                    ฿{item.price}
                  </span>
                  <span className="text-xs font-[family-name:var(--font-lato)] text-[#a0522d]/60 uppercase tracking-wider">
                    ต่อแก้ว
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-sm font-[family-name:var(--font-lato)] text-[#7a5c3c]">
          * เมนูทั้งหมดสามารถปรับความหวานและไม่ใส่น้ำตาลได้ตามต้องการ
        </p>
      </div>
    </section>
  );
}
