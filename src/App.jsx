import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Projects from "./components/Projects";
import About from "./components/About";

export default function App() {
  return (
    <>
      <div class="p-4 relative w-full min-h-dvh text-zinc-100 bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] grid grid-rows-[auto_1fr_auto] place-items-center">
        <Header />
        <main className="w-full h-full flex flex-col items-center justify-center">
          <Hero />
          <Projects />
          <About />
        </main>
        <Footer />
      </div>
    </>
  );
}
