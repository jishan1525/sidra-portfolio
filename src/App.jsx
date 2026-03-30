import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ClientWork from './components/ClientWork';
import Writing from './components/Writing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HeroFramer from './components/HeroFramer';


export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroFramer/>
      <Hero />
      <About />
      <ClientWork />
      <Writing />
      <Contact />
      <Footer />
    </div>
  );
}
