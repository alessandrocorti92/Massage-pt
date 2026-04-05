import { Dumbbell, Sparkles, Clock, MapPin, Phone, Mail, Instagram, Facebook, ChevronRight, Star, ShieldCheck, HeartPulse } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-1.5 rounded-lg">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-display font-bold text-slate-900">Alessandro Corti</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">Services</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">About</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">Pricing</a>
            <a href="#contact" className="bg-brand-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-brand-700 transition-all shadow-sm">Book Now</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold mb-6">
              Personal Training & Massage Therapy
            </span>
            <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-900 leading-[1.1] mb-6">
              Alessandro Corti: <span className="text-brand-600">Transform Your Body.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed">
              Professional personal training tailored to your goals combined with therapeutic massage to accelerate recovery and enhance well-being.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 bg-brand-600 text-white rounded-xl font-semibold text-lg hover:bg-brand-700 transition-all shadow-lg shadow-brand-200">
                Start Your Journey
                <ChevronRight className="ml-2 w-5 h-5" />
              </a>
              <a href="#services" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-semibold text-lg hover:bg-slate-50 transition-all">
                Explore Services
              </a>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                    alt="Client"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center text-amber-400 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-500 font-medium">Trusted by 200+ active clients</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 lg:mt-0 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="input_file_2.png" 
                alt="Alessandro Corti - Personal Trainer"
                className="w-full h-[600px] object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="bg-brand-100 p-3 rounded-xl">
                  <ShieldCheck className="w-8 h-8 text-brand-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Certified Professional</p>
                  <p className="text-lg font-bold text-slate-900">REPs Level 3 & VTCT</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-brand-50/50 skew-x-12 translate-x-1/3"></div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Dumbbell className="w-8 h-8" />,
      title: "Personal Training",
      description: "1-on-1 sessions focused on strength, weight loss, or athletic performance. Customized plans for your body type.",
      features: ["Custom Workout Plans", "Nutritional Guidance", "Progress Tracking", "Form Correction"]
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Sports Massage",
      description: "Deep tissue therapy designed to release muscle tension, improve flexibility, and speed up recovery.",
      features: ["Deep Tissue Therapy", "Trigger Point Release", "Injury Prevention", "Post-Event Recovery"]
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Holistic Wellness",
      description: "A comprehensive approach combining physical activity with recovery and lifestyle coaching.",
      features: ["Stress Management", "Mobility Sessions", "Lifestyle Audits", "Mind-Body Balance"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Professional Services</h2>
          <p className="text-slate-600 text-lg">Comprehensive health and fitness solutions designed to help you reach your peak physical condition.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all"
            >
              <div className="w-16 h-16 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-500"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative mb-16 lg:mb-0">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="input_file_0.png" 
                alt="Alessandro Corti Profile"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-100 rounded-full -z-10 blur-3xl opacity-60"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-200 rounded-full -z-10 blur-3xl opacity-40"></div>
          </div>
          <div>
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-6">Meet Alessandro Corti</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              I am Alessandro Corti, a dedicated Personal Trainer and Massage Therapist with over 8 years of experience in the fitness and wellness industry. I've helped hundreds of clients achieve their body goals while maintaining optimal physical health through therapeutic massage.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              My philosophy is simple: sustainable results come from a balanced approach to training and recovery. I don't just push you in the gym; I ensure your body is recovered and ready for the next challenge.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-3xl font-display font-bold text-brand-600 mb-1">8+</p>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-3xl font-display font-bold text-brand-600 mb-1">500+</p>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Happy Clients</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="font-medium text-slate-700">Level 3 Personal Training Certification</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="font-medium text-slate-700">VTCT Level 4 Sports Massage Therapy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Single Session",
      price: "£60",
      description: "Perfect for a quick reset or trial session.",
      features: ["60 Min PT or Massage", "Initial Assessment", "Post-session Advice"],
      highlight: false
    },
    {
      name: "Transformation Pro",
      price: "£450",
      description: "Our most popular package for real results.",
      features: ["10 Sessions (PT or Massage)", "Custom Nutrition Plan", "24/7 Support", "Monthly Progress Review"],
      highlight: true
    },
    {
      name: "Wellness Monthly",
      price: "£180",
      description: "Maintenance for long-term health.",
      features: ["4 Sessions Per Month", "Mobility Program", "Recovery Coaching"],
      highlight: false
    },
    {
      name: "Annual Package Plus",
      price: "£5,000",
      description: "Comprehensive annual plan for two people training together.",
      features: ["Joint Training Sessions", "Full Year Access", "Duo Recovery Massage", "Personalized Duo Nutrition"],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Investment in Yourself</h2>
          <p className="text-slate-400 text-lg">Transparent pricing for professional services. All packages can be customized to your needs.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`p-8 rounded-3xl border ${plan.highlight ? 'bg-brand-600 border-brand-500 scale-105 shadow-2xl shadow-brand-900/20' : 'bg-slate-800 border-slate-700'} relative overflow-hidden`}
            >
              {plan.highlight && (
                <div className="absolute top-0 right-0 bg-white text-brand-600 text-[10px] font-bold uppercase px-3 py-1 rounded-bl-lg">
                  Best Value
                </div>
              )}
              <h3 className="text-xl font-display font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-display font-bold">{plan.price}</span>
                <span className="text-sm opacity-70">/ package</span>
              </div>
              <p className="text-sm opacity-80 mb-8">{plan.description}</p>
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium">
                    <ShieldCheck className="w-5 h-5 opacity-70" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.highlight ? 'bg-white text-brand-600 hover:bg-brand-50' : 'bg-brand-600 text-white hover:bg-brand-700'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { src: "input_file_2.png", alt: "Alessandro Training" },
    { src: "input_file_1.png", alt: "Alessandro Physique" },
    { src: "input_file_0.png", alt: "Alessandro at Gym" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Training Gallery</h2>
          <p className="text-slate-600 text-lg">A glimpse into the dedication and results we achieve together.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="relative rounded-3xl overflow-hidden shadow-lg h-[400px]"
            >
              <img 
                src={img.src} 
                alt={img.alt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-600 rounded-[3rem] p-8 md:p-16 lg:p-20 relative overflow-hidden">
          <div className="relative z-10 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to start your transformation?</h2>
              <p className="text-brand-100 text-lg mb-10 leading-relaxed">
                Book a free 15-minute consultation to discuss your goals and how we can work together to achieve them.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-200 font-medium uppercase tracking-wider">Call or WhatsApp</p>
                    <p className="text-lg font-bold">+44 7700 900000</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-200 font-medium uppercase tracking-wider">Email Us</p>
                    <p className="text-lg font-bold">hello@elitewellness.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-200 font-medium uppercase tracking-wider">Location</p>
                    <p className="text-lg font-bold">Central London & Home Visits</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <form className="bg-white p-8 rounded-3xl shadow-xl">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" />
                </div>
                <div className="mb-6">
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Service Interested In</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all">
                    <option>Personal Training</option>
                    <option>Sports Massage</option>
                    <option>Combined Package</option>
                  </select>
                </div>
                <button className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-600 p-1.5 rounded-lg">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-slate-900">Alessandro Corti</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed mb-8">
              Professional personal training and sports massage services dedicated to helping you achieve your physical best. Certified, insured, and results-driven.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold text-slate-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-slate-500 hover:text-brand-600 transition-colors">Services</a></li>
              <li><a href="#about" className="text-slate-500 hover:text-brand-600 transition-colors">About Me</a></li>
              <li><a href="#pricing" className="text-slate-500 hover:text-brand-600 transition-colors">Pricing</a></li>
              <li><a href="#contact" className="text-slate-500 hover:text-brand-600 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-slate-900 mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-brand-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-brand-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-slate-500 hover:text-brand-600 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">© 2026 Alessandro Corti Wellness. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <ShieldCheck className="w-4 h-4" />
            <span>Fully Insured & Certified Professional</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
