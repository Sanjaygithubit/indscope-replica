import Header from "../components/Header"
import Hero from "../components/Hero"
import About from "../components/About"
import WhatWeDo from "../components/WhatWeDo";
import Services from "../components/Services"
import Portfolio from "../components/Portfolio"
import ContactCTA from "../components/ContactCTA"
import Footer from "../components/Footer"
import Reviews from "../components/Reviews"
import OurValues from "../components/OurValues"

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <WhatWeDo />
      <Portfolio />
      <Reviews />
      <Services />
      <OurValues />
      <ContactCTA /> 
      <Footer />
  </>
  )
}

export default Home
