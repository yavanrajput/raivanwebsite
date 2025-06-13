"use client"
import Image from "next/image"; 
import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const Portfolio: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: 'DeFi Trading Platform',
      category: 'Blockchain',
      description: 'A comprehensive decentralized finance platform with automated trading, yield farming, and portfolio management features.',
      tech: ['Solidity', 'React', 'Web3.js', 'Node.js'],
      image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'AI-Powered Analytics Dashboard',
      category: 'Artificial Intelligence',
      description: 'Machine learning dashboard providing real-time insights and predictive analytics for business intelligence.',
      tech: ['Python', 'TensorFlow', 'React', 'PostgreSQL'],
      image: 'https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Multiplayer Battle Arena',
      category: 'Gaming',
      description: 'Real-time multiplayer game with advanced physics, matchmaking, and cross-platform compatibility.',
      tech: ['Unity', 'C#', 'WebRTC', 'AWS'],
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-green-500 to-blue-600'
    },
    {
      title: 'E-commerce Ecosystem',
      category: 'Web Development',
      description: 'Full-stack e-commerce solution with micro-services architecture, payment integration, and inventory management.',
      tech: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <section id="portfolio" className="py-20 px-4 bg-[#08070E]">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Showcasing our latest projects and innovative solutions across various industries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Project Navigation */}
          <div className={`space-y-4 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            {projects.map((project, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 border ${
                  activeProject === index
                    ? 'bg-gradient-to-r from-[#00FFB2]/10 to-[#ABFFE6]/10 border-[#00FFB2]'
                    : 'bg-[#202026] border-[#202026] hover:border-[#00FFB2]/50'
                }`}
                onClick={() => setActiveProject(index)}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${project.color} text-white`}>
                    {project.category}
                  </span>
                  <div className="flex space-x-2">
                    <ExternalLink className="h-5 w-5 text-gray-400 hover:text-[#00FFB2] transition-colors cursor-pointer" />
                    <Github className="h-5 w-5 text-gray-400 hover:text-[#00FFB2] transition-colors cursor-pointer" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-[#08070E] text-[#00FFB2] text-xs rounded border border-[#00FFB2]/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Project Preview */}
          <div className={`relative transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
              <div className="relative bg-[#202026] rounded-2xl overflow-hidden border border-[#202026]">
                <Image
                  src={projects[activeProject].image}
                  alt={projects[activeProject].title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08070E] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {projects[activeProject].title}
                  </h3>
                  <p className="text-gray-300 mb-4">
                    {projects[activeProject].description}
                  </p>
                  <div className="flex space-x-3">
                    <button className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] text-[#08070E] px-4 py-2 rounded-lg font-medium hover:shadow-[0_0_20px_rgba(0,255,178,0.3)] transition-all duration-300">
                      View Project
                    </button>
                    <button className="border border-[#00FFB2] text-[#00FFB2] px-4 py-2 rounded-lg font-medium hover:bg-[#00FFB2] hover:text-[#08070E] transition-all duration-300">
                      Source Code
                    </button>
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

export default Portfolio;