import { useEffect } from "react";
import { scrollReveal } from "./utils/scrollReveal";

// import your components
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatWeDo from "./components/ WhatWeDo";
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
      <div className="reveal"><Hero /></div>
      <div className="reveal"><About /></div>
      <div className="reveal"><WhatWeDo /></div>
      <div className="reveal"><Services /></div>
      <div className="reveal"><Portfolio /></div>
      <div className="reveal"><OurValues /></div>
      <div className="reveal"><Reviews /></div>
      <div className="reveal"><ContactCTA /></div>
      <div className="reveal"><Footer /></div>
    </>
  );
}

export default App;
