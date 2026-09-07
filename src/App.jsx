import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Education from "./components/Education";
import Footer from "./components/Footer";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <div className="page-atmosphere relative z-10 min-h-screen font-sans text-[var(--text)] antialiased">
      <div className="grain" aria-hidden="true" />
      <div className="relative z-10">
        <Navbar theme={theme} onToggleTheme={toggle} />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Stack />
          <Education />
        </main>
        <Footer />
      </div>
    </div>
  );
}
