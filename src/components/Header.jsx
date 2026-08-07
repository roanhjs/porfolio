import { useState, useEffect } from "react";

export default function Header() {
  const navItems = [
    {
      title: "Proyectos",
      label: "proyectos",
      url: "/#proyectos",
    },
    {
      title: "Sobre mí",
      label: "sobre-mi",
      url: "/#sobre-mi",
    },
    {
      title: "Contacto",
      label: "contacto",
      url: "roanhjs@gmail.com",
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
      className={`sticky p-4 flex justify-center items-center ${scrolled ? "bg-zinc-800 top-5 rounded-2xl border border-zinc-500" : "top-0"}`}
    >
      <nav>
        <ul className="flex gap-4 items-center justify-center">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="hover:text-indigo-400 font-semibold"
            >
              <a href={item.url} aria-label={item.title}>
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
