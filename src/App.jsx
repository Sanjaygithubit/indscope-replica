import { useEffect } from "react";
import { scrollReveal } from "./utils/scrollReveal";

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatWeDo from "./components/WhatWeDo";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import OurValues from "./components/OurValues";
import Reviews from "./components/Reviews";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    scrollReveal();
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <About />
      <WhatWeDo />
      <Services />
      <Portfolio />
      <OurValues />
      <Reviews />
      <ContactCTA />
      <Footer />
    </>
  );
}

export default App;
