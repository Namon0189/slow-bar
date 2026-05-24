import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#fdf6ee] text-[#2c1a0e]">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Contact />
    </main>
  );
}
