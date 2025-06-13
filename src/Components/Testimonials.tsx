"use client"
import Image from "next/image"; 
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const Testimonials: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Chen',
      position: 'CTO, TechFlow Solutions',
      company: 'TechFlow Solutions',
      content: 'Raivan Software transformed our blockchain infrastructure with their expertise. Their team delivered a scalable DeFi platform that exceeded our expectations. The attention to detail and technical excellence is remarkable.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Marcus Rodriguez',
      position: 'Founder, GameStorm Studios',
      company: 'GameStorm Studios',
      content: 'Working with Raivan Software on our multiplayer game was incredible. They brought our vision to life with cutting-edge technology and flawless execution. Our player engagement increased by 300%.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Dr. Emily Watson',
      position: 'Head of Innovation, MedTech AI',
      company: 'MedTech AI',
      content: 'The AI solution developed by Raivan Software revolutionized our diagnostic processes. Their machine learning algorithms improved accuracy by 40% while reducing processing time significantly.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Alex Thompson',
      position: 'CEO, RetailNext',
      company: 'RetailNext',
      content: 'Raivan Software built our entire e-commerce ecosystem from scratch. The scalable architecture they designed handles millions of transactions seamlessly. Outstanding work and professional service.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 px-4 bg-[#08070E]">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our <span className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] bg-clip-text text-transparent">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what industry leaders say about our work.
          </p>
        </div>

        <div className={`relative transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <div className="bg-gradient-to-br from-[#202026] to-[#08070E] rounded-3xl p-8 md:p-12 border border-[#202026] relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#00FFB2]/5 to-[#ABFFE6]/5 opacity-50" />
            
            <div className="relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                {/* Avatar and Info */}
                <div className="text-center lg:text-left">
                  <Image
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].name}
                    className="w-24 h-24 rounded-full mx-auto lg:mx-0 mb-4 border-2 border-[#00FFB2]"
                  />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {testimonials[activeTestimonial].name}
                  </h3>
                  <p className="text-[#00FFB2] font-semibold mb-1">
                    {testimonials[activeTestimonial].position}
                  </p>
                  <p className="text-gray-300">
                    {testimonials[activeTestimonial].company}
                  </p>
                  <div className="flex justify-center lg:justify-start mt-3">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="lg:col-span-2">
                  <div className="relative">
                    <div className="text-6xl text-[#00FFB2] opacity-20 absolute -top-4 -left-2">&quot;</div>
                    <p className="text-xl md:text-2xl text-white leading-relaxed mb-6 relative z-10">
                      {testimonials[activeTestimonial].content}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-[#202026] text-white hover:bg-[#00FFB2] hover:text-[#08070E] transition-all duration-300"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial ? 'bg-[#00FFB2]' : 'bg-[#202026]'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-[#202026] text-white hover:bg-[#00FFB2] hover:text-[#08070E] transition-all duration-300"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;