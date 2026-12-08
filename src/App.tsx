import { useEffect } from 'react';
import { site } from './content';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

export default function App() {
  useEffect(() => {
    document.title = `${site.name} | ${site.role}`;
  }, []);

  return (
    <>
      <Header />
      <main id="main">
        <About></About>
        <Projects></Projects>
        <Contact></Contact>
      </main>
      <Footer />
    </>
  );
}
