"use client";
import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';


const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // 🌟 NEW STATE: Store floating particles after hydration
  const [dots, setDots] = useState<
    { left: string; top: string; delay: string; duration: string }[]
  >([]);

  // 📌 Generate floating particles only on the client after mount
  useEffect(() => {
    const newDots = Array.from({ length: 50 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${2 + Math.random() * 3}s`,
    }));
    setDots(newDots);
  }, []);

  // 📌 Track mouse for background animation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 📌 Scroll to contact section
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* 🌌 Animated Mouse-Tracking Background */}
      <div className="absolute inset-0 bg-gradient-radial from-[#000000] via-[#08070E] to-[#08070E]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 255, 178, 0.1), transparent 40%)`,
          }}
        />
      </div>

      {/* 💫 Floating Particles - hydration-safe */}
      <div className="absolute inset-0 pointer-events-none">
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#00FFB2] rounded-full opacity-20 animate-pulse"
            style={{
              left: dot.left,
              top: dot.top,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
          />
        ))}
      </div>

      {/* ✨ Main Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="animate-fade-in-up">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-8 w-8 text-[#00FFB2] mr-3 animate-pulse" />
            <span className="text-[#00FFB2] text-lg font-semibold">
              Innovation Starts Here
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="block">Empowering</span>
            <span className="block bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] bg-clip-text text-transparent">
              Digital Futures
            </span>
            <span className="block">with Innovation</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Raivan Software crafts cutting-edge solutions in blockchain, AI,
            gaming, and web development. We transform visionary ideas into
            digital reality.
          </p>

          <button
            onClick={scrollToContact}
            className="group bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] text-[#08070E] px-8 py-4 rounded-full text-lg font-semibold hover:shadow-[0_0_40px_rgba(0,255,178,0.3)] transition-all duration-300 transform hover:scale-105"
          >
            Let&apos;s Build the Future Together
            <ArrowRight className="inline-block ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* ⬇️ Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-[#00FFB2] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[#00FFB2] rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
