import { useState, useEffect } from "react";

export default function Header() {
  const navItems = [
    {
      title: "Proyectos",
      label: "proyectos",
      url: "#proyectos",
    },
    {
      title: "Sobre mí",
      label: "sobre-mi",
      url: "#sobre-mi",
    },
  ];

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`z-10 sticky p-3 min-h-10 flex justify-center items-center gap-2 transition-all duration-200 border border-transparent rounded-full ${scrolled ? "bg-gray-900/80 top-5 rounded-2xl border border-zinc-500/80 shadow-2xl backdrop-blur-sm" : "top-0"}`}
    >
      <nav className="flex gap-4 items-center justify-center">
        {navItems.map((item) => (
          <a
            key={item.label}
            className="hover:text-amber-300 font-semibold text-zinc-200"
            href={item.url}
            aria-label={item.title}
          >
            {item.title}
          </a>
        ))}
      </nav>
    </header>
  );
}
