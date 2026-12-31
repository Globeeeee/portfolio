import Backdrop from "./components/Backdrop.jsx";
import { matchCaseStudy } from "./routes.js";
import CaseStudy from "./pages/CaseStudy.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";

export default function App({ path }) {
  const study = matchCaseStudy(path);
  const isHome = path === "/" || path === "/index.html";

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Backdrop />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {study ? <CaseStudy study={study} /> : isHome ? <Home /> : <NotFound />}
      </main>
      <Footer />
    </>
  );
}
