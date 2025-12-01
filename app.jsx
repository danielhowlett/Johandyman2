import React, { useState, useEffect } from 'react';
import { Phone, Hammer, Wrench, Ruler, MapPin, Star, Menu, X, CheckSquare, HardHat, Truck, ThumbsUp, ArrowRight } from 'lucide-react';

const JoHandymanNew = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="font-sans text-slate-800 bg-zinc-50 min-h-screen selection:bg-amber-400 selection:text-slate-900">
      
      {/* Top Bar - Immediate Contact Info */}
      <div className="bg-slate-900 text-slate-300 py-2 text-xs md:text-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center"><MapPin className="w-3 h-3 mr-1 text-amber-500" /> Prattville & Tri-County Area</span>
            <span className="hidden sm:flex items-center"><CheckSquare className="w-3 h-3 mr-1 text-amber-500" /> Licensed Contractor</span>
          </div>
          <a href="tel:334-782-0969" className="font-bold text-amber-500 hover:text-amber-400 transition">334-782-0969</a>
        </div>
      </div>

      {/* Industrial Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-xl py-3' : 'bg-white/95 backdrop-blur-sm py-5 border-b border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="bg-amber-500 p-2 rounded transform group-hover:-rotate-6 transition duration-300 shadow-lg">
              <Hammer className="w-6 h-6 text-slate-900" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-slate-900 leading-none uppercase tracking-tighter">Jo<span className="text-amber-500">Handyman</span></span>
              <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">Est. 2018 • Joe Garrick</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 font-bold text-sm uppercase tracking-wide text-slate-600">
            <button onClick={() => scrollTo('services')} className="hover:text-amber-600 transition">Services</button>
            <button onClick={() => scrollTo('about')} className="hover:text-amber-600 transition">Why Joe?</button>
            <button onClick={() => scrollTo('reviews')} className="hover:text-amber-600 transition">Reviews</button>
            <a href="tel:334-782-0969" className="bg-slate-900 text-white px-6 py-3 rounded hover:bg-slate-800 transition shadow-lg flex items-center gap-2 transform active:scale-95">
              <Phone className="w-4 h-4" />
              <span>Get Quote</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-slate-900 p-2">
            {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-4 px-4 flex flex-col space-y-4 font-bold text-lg">
            <button onClick={() => scrollTo('services')} className="text-left text-slate-700 py-2 border-b border-slate-100">Services</button>
            <button onClick={() => scrollTo('about')} className="text-left text-slate-700 py-2 border-b border-slate-100">Why Joe?</button>
            <button onClick={() => scrollTo('reviews')} className="text-left text-slate-700 py-2 border-b border-slate-100">Reviews</button>
            <a href="tel:334-782-0969" className="bg-amber-500 text-slate-900 py-3 rounded text-center shadow-md">Call 334-782-0969</a>
          </div>
        )}
      </nav>

      {/* Hero Section - "The Workshop" Vibe */}
      <header className="relative bg-slate-900 text-white pt-20 pb-32 overflow-hidden">
        {/* Geometric Pattern Background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:20px_20px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-amber-500 text-slate-900 font-extrabold text-xs px-3 py-1 rounded mb-6 uppercase tracking-wider">
              Available in Prattville & Tri-County
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
              BUILT RIGHT.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">FIXED FAST.</span>
            </h1>
            <p className="text-slate-400 text-xl md:text-2xl mb-8 font-light max-w-lg border-l-4 border-amber-500 pl-6">
              Commercial & residential handyman services. From simple repairs to complete overhauls.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:334-782-0969" className="bg-amber-500 text-slate-900 text-lg font-bold py-4 px-8 rounded hover:bg-amber-400 transition shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Call Now: 334-782-0969
              </a>
              <button onClick={() => scrollTo('services')} className="border border-slate-600 hover:border-white text-slate-300 hover:text-white font-bold py-4 px-8 rounded transition flex items-center justify-center gap-2">
                View Our Work <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Abstract Tool Graphic Area */}
          <div className="relative hidden md:block h-96">
            <div className="absolute inset-0 bg-slate-800 rounded-2xl rotate-3 shadow-2xl border border-slate-700 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
              <div className="text-center p-8">
                <Wrench className="w-24 h-24 text-amber-500 mx-auto mb-4 opacity-80" />
                <h3 className="text-3xl font-black text-white uppercase italic">Joe Garrick</h3>
                <p className="text-amber-500 font-bold tracking-widest uppercase">Owner & Operator</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 p-6 rounded-xl shadow-xl border-l-8 border-amber-500 max-w-xs">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-amber-500 fill-current" />
                <Star className="w-5 h-5 text-amber-500 fill-current" />
                <Star className="w-5 h-5 text-amber-500 fill-current" />
                <Star className="w-5 h-5 text-amber-500 fill-current" />
                <Star className="w-5 h-5 text-amber-500 fill-current" />
              </div>
              <p className="font-bold text-sm">"Reliable service as well as recommendations!"</p>
            </div>
          </div>
        </div>
      </header>

      {/* Trust Stats Bar */}
      <section className="bg-amber-500 py-8 -mt-8 relative z-20 shadow-lg mx-4 md:mx-0 rounded-lg md:rounded-none">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-amber-600/30">
          <div className="flex items-center justify-center gap-3 py-2">
            <HardHat className="w-8 h-8 text-slate-900" />
            <div className="text-left">
              <p className="font-black text-slate-900 uppercase text-sm">Licensed</p>
              <p className="text-slate-800 text-xs font-bold opacity-80">Independent Contractor</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 py-2">
            <Truck className="w-8 h-8 text-slate-900" />
            <div className="text-left">
              <p className="font-black text-slate-900 uppercase text-sm">Free Estimates</p>
              <p className="text-slate-800 text-xs font-bold opacity-80">Price Varies Per Job</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 py-2">
            <ThumbsUp className="w-8 h-8 text-slate-900" />
            <div className="text-left">
              <p className="font-black text-slate-900 uppercase text-sm">Reliable</p>
              <p className="text-slate-800 text-xs font-bold opacity-80">Highly Rated on FB</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - "The Man for the Job" */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">The Man for the Job</h2>
          <div className="w-24 h-2 bg-amber-500 mx-auto mb-10"></div>
          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium">
            "I'm Joe Garrick. I've been serving the Prattville area since 2018. When you hire <span className="text-slate-900 font-bold">JoHandyman</span>, you aren't getting a faceless company. You're getting a licensed, independent owner who cares about the quality of the work and the safety of your home."
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Residential', 'Commercial', 'Repairs', 'Installations'].map((tag) => (
              <div key={tag} className="bg-slate-100 py-3 rounded font-bold text-slate-500 uppercase text-sm border border-slate-200">
                {tag}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid - "Toolbox" Style */}
      <section id="services" className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-slate-900 uppercase mb-2">Service Menu</h2>
              <p className="text-slate-500 font-medium">Professional solutions for every corner of your property.</p>
            </div>
            <a href="tel:334-782-0969" className="text-amber-600 font-bold hover:text-amber-700 flex items-center gap-1 mt-4 md:mt-0 group">
              Get a Free Estimate <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Service Card 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                <Hammer className="w-7 h-7 text-slate-700 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3 uppercase">General Repairs</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                From leaky faucets to broken drywall, we handle the "Honey Do" list so you don't have to.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Drywall Patching</li>
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Door Hardware</li>
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Fixture Swaps</li>
              </ul>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                <Ruler className="w-7 h-7 text-slate-700 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3 uppercase">Renovations</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                Updating your space? We help with layout changes, flooring, and room refreshes.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Room Updates</li>
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Painting</li>
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Flooring</li>
              </ul>
            </div>

            {/* Service Card 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                <Wrench className="w-7 h-7 text-slate-700 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3 uppercase">Commercial Maint.</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                Keep your business running. We provide reliable maintenance for offices and retail spaces.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Routine Checks</li>
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Emergency Repairs</li>
                <li className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>Office Upgrades</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Review Section */}
      <section id="reviews" className="py-24 bg-slate-900 text-white relative overflow-hidden">
         {/* Texture */}
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
        
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <h2 className="text-center text-amber-500 font-bold tracking-widest uppercase mb-4">Client Feedback</h2>
          <h3 className="text-center text-3xl md:text-5xl font-black mb-16">THE NEIGHBORHOOD TRUSTS JOE.</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800 p-8 rounded-2xl relative">
              <div className="absolute -top-4 -right-4 bg-amber-500 p-3 rounded-full text-slate-900">
                 <ThumbsUp className="w-6 h-6" />
              </div>
              <div className="flex text-amber-500 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-300 text-lg italic mb-6">"Joe did an amazing job on our home repairs. He was professional, on time, and the price was very fair."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center font-bold text-slate-400">J</div>
                <div className="ml-3">
                  <p className="font-bold text-white">Prattville Resident</p>
                  <p className="text-xs text-slate-500">Facebook Review</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl relative">
              <div className="absolute -top-4 -right-4 bg-amber-500 p-3 rounded-full text-slate-900">
                 <CheckSquare className="w-6 h-6" />
              </div>
              <div className="flex text-amber-500 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-300 text-lg italic mb-6">"Reliable service, as well as recommendations. It's hard to find good help these days, but Joe is the real deal."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center font-bold text-slate-400">S</div>
                <div className="ml-3">
                  <p className="font-bold text-white">Satisfied Customer</p>
                  <p className="text-xs text-slate-500">Facebook Review</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - "The Clipboard" */}
      <section className="py-20 bg-amber-500 relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl -rotate-1 transform transition hover:rotate-0 duration-300">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">NEED IT FIXED?</h2>
            <p className="text-xl text-slate-600 mb-8">Give us a call today for your free estimate.</p>
            <a href="tel:334-782-0969" className="inline-flex items-center justify-center bg-slate-900 text-white text-xl md:text-2xl font-bold py-5 px-10 rounded hover:bg-slate-800 transition w-full md:w-auto shadow-lg">
              <Phone className="w-6 h-6 mr-3" />
              334-782-0969
            </a>
            <p className="mt-6 text-sm text-slate-400 font-bold uppercase tracking-wide">
              Prattville • Millbrook • Tri-County Area
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 text-sm border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-2 rounded">
              <Hammer className="w-5 h-5 text-amber-500" />
            </div>
            <span className="text-slate-300 font-bold text-lg uppercase">JoHandyman</span>
          </div>
          
          <div className="flex gap-6 font-semibold">
            <button onClick={() => scrollTo('services')} className="hover:text-white transition">Services</button>
            <button onClick={() => scrollTo('about')} className="hover:text-white transition">About</button>
            <button onClick={() => scrollTo('reviews')} className="hover:text-white transition">Reviews</button>
          </div>

          <div className="text-center md:text-right">
            <p className="text-slate-600 mb-1">© {new Date().getFullYear()} Joe Garrick. All Rights Reserved.</p>
            <p className="text-amber-500/50 text-xs font-bold uppercase tracking-wider">Licensed Independent Contractor</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default JoHandymanNew;
