"use client"
import React from 'react';
import { Code, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: ['Blockchain Development', 'AI Solutions', 'Gaming Development', 'Web Applications', 'Mobile Apps'],
    Company: ['About Us', 'Our Team', 'Careers', 'Blog', 'Contact'],
    Resources: ['Documentation', 'Case Studies', 'Whitepapers', 'API Reference', 'Support'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security']
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Mail, href: '#', label: 'Email' }
  ];

  return (
    <footer className="bg-[#08070E] border-t border-[#202026]">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] p-2 rounded-lg">
                <Code className="h-6 w-6 text-[#08070E]" />
              </div>
              <span className="text-2xl font-bold text-white">Raivan Software</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering digital futures with innovative software solutions. 
              We transform visionary ideas into cutting-edge technology.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="bg-[#202026] p-3 rounded-lg text-gray-400 hover:text-[#00FFB2] hover:bg-[#00FFB2]/10 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-[#00FFB2] transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-[#202026] pt-8 mb-8">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              Stay Updated with <span className="text-[#00FFB2]">Innovation</span>
            </h3>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter for the latest insights in technology, industry trends, and company updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-[#202026] border border-[#202026] rounded-lg text-white placeholder-gray-400 focus:border-[#00FFB2] focus:outline-none focus:ring-2 focus:ring-[#00FFB2]/20 transition-all duration-300"
              />
              <button className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] text-[#08070E] px-6 py-3 rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(0,255,178,0.3)] transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#202026] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              © {currentYear} Raivan Software. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-300">
              <span>Made with ❤️ for the future</span>
              <span className="flex items-center space-x-2">
                <span>Powered by</span>
                <div className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] bg-clip-text text-transparent font-semibold">
                  Innovation
                </div>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;