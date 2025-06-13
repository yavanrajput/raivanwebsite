"use client"
import React from 'react';
import { Target, Eye, Zap } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const About: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-[#08070E] to-[#0a0a0f]">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] bg-clip-text text-transparent">Raivan Software</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We are pioneers in the digital frontier, crafting tomorrow&apos;s technology today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              description: 'To empower businesses with cutting-edge technology solutions that drive innovation, efficiency, and sustainable growth in the digital age.'
            },
            {
              icon: Eye,
              title: 'Our Vision',
              description: 'To be the leading force in digital transformation, creating a future where technology seamlessly enhances human potential and business success.'
            },
            {
              icon: Zap,
              title: 'Our Values',
              description: 'Innovation, excellence, integrity, and collaboration form the foundation of everything we do, ensuring exceptional results for every client.'
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`text-center transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: isVisible ? `${index * 200}ms` : '0ms' }}
              >
                <div className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <Icon className="h-10 w-10 text-[#08070E]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className={`bg-gradient-to-r from-[#202026] to-[#1a1a20] rounded-3xl p-8 md:p-12 border border-[#202026] transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`} style={{ transitionDelay: isVisible ? '600ms' : '0ms' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
                Why Choose <span className="text-[#00FFB2]">Raivan Software</span>?
              </h3>
              <div className="space-y-4">
                {[
                  'Expert team with 10+ years of combined experience',
                  'Cutting-edge technology stack and best practices',
                  'Agile development methodology for faster delivery',
                  'Full-cycle development from concept to deployment',
                  '24/7 support and maintenance services',
                  'Proven track record with 100+ successful projects'
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#00FFB2] rounded-full" />
                    <span className="text-gray-300">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#00FFB2]/20 to-[#ABFFE6]/20 rounded-2xl p-8 backdrop-blur-sm">
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#00FFB2] mb-2">100+</div>
                  <div className="text-white mb-4">Projects Completed</div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-3xl font-bold text-[#ABFFE6]">50+</div>
                      <div className="text-gray-300 text-sm">Happy Clients</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-[#ABFFE6]">99%</div>
                      <div className="text-gray-300 text-sm">Success Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;