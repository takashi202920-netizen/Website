import { } from 'react';
import { Shield, Award, Factory, CheckCircle, Phone, Mail, MapPin } from 'lucide-react';
import { TypewriterText } from '@/react-app/components/TypewriterText';
import { AnimatedCounter } from '@/react-app/components/AnimatedCounter';
import { useInView } from '@/react-app/hooks/useTypewriter';

function FadeInSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { ref, isInView } = useInView(0.2);
  
  return (
<div 
  ref={ref} 
  className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
>
  {children}
</div>
  );
}

export default function Home() {
  const scrollToSection = (id: string) => {
document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
<div className="min-h-screen">
  {/* Hero Section - Dark Theme with Steel Background */}
  <section className="relative min-h-screen bg-black overflow-hidden">
    {/* Background Image with Overlay - Steel Industry with Crane */}
    <div 
      className="absolute inset-0 bg-cover bg-center opacity-30"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1920&q=80')`
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-transparent" />
    
    {/* Grid Pattern Overlay */}
    <div 
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}
    />

    <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
      {/* Logo Header */}
      <div className="flex items-center gap-3 mb-16">
        <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
          <Factory className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-amber-500 tracking-wide">Shree Kamdhanush</h1>
          <p className="text-[10px] tracking-[0.3em] text-gray-400 uppercase">Steel Industries</p>
        </div>
      </div>

      <div className="max-w-2xl">
        <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
          Premium Roofing &<br />
          <span className="text-amber-500">Steel Solutions</span>
        </h2>
        
        <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
          Trusted manufacturer of high-quality roofing sheets and PPGI coils. 
          Built to last, engineered for excellence across India.
        </p>

        {/* Stats */}
        <div className="flex gap-10 mb-10">
          <div>
            <div className="text-3xl font-bold text-amber-500">
              <AnimatedCounter end={20} suffix="+" className="text-3xl font-bold text-amber-500" />
            </div>
            <p className="text-[10px] tracking-widest text-gray-500 uppercase mt-1">Years of Trust</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-amber-500">
              <AnimatedCounter end={500} suffix="+" className="text-3xl font-bold text-amber-500" />
            </div>
            <p className="text-[10px] tracking-widest text-gray-500 uppercase mt-1">Happy Clients</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-amber-500">
              <AnimatedCounter end={10} suffix="K+" className="text-3xl font-bold text-amber-500" />
            </div>
            <p className="text-[10px] tracking-widest text-gray-500 uppercase mt-1">Tons Delivered</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button 
            onClick={() => scrollToSection('products')}
            className="px-8 py-4 border-2 border-amber-500 text-amber-500 font-semibold text-sm tracking-wide hover:bg-amber-500 hover:text-black transition-all duration-300"
          >
            EXPLORE PRODUCTS
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 bg-amber-500 text-black font-semibold text-sm tracking-wide hover:bg-amber-400 transition-all duration-300"
          >
            CONTACT US
          </button>
        </div>
      </div>
    </div>

    {/* Smooth Transition Wave */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
        <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
      </svg>
    </div>
  </section>

  {/* Products Section - White Theme */}
  <section id="products" className="bg-white py-24">
    <div className="max-w-7xl mx-auto px-6">
      <FadeInSection>
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold tracking-widest text-sm uppercase">Our Products</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
            Quality Steel Products
          </h2>
        </div>
      </FadeInSection>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Roofing Sheets */}
        <FadeInSection>
          <div className="group relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden border border-gray-200 hover:border-amber-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10">
            <div className="aspect-video overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/5582867/pexels-photo-5582867.jpeg?w=800" 
                alt="Roofing Sheets"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Roofing Sheets</h3>
              <TypewriterText 
                text="Premium quality roofing sheets designed for durability and weather resistance. Perfect for industrial, commercial, and residential applications with excellent corrosion protection."
                speed={15}
                className="text-gray-600 leading-relaxed"
              />
              <div className="flex gap-3 mt-6">
                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-sm font-medium rounded-full">Rust Proof</span>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">10 Year Warranty</span>
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* PPGI Coils */}
        <FadeInSection>
          <div className="group relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden border border-gray-200 hover:border-amber-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/10">
            <div className="aspect-video overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/4491881/pexels-photo-4491881.jpeg?w=800" 
                alt="PPGI Coils"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">PPGI Coils</h3>
              <TypewriterText 
                text="High-grade Pre-Painted Galvanized Iron coils, the essential material for door metal frames and various steel applications. Superior finish with excellent formability and paint adhesion."
                speed={15}
                className="text-gray-600 leading-relaxed"
              />
              <div className="flex gap-3 mt-6">
                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-sm font-medium rounded-full">Premium Grade</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">Multiple Colors</span>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </div>
  </section>

  {/* Features Section */}
  <section className="bg-gray-50 py-24">
    <div className="max-w-7xl mx-auto px-6">
      <FadeInSection>
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold tracking-widest text-sm uppercase">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
            Built on Trust & Quality
          </h2>
        </div>
      </FadeInSection>

      <div className="grid md:grid-cols-4 gap-6">
        {[
          { icon: Award, title: '20+ Years', desc: 'Two decades of trusted service and quality manufacturing' },
          { icon: Shield, title: 'Rust Proof', desc: 'Advanced coating technology for maximum corrosion resistance' },
          { icon: CheckCircle, title: '10 Year Warranty', desc: 'Confidence in our products backed by comprehensive warranty' },
          { icon: Factory, title: 'Made in India', desc: 'Proudly manufactured with Indian excellence and global standards' },
        ].map((feature, index) => (
          <FadeInSection key={index}>
            <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl group">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          </FadeInSection>
        ))}
      </div>
    </div>
  </section>

  {/* Contact Section */}
  <section id="contact" className="bg-white py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <FadeInSection>
          <div>
            <span className="text-amber-600 font-semibold tracking-widest text-sm uppercase">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
              Let's Build Together
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Ready to discuss your roofing and steel requirements? Our team is here to help you find the perfect solution for your project.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Call Us</p>
                  <p className="text-lg font-semibold text-gray-900">+91 7404805555</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email Us</p>
                  <p className="text-lg font-semibold text-gray-900">sahilagroindustries50@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Visit Us</p>
                  <p className="text-lg font-semibold text-gray-900">India</p>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>

        <FadeInSection>
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-3xl">
            <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
            <form className="space-y-5">
              <input 
                type="text" 
                placeholder="Your Name"
                className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <input 
                type="email" 
                placeholder="Your Email"
                className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <input 
                type="tel" 
                placeholder="Phone Number"
                className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <textarea 
                placeholder="Your Message"
                rows={4}
                className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              />
              <button 
                type="submit"
                className="w-full py-4 bg-amber-500 text-black font-bold text-lg rounded-xl hover:bg-amber-400 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </FadeInSection>
      </div>
    </div>
  </section>

  {/* Footer */}
  <footer className="bg-gray-900 py-12">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
            <Factory className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-amber-500">Shree Kamdhanush</h1>
            <p className="text-[9px] tracking-[0.2em] text-gray-500 uppercase">Steel Industries</p>
          </div>
        </div>
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Shree Kamdhanush Steel Industries. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</div>
  );
}