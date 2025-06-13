"use client"
import React from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { 
  FaReact, FaAngular, FaVuejs, FaNodeJs, FaPython, FaJava, FaDocker, FaAws, FaGitAlt, FaRust, FaSwift,
  FaMobileAlt, FaDatabase, FaCloud, FaJs, FaHtml5, FaCss3Alt, FaPhp, FaLaravel, FaUnity, FaGithub, FaGitlab
} from 'react-icons/fa';
import { SiNextdotjs, SiNuxtdotjs, SiSvelte, SiTailwindcss, SiFramer, SiNestjs, SiExpress, SiSolidity, SiEthers, SiTensorflow, SiPytorch, SiOpenai, SiUnrealengine, SiFlutter, SiKotlin, SiKubernetes, SiPostgresql, SiMongodb, SiGraphql } from 'react-icons/si';

const TechStack: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  const technologies = [
    { name: 'React', icon: <FaReact />, category: 'Frontend' },
    { name: 'Next.js', icon: <SiNextdotjs />, category: 'Frontend' },
    { name: 'Angular', icon: <FaAngular />, category: 'Frontend' },
    { name: 'Vue.js', icon: <FaVuejs />, category: 'Frontend' },
    { name: 'Nuxt.js', icon: <SiNuxtdotjs />, category: 'Frontend' },
    { name: 'Svelte', icon: <SiSvelte />, category: 'Frontend' },

    { name: 'Tailwind CSS', icon: <SiTailwindcss />, category: 'Styling' },
    // { name: 'Material UI', icon: <SiMaterialui />, category: 'UI Libraries' },
    { name: 'Framer Motion', icon: <SiFramer />, category: 'Animation' },

    { name: 'Node.js', icon: <FaNodeJs />, category: 'Backend' },
    { name: 'Python', icon: <FaPython />, category: 'Backend' },
    { name: 'Java', icon: <FaJava />, category: 'Backend' },
    { name: 'Go', icon: <FaJs />, category: 'Backend' },
    { name: 'Rust', icon: <FaRust />, category: 'Backend' },
    { name: 'C# (.NET)', icon: <FaJs />, category: 'Backend' },
    { name: 'PHP', icon: <FaPhp />, category: 'Backend' },
    { name: 'Laravel', icon: <FaLaravel />, category: 'Backend' },
    { name: 'Express.js', icon: <SiExpress />, category: 'Backend' },
    { name: 'NestJS', icon: <SiNestjs />, category: 'Backend' },

    { name: 'Solidity', icon: <SiSolidity />, category: 'Blockchain' },
    // { name: 'Hardhat', icon: <SiHardhat />, category: 'Blockchain' },
    { name: 'ethers.js', icon: <SiEthers />, category: 'Blockchain' },

    { name: 'TensorFlow', icon: <SiTensorflow />, category: 'AI/ML' },
    { name: 'PyTorch', icon: <SiPytorch />, category: 'AI/ML' },
    { name: 'OpenAI', icon: <SiOpenai />, category: 'AI/ML' },

    { name: 'Unity', icon: <FaUnity />, category: 'Gaming' },
    { name: 'Unreal Engine', icon: <SiUnrealengine />, category: 'Gaming' },

    { name: 'Flutter', icon: <SiFlutter />, category: 'Mobile' },
    { name: 'React Native', icon: <FaMobileAlt />, category: 'Mobile' },
    { name: 'Swift', icon: <FaSwift />, category: 'Mobile' },
    { name: 'Kotlin', icon: <SiKotlin />, category: 'Mobile' },

    { name: 'AWS', icon: <FaAws />, category: 'Cloud' },
    { name: 'Docker', icon: <FaDocker />, category: 'DevOps' },
    { name: 'Kubernetes', icon: <SiKubernetes />, category: 'DevOps' },

    { name: 'PostgreSQL', icon: <SiPostgresql />, category: 'Database' },
    { name: 'MongoDB', icon: <SiMongodb />, category: 'Database' },

    { name: 'GraphQL', icon: <SiGraphql />, category: 'API' },
    { name: 'REST API', icon: <FaDatabase />, category: 'API' }
  ];

  const categories = [...new Set(technologies.map(tech => tech.category))];

  return (
    <section id="tech-stack" className="py-20 px-4 bg-gradient-to-b from-[#08070E] to-[#0a0a0f]">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We leverage cutting-edge technologies to build robust, scalable, and innovative solutions.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category, categoryIndex) => (
            <div
              key={category}
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: isVisible ? `${categoryIndex * 200}ms` : '0ms' }}
            >
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                {category}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {technologies
                  .filter(tech => tech.category === category)
                  .map((tech, index) => (
                    <div
                      key={tech.name}
                      className="group bg-gradient-to-br from-[#202026] to-[#08070E] p-6 rounded-xl border border-[#202026] hover:border-[#00FFB2] transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,178,0.2)] cursor-pointer relative"
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300 mx-auto">
                          {tech.icon}
                        </div>
                        <h4 className="text-white font-semibold group-hover:text-[#00FFB2] transition-colors duration-300">
                          {tech.name}
                        </h4>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#00FFB2]/5 to-[#ABFFE6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`} style={{ transitionDelay: isVisible ? '800ms' : '0ms' }}>
          <div className="bg-gradient-to-r from-[#202026] to-[#1a1a20] rounded-2xl p-8 border border-[#202026]">
            <h3 className="text-2xl font-bold text-white mb-4">
              Always <span className="text-[#00FFB2]">Evolving</span>
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Our tech stack is constantly evolving to incorporate the latest technologies and best practices. 
              We stay ahead of the curve to deliver cutting-edge solutions that give our clients a competitive advantage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;