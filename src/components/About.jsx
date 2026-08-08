import { UserStar } from "lucide-react";

export default function About() {
  return (
    <div
      id="sobre-mi"
      className="max-w-xl w-full flex flex-col items-start gap-4"
    >
      <div className="flex items-center gap-2">
        <UserStar />
        <h3 className="text-2xl font-bold">Sobre mí</h3>
      </div>
      <div className="text-zinc-300 flex flex-col gap-4">
        <p>
          Mi historia con la programación comenzó en la escuela; todavía
          recuerdo mi primera clase de{" "}
          <span className="text-amber-200">HTML y CSS</span>. No sabía en ese
          momento que unas cuantas líneas de código terminarían convirtiéndose
          en algo que disfrutaría tanto.
        </p>

        <p>
          Me gusta programar, aprender nuevas tecnologías y, sobre todo,{" "}
          <span className="text-amber-200">
            crear cosas a partir de una idea
          </span>
          . Disfruto experimentar y convertir esas ideas en herramientas que
          puedan servirme a mí o a alguien más. Siempre hay algo nuevo que
          aprender y{" "}
          <span className="text-amber-200">alguna otra cosa que construir</span>
          .
        </p>

        <p>
          Fuera del código, soy fan del{" "}
          <span className="text-amber-200">anime, el cine y las series</span>. Y
          si hablamos de{" "}
          <span className="text-amber-200">
            superhéroes, ahí ya soy bastante fanático
          </span>
          . 🦸‍♂️
        </p>
      </div>
    </div>
  );
}
