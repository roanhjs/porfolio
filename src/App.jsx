import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <main class="relative w-full min-h-dvh text-zinc-100 bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] grid grid-rows-[1fr_auto] place-items-center">
        <Header />
        <Hero />
        <Footer />
      </main>
    </>
  );
}
