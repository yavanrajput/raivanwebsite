"use client"
import React from 'react';
import { Blocks, Brain, Gamepad2, Globe, Code, Smartphone } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const Services: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  const services = [
    {
      icon: Blocks,
      title: 'Blockchain Development',
      description: 'Smart contracts, DeFi protocols, and decentralized applications built with cutting-edge blockchain technology.',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      icon: Brain,
      title: 'Artificial Intelligence Solutions',
      description: 'Machine learning models, neural networks, and AI-powered applications that drive intelligent automation.',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      icon: Gamepad2,
      title: 'Gaming Software Development',
      description: 'Immersive gaming experiences, from mobile games to complex multiplayer platforms and VR applications.',
      gradient: 'from-green-500 to-blue-600'
    },
    {
      icon: Globe,
      title: 'Web Application Development',
      description: 'Responsive, scalable web applications using modern frameworks and cloud-native architectures.',
      gradient: 'from-orange-500 to-red-600'
    },
    {
      icon: Code,
      title: 'Custom Software Development',
      description: 'Tailored software solutions designed to meet your unique business requirements and workflows.',
      gradient: 'from-teal-500 to-green-600'
    },
    {
      icon: Smartphone,
      title: 'Mobile Application Development',
      description: 'Native and cross-platform mobile apps that deliver exceptional user experiences across all devices.',
      gradient: 'from-indigo-500 to-purple-600'
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-[#08070E]">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From blockchain to AI, we deliver comprehensive technology solutions that drive innovation and growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group relative bg-gradient-to-br from-[#202026] to-[#08070E] p-8 rounded-2xl border border-[#202026] hover:border-[#00FFB2] transition-all duration-500 transform hover:scale-105 hover:shadow-[0_0_40px_rgba(0,255,178,0.2)] ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 150}ms` : '0ms'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB2]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                
                <div className="relative z-10">
                  <div className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] p-3 rounded-xl w-fit mb-6 group-hover:shadow-[0_0_20px_rgba(0,255,178,0.4)] transition-all duration-300">
                    <Icon className="h-8 w-8 text-[#08070E]" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#00FFB2] transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[#00FFB2]/10 to-[#ABFFE6]/10 blur-xl" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;