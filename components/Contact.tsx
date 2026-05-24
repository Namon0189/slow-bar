const socials = [
  {
    name: "Instagram",
    handle: "@slowbar.bkk",
    href: "https://instagram.com/slowbar.bkk",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    handle: "Slow Bar Coffee",
    href: "https://facebook.com/slowbarcoffee",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "LINE",
    handle: "@slowbar",
    href: "https://line.me/ti/p/@slowbar",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.105.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block mb-4 text-xs tracking-widest uppercase font-[family-name:var(--font-lato)] text-[#a0522d]">
            มาหาเรา
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-[#2c1a0e]">
            ติดต่อ & เยี่ยมชม
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Location */}
          <div className="bg-[#f5e6d0] rounded-2xl p-8 border border-[#e8d5b7]">
            <div className="w-10 h-10 rounded-xl bg-[#5c3317] text-[#fdf6ee] flex items-center justify-center mb-5">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path
                  fillRule="evenodd"
                  d="M11.54 22.351l.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-2.079 3.208-4.461 3.208-7.027A8.5 8.5 0 0 0 12 3.5a8.5 8.5 0 0 0-8.5 8.5c0 2.566 1.264 4.948 3.208 7.027a19.579 19.579 0 0 0 2.683 2.282c.366.254.727.492 1.08.703l.064.038zM12 10.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#2c1a0e] mb-3">
              ที่อยู่
            </h3>
            <p className="font-[family-name:var(--font-lato)] text-[#5a3a22]/80 leading-relaxed text-sm">
              123/45 ถนนสุขุมวิท 55
              <br />
              แขวงคลองตันเหนือ เขตวัฒนา
              <br />
              กรุงเทพมหานคร 10110
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-xs font-[family-name:var(--font-lato)] text-[#a0522d] hover:underline tracking-wide"
            >
              เปิดใน Google Maps →
            </a>
          </div>

          {/* Hours */}
          <div className="bg-[#f5e6d0] rounded-2xl p-8 border border-[#e8d5b7]">
            <div className="w-10 h-10 rounded-xl bg-[#5c3317] text-[#fdf6ee] flex items-center justify-center mb-5">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path
                  fillRule="evenodd"
                  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#2c1a0e] mb-3">
              เวลาเปิด-ปิด
            </h3>
            <div className="space-y-2 font-[family-name:var(--font-lato)] text-sm text-[#5a3a22]/80">
              <div className="flex justify-between">
                <span>จันทร์ – ศุกร์</span>
                <span className="font-bold text-[#2c1a0e]">08:00 – 18:00</span>
              </div>
              <div className="h-px bg-[#e8d5b7]" />
              <div className="flex justify-between">
                <span>เสาร์ – อาทิตย์</span>
                <span className="font-bold text-[#2c1a0e]">09:00 – 20:00</span>
              </div>
              <div className="h-px bg-[#e8d5b7]" />
              <div className="flex justify-between">
                <span>วันหยุดนักขัตฤกษ์</span>
                <span className="font-bold text-[#c0392b]">ปิด</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="bg-[#f5e6d0] rounded-2xl p-8 border border-[#e8d5b7]">
            <div className="w-10 h-10 rounded-xl bg-[#5c3317] text-[#fdf6ee] flex items-center justify-center mb-5">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path
                  fillRule="evenodd"
                  d="M15.75 4.5a3 3 0 1 1 .825 2.066l-8.421 4.679a3.002 3.002 0 0 1 0 1.51l8.421 4.679a3 3 0 1 1-.729 1.31l-8.421-4.678a3 3 0 1 1 0-4.132l8.421-4.679a3 3 0 0 1-.096-.755z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#2c1a0e] mb-3">
              โซเชียลมีเดีย
            </h3>
            <div className="space-y-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-[family-name:var(--font-lato)] text-[#5a3a22]/80 hover:text-[#5c3317] transition-colors group"
                >
                  <span className="text-[#a0522d] group-hover:text-[#5c3317] transition-colors">
                    {s.icon}
                  </span>
                  <span>
                    <span className="text-[#7a5c3c] text-xs block leading-none mb-0.5">
                      {s.name}
                    </span>
                    {s.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-5xl mx-auto mt-16 pt-8 border-t border-[#e8d5b7] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#5c3317]">
          Slow Bar
        </p>
        <p className="text-xs font-[family-name:var(--font-lato)] text-[#7a5c3c] text-center">
          © {new Date().getFullYear()} Slow Bar Coffee. All rights reserved.
        </p>
        <p className="text-xs font-[family-name:var(--font-lato)] text-[#a08060]">
          Designed &amp; built by Namon Kongkaew
        </p>
      </div>
    </section>
  );
}
