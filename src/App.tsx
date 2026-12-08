import { useEffect } from 'react';
import { site } from './content';
import Header from './components/Header';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    document.title = `${site.name} | ${site.role}`;
  }, []);

  return (
    <>
      <Header />
      <main id="main">
      </main>
      <Footer />
    </>
  );
}
