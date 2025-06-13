"use client"
import About from "@/Components/About";
import Contact from "@/Components/Contact";
import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import Hero from "@/Components/Hero";
import Portfolio from "@/Components/Portfolio";
import Services from "@/Components/Services";
import TechStack from "@/Components/TechStack";
import Testimonials from "@/Components/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#08070E] min-h-screen">
      <Header/>
      <Hero />
      <Services />
      <About />
      <Portfolio/>
      <TechStack />
      <Testimonials /> 
       <Contact />
       <Footer /> 
    </div>
  );
}
