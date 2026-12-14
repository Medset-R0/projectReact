import { useState, useEffect } from "react";
import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";
import Home from "./components/home.jsx";
import Projects from "./components/projects.jsx";
import Newsletter from "./components/newsletter.jsx";
import Contact from "./components/contact.jsx";

const views = { home: Home, projects: Projects, newsletter: Newsletter, contact: Contact };
const readHash = () => {
  const name = location.hash.slice(1);
  return name in views ? name : "home";
};

export default function App() {
  const [view, setView] = useState(readHash);

  useEffect(() => {
    const onChange = () => setView(readHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const View = views[view];
  return (
    <main className="page container-fluid d-flex flex-column justify-content-between py-5 px-4">
      <Header view={view} />
      <View />
      <Footer />
    </main>
  );
}
