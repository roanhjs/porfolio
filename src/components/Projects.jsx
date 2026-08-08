import { Code, Dot } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "SenpaiCLI",
      description:
        "Senpaicli es una herramienta de línea de comandos (CLI) para descargar y convertir mangas a PDF fácilmente desde distintas fuentes. Por ahora, soporta el módulo mangasin.",
      repo: "https://github.com/roanhjs/senpaicli",
      demo: "/demosenpaicli.webp",
      stack: ["Node.js", "Playwright"],
      status: "En desarrollo",
    },
    {
      title: "Scanpai",
      description:
        "Pequeña app para cuando el capítulo salió pero la traducción no… toca hacerlo tú mismo 😤📚",
      repo: "https://github.com/roanhjs/scanpai",
      demo: "/demoscanpai.png",
      stack: ["Tauri", "Vite", "React", "Tailwind", "Tesseract"],
      status: "En pausa",
    },
  ];
  return (
    <div
      id="proyectos"
      className="py-16 max-w-xl w-full flex flex-col items-start gap-6"
    >
      <h2 className="text-2xl font-bold">
        <Code className="inline-block" /> Proyectos
      </h2>
      <div className="flex flex-col gap-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="w-full flex flex-col items-center gap-4 mb-10"
          >
            <div className="flex flex-col justify-center gap-4">
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-zinc-300 flex items-center">
                  {project?.title}
                  {project?.status && (
                    <span
                      className={`text-sm font-semibold flex items-center ${project?.status === "En desarrollo" ? "text-emerald-500" : "text-yellow-300"}`}
                    >
                      <Dot
                        className={`inline-block ${project?.status === "En desarrollo" ? "text-emerald-500" : "text-amber-300"}`}
                      />
                      {project?.status}
                    </span>
                  )}
                </h3>
                {project.stack && (
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-zinc-700 hover:bg-zinc-600 transition-colors duration-150 border border-zinc-500 py-0.5 px-2 rounded-full text-zinc-400 cursor-default select-none text-sm font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <p className="text-zinc-400 text-balance text-md font-semibold">
                {project?.description}
              </p>
              <a
                href={project?.repo}
                className="max-w-fit flex items-center gap-1 bg-zinc-700 hover:bg-zinc-600 transition-colors duration-150 border border-zinc-500 py-0.5 px-2 rounded-full text-zinc-400 text-sm font-semibold cursor-pointer select-none"
              >
                Código
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"
                  />
                </svg>
              </a>
            </div>

            <div>
              {project?.image ? (
                <img
                  className="w-full rounded-2xl border-2 border-zinc-500/80"
                  src={project?.image}
                  alt={project?.title}
                />
              ) : (
                <img
                  className="w-full rounded-2xl border-2 border-zinc-500/80"
                  src={project?.demo}
                  alt={project?.title}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
