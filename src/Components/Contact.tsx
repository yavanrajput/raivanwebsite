"use client"
import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const Contact: React.FC = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
    alert('Message sent successfully! We\'ll get back to you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-[#08070E] to-[#0a0a0f]">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let&apos;s Start <span className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] bg-clip-text text-transparent">Building</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to transform your ideas into reality? Get in touch with our team of experts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="bg-gradient-to-br from-[#202026] to-[#08070E] rounded-2xl p-8 border border-[#202026] h-full">
              <h3 className="text-3xl font-bold text-white mb-8">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-[#08070E]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email Us</h4>
                    <p className="text-gray-300">admin@raivansoftware.com</p>
                    <p className="text-gray-300">business@raivansoftware.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-[#08070E]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Call Us</h4>
                    <p className="text-gray-300">+91 9571522309</p>
                    <p className="text-gray-300">+91 9529575049</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-[#08070E]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Visit Us</h4>
                    <p className="text-gray-300">Plot No. 30, H Block Noida</p>
                    <p className="text-gray-300">Near Electronic City Metro Station, 201304</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-[#00FFB2]/10 to-[#ABFFE6]/10 rounded-xl border border-[#00FFB2]/20">
                <h4 className="text-white font-semibold mb-2">Response Time</h4>
                <p className="text-gray-300 text-sm">
                  We typically respond to all inquiries within 24 hours. For urgent matters, 
                  please call us directly.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-[#202026] to-[#08070E] rounded-2xl p-8 border border-[#202026] h-full">
              <h3 className="text-3xl font-bold text-white mb-8">Send us a Message</h3>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-white font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#08070E] border border-[#202026] rounded-lg text-white placeholder-gray-400 focus:border-[#00FFB2] focus:outline-none focus:ring-2 focus:ring-[#00FFB2]/20 transition-all duration-300"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#08070E] border border-[#202026] rounded-lg text-white placeholder-gray-400 focus:border-[#00FFB2] focus:outline-none focus:ring-2 focus:ring-[#00FFB2]/20 transition-all duration-300"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-white font-semibold mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-[#08070E] border border-[#202026] rounded-lg text-white placeholder-gray-400 focus:border-[#00FFB2] focus:outline-none focus:ring-2 focus:ring-[#00FFB2]/20 transition-all duration-300 resize-none"
                    placeholder="Tell us about your project, requirements, and how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#00FFB2] to-[#ABFFE6] text-[#08070E] py-4 rounded-lg font-semibold hover:shadow-[0_0_40px_rgba(0,255,178,0.3)] transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#08070E] mr-2" />
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      Send Message
                      <Send className="ml-2 h-5 w-5" />
                    </div>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;