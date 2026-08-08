import Redes from "./Redes";

export default function Hero() {
  const stack = [
    { title: "Nodejs", category: "Backend" },
    { title: "React", category: "Frontend" },
    { title: "React Native", category: "Mobile" },
    { title: "Expo", category: "Mobile" },
    { title: "Express", category: "Backend" },
    { title: "Hono", category: "Backend" },
    { title: "Supabase", category: "Backend" },
    { title: "Drizzle ORM", category: "Backend" },
    { title: "PostgreSQL", category: "Backend" },
    { title: "SQLite", category: "Backend" },
    { title: "Astro", category: "Frontend" },
    { title: "Vite", category: "Frontend" },
    { title: "Tailwind", category: "Frontend" },
  ];

  // const categories = [...new Set(stack.map((item) => item.category))];
  // const stackByCategory = categories.map((category) =>
  //   stack.filter((item) => item.category === category),
  // );

  return (
    <div className="py-16 max-w-xl w-full flex flex-col items-start gap-6">
      <div className="relative flex items-center justify-center gap-2 cursor-default select-none">
        <img
          src="/avatar.png"
          alt="avatar de Roanh"
          className="relative rounded-full size-20 border-3 border-amber-500"
        />
        <div className="flex flex-col gap-2 items-start">
          <div className="py-0 px-2 flex items-center justify-center transition gap-0.5 bg-amber-500 rounded-full border-2 border-zinc-500/80">
            <img src="/fire.webp" alt="" className="size-6" />
            <p className="font-semibold text-sm">Disponible para trabajar</p>
          </div>
          <div className="flex flex-col gap-4 text-zinc-200">
            <Redes />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold">Encantado, soy Robert</h1>
        <p className="text-zinc-300 text-xl text-balance">
          Desarrollador{" "}
          <span className="relative text-amber-200 font-semibold">
            Junior Full Stack
          </span>
          , entusiasta del desarrollo web y la tecnología. Creando proyectos,
          explorando nuevas herramientas y creciendo con cada línea de código.
        </p>
      </div>

      <div className="flex flex-col gap-4 text-zinc-200">
        <h2 className="text-2xl font-bold">Mi Stack</h2>
        <div className="flex flex-wrap gap-2">
          {/* {stackByCategory.map((category, index) => (
            <div key={index} className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold">{category[0].category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.map((item) => (
                  <span
                    key={item.title}
                    className="bg-zinc-700 hover:bg-zinc-600 transition-colors duration-150 border border-zinc-500 py-0.5 px-2 rounded-full text-zinc-400 cursor-default select-none"
                  >
                    {item.title}
                  </span>
                ))}
              </div>
            </div>
          ))}*/}

          {stack.map((item) => (
            <span
              key={item.title}
              className="bg-zinc-700 hover:bg-zinc-600 transition-colors duration-150 border border-zinc-500 py-0.5 px-2 rounded-full text-zinc-400 cursor-default select-none"
            >
              {item.title}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
