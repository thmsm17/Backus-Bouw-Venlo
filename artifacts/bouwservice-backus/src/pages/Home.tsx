import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Menu, X, Phone, Mail, MapPin, Hammer, Ruler, 
  Wrench, Home as HomeIcon, ChevronRight, Star,
  CheckCircle2, HardHat, ShieldCheck, FileText, BadgeCheck
} from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";

// ==========================================
// SCROLL UTILS
// ==========================================
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    const offset = 80; // Navbar height
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
};

// ==========================================
// COMPONENTS
// ==========================================

const AnimatedCounter = ({ end, duration = 2, suffix = "" }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end, duration, isVisible]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const MarqueeStrip = () => {
  const items = [
    "Vakmanschap", "Betrouwbaar", "Venlo & Omstreken", "10+ Jaar Ervaring", "Gratis Offerte", "Kwaliteitswerk"
  ];
  const doubledItems = [...items, ...items, ...items, ...items];
  
  return (
    <div className="bg-card py-4 overflow-hidden relative flex border-y border-primary/20">
      <div className="flex w-max animate-marquee items-center">
        {doubledItems.map((item, i) => (
          <div key={i} className="flex items-center gap-8 mx-8">
            <span className="text-primary font-display tracking-widest uppercase font-medium whitespace-nowrap">
              {item}
            </span>
            <div className="w-2 h-2 rotate-45 bg-primary" />
          </div>
        ))}
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Over Ons", id: "over-ons" },
    { name: "Diensten", id: "diensten" },
    { name: "Projecten", id: "projecten" },
    { name: "Recensies", id: "recensies" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header 
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/90 backdrop-blur-lg border-b border-white/10 py-4 shadow-lg" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="Bouwservice Backus Logo" 
                className="w-7 h-7 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>';
                }}
              />
            </div>
            <span className="text-xl font-display font-bold tracking-wide text-foreground">
              Bouwservice <span className="text-primary">Backus</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection("contact")}
              className="ml-4 px-6 py-2.5 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              0618282410
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-white/10 shadow-2xl py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                scrollToSection(link.id);
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-lg font-medium text-muted-foreground hover:text-primary p-2"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => {
              scrollToSection("contact");
              setIsMobileMenuOpen(false);
            }}
            className="w-full mt-4 px-6 py-3 rounded-lg font-bold bg-primary text-primary-foreground flex items-center justify-center gap-2"
          >
            <Phone size={18} /> Bel Nu: 0618282410
          </button>
        </div>
      )}
    </header>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* hero background dark construction site */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://pixabay.com/get/gc7ea2ae9eec4c813f489fbd94337a2bfa37ab95ced1032c2d31e8cbf57c3d1aba7bb46a6527e6c1ada52b80b15281cb31e3b0736ba48a16185b722bcb9145d66_1280.jpg')` }}
      />
      <div className="absolute inset-0 bg-background/80 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-primary mb-8 border-primary/20">
            <Star size={16} className="fill-primary" />
            <span className="text-sm font-medium tracking-wider uppercase">Premium Aannemer in Venlo</span>
            <Star size={16} className="fill-primary" />
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            Uw Vakkundige <br />
            <span className="gold-gradient-text">Aannemer</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto font-light">
            Professionele bouwservice voor particulieren en bedrijven. Van concept tot realisatie, wij leveren vakmanschap dat decennia meegaat.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 glow-primary transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg"
            >
              Vraag een offerte aan <ChevronRight size={20} />
            </button>
            <button 
              onClick={() => scrollToSection("diensten")}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold glass-card text-foreground hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 text-lg"
            >
              Bekijk onze diensten
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollToSection("over-ons")}
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="over-ons" className="py-24 md:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* about section contractor portrait */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-[3/4] glow-primary">
              <img 
                src="https://pixabay.com/get/ga238e2dbb76369ee11e2dcc3cc8be42b5da4d41dc9533b57a930472d69ffe5c440868e5030eb829b625d85c5168d9ca7c95c6519b922dc864951ae5f0e21e75c_1280.jpg" 
                alt="Roy Backus - Aannemer" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-8 -right-8 md:bottom-12 md:-right-12 glass-card p-6 rounded-2xl max-w-xs">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <HardHat className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-3xl font-display font-bold text-foreground"><AnimatedCounter end={10} suffix="+" /></h4>
                  <p className="text-sm text-muted-foreground">Jaar Ervaring</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span>
              Over Bouwservice Backus
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Vakmanschap waar u op kunt <span className="text-primary italic">bouwen</span>.
            </h3>
            
            <div className="space-y-6 text-lg text-muted-foreground font-light mb-8">
              <p>
                Bouwservice Backus, onder leiding van Roy Backus, is dé betrouwbare aannemer in de regio Venlo. Met een passie voor perfectie en een scherp oog voor detail, transformeren wij uw bouwwensen naar realiteit.
              </p>
              <p>
                Of het nu gaat om een complexe renovatie, een uitbouw, of het vakkundig plaatsen van draagbalken, wij garanderen een naadloos proces van begin tot eind. Transparante communicatie en topkwaliteit materialen staan bij ons centraal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                <span key="1"><AnimatedCounter end={100} suffix="+" /> Succesvolle projecten</span>,
                "Transparante offertes",
                "Persoonlijke begeleiding",
                "Gecertificeerde vakmensen"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary shrink-0" size={20} />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 rounded-xl font-bold bg-white text-background hover:bg-gray-200 transition-all duration-300"
            >
              Maak een afspraak
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    { icon: HomeIcon, title: "Verbouwingen", desc: "Complete woningtransformaties met oog voor uw persoonlijke wensen en stijl." },
    { icon: Hammer, title: "Uitbouw & Aanbouw", desc: "Creëer meer leefruimte met een professioneel geplaatste en naadloze aanbouw." },
    { icon: Ruler, title: "Draagbalken plaatsen", desc: "Veilig en vakkundig plaatsen van stalen draagbalken voor open ruimtes." },
    { icon: Wrench, title: "Renovatie", desc: "Moderniseer uw verouderde pand en verhoog de waarde en het wooncomfort." },
    { icon: ShieldCheck, title: "Muren uitbreken", desc: "Verantwoord verwijderen van draagmuren inclusief constructieberekeningen." },
    { icon: HardHat, title: "Timmerwerk", desc: "Maatwerk timmerwerk voor de bouw: dakconstructies, vloeren, balken en andere houtconstructies (geen deuren, ramen of kozijnen)." },
  ];

  return (
    <section id="diensten" className="py-24 md:py-32 bg-card relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 flex items-center justify-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span>
              Onze Diensten
              <span className="w-8 h-[1px] bg-primary"></span>
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Expertise voor elk project
            </h3>
            <p className="text-lg text-muted-foreground font-light">
              Wij bieden een breed scala aan professionele bouwdiensten, uitgevoerd met de hoogste standaard van vakmanschap en veiligheid.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background border border-white/5 p-8 rounded-2xl hover:border-primary/30 hover:bg-white/[0.02] hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-card border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-colors duration-300">
                <service.icon className="text-primary group-hover:text-primary-foreground transition-colors duration-300" size={28} />
              </div>
              <h4 className="text-2xl font-display font-bold mb-3 text-foreground">{service.title}</h4>
              <p className="text-muted-foreground font-light leading-relaxed mb-6">
                {service.desc}
              </p>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-primary font-medium flex items-center gap-2 group-hover:gap-3 transition-all duration-300"
              >
                Offerte aanvragen <ChevronRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "Moderne Uitbouw",
      category: "Aanbouw",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Open Keuken Realisatie",
      category: "Draagmuur verwijderd",
      img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Totaalrenovatie Jaren '30",
      category: "Renovatie",
      img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2074&auto=format&fit=crop"
    },
    {
      title: "Luxe Badkamer",
      category: "Verbouwing",
      img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1974&auto=format&fit=crop"
    }
  ];

  return (
    <section id="projecten" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span>
              Onze Projecten
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">
              Recent afgeleverd werk
            </h3>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onClick={() => scrollToSection("contact")}
            className="px-6 py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300 font-medium whitespace-nowrap"
          >
            Start uw project
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl ${index === 0 || index === 3 ? "md:aspect-[16/10]" : "md:aspect-square"} aspect-[4/3]`}
            >
              {/* project image placeholder unsplash */}
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-primary font-medium tracking-wider uppercase text-sm mb-2 block">
                  {project.category}
                </span>
                <h4 className="text-3xl font-display font-bold text-white">
                  {project.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewsSection = () => {
  const reviews = [
    {
      name: "Joyce Nass",
      date: "een jaar geleden",
      text: "Een echte vakman! Alles goed geregeld van het begin tot het eind. Bedankt en tot ziens!",
      rating: 5
    },
    {
      name: "Jeroen Houben",
      date: "3 jaar geleden",
      text: "Keurige aanbouw gemaakt. Duidelijke afspraken en vakwerk geleverd.",
      rating: 5
    },
    {
      name: "M. Janssen",
      date: "6 maanden geleden",
      text: "Uitstekend vakmanschap en de renovatie is perfect op tijd afgerond. Zeker een aanrader voor elke klus!",
      rating: 5
    }
  ];

  return (
    <section id="recensies" className="py-24 md:py-32 bg-card border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 flex items-center justify-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span>
              Wat Onze Klanten Zeggen
              <span className="w-8 h-[1px] bg-primary"></span>
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Klantbeoordelingen
            </h3>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <span className="text-lg font-bold text-foreground">5.0</span>
              <div className="flex">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} size={18} className="fill-primary text-primary" />
                ))}
              </div>
              <span>Gebaseerd op Google Reviews</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background border border-white/10 p-8 rounded-2xl relative"
            >
              <div className="absolute top-8 right-8 text-primary opacity-20">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-lg text-muted-foreground italic mb-8 relative z-10 leading-relaxed min-h-[80px]">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-foreground">{review.name}</h5>
                  <p className="text-sm text-muted-foreground">Review van Google • {review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Form Schema
const formSchema = z.object({
  name: z.string().min(2, { message: "Naam is te kort" }),
  email: z.string().email({ message: "Ongeldig e-mailadres" }),
  phone: z.string().min(8, { message: "Telefoonnummer is te kort" }),
  message: z.string().min(10, { message: "Bericht moet minimaal 10 tekens bevatten" }),
});

const ContactSection = () => {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Bericht succesvol verzonden!",
        description: "Bedankt voor uw bericht. Wij nemen zo spoedig mogelijk contact met u op.",
      });
      form.reset();
    }, 800);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span>
              Contact
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Klaar om te bouwen?
            </h3>
            <p className="text-lg text-muted-foreground font-light mb-10 max-w-lg">
              Neem vandaag nog contact op voor een vrijblijvende offerte of adviesgesprek. Wij bespreken graag de mogelijkheden voor uw project.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-card border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Bel Ons Direct</h4>
                  <p className="text-2xl font-bold text-foreground">0618282410</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-card border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-1">E-mail Ons</h4>
                  <p className="text-xl font-medium text-foreground">info@bouwservice-backus.nl</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-card border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Locatie</h4>
                  <p className="text-xl font-medium text-foreground">Venlo, Nederland</p>
                  <p className="text-muted-foreground">Werkzaam in de hele regio</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10 rounded-2xl"
          >
            <h4 className="text-2xl font-display font-bold mb-6">Stuur een bericht</h4>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Naam</label>
                <input 
                  {...form.register("name")}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="Uw volledige naam"
                />
                {form.formState.errors.name && (
                  <p className="text-destructive text-sm mt-1">{form.formState.errors.name.message}</p>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">E-mail</label>
                  <input 
                    {...form.register("email")}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="uw@email.nl"
                  />
                  {form.formState.errors.email && (
                    <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Telefoon</label>
                  <input 
                    {...form.register("phone")}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="06 12345678"
                  />
                  {form.formState.errors.phone && (
                    <p className="text-destructive text-sm mt-1">{form.formState.errors.phone.message}</p>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Bericht</label>
                <textarea 
                  {...form.register("message")}
                  rows={4}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="Beschrijf kort uw project of vraag..."
                />
                {form.formState.errors.message && (
                  <p className="text-destructive text-sm mt-1">{form.formState.errors.message.message}</p>
                )}
              </div>
              
              <button 
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 glow-primary transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {form.formState.isSubmitting ? "Verzenden..." : "Verstuur Bericht"}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0a0f18] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <img 
                  src={`${import.meta.env.BASE_URL}images/logo.png`} 
                  alt="Logo" 
                  className="w-6 h-6 object-contain brightness-0"
                  onError={(e) => e.currentTarget.style.display = 'none'}
                />
              </div>
              <span className="text-2xl font-display font-bold text-foreground">
                Bouwservice <span className="text-primary">Backus</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm font-light leading-relaxed">
              Uw professionele partner voor al uw bouw-, verbouw- en renovatieprojecten in Venlo en omstreken. Vakmanschap waar u op kunt bouwen.
            </p>
          </div>
          
          <div>
            <h4 className="text-foreground font-bold mb-6 uppercase tracking-wider text-sm">Snelkoppelingen</h4>
            <ul className="space-y-4">
              {['Over Ons', 'Diensten', 'Projecten', 'Recensies'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-foreground font-bold mb-6 uppercase tracking-wider text-sm">Bedrijfsgegevens</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>KvK: 72343125</li>
              <li>Venlo, Nederland</li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Bouwservice Backus. Alle rechten voorbehouden.</p>
          <p>Design & Development: Premium Build</p>
        </div>
      </div>
    </footer>
  );
};

const ProcessSection = () => {
  const steps = [
    { num: "01", title: "Vrijblijvend Gesprek", desc: "We bespreken uw wensen en ideeën" },
    { num: "02", title: "Offerte op Maat", desc: "Binnen 48 uur een gedetailleerde offerte" },
    { num: "03", title: "Vakkundige Uitvoering", desc: "Ons team gaat aan de slag" },
    { num: "04", title: "Perfecte Oplevering", desc: "Inclusief eindcontrole en garantie" }
  ];

  return (
    <section className="py-24 md:py-32 bg-card relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 flex items-center justify-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span>
              Hoe Werken Wij?
              <span className="w-8 h-[1px] bg-primary"></span>
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">
              Van eerste contact tot oplevering
            </h3>
          </motion.div>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 z-0" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card md:bg-transparent border md:border-none border-white/10 p-6 md:p-0 rounded-2xl md:rounded-none flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 bg-background border border-primary/30 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_-5px_rgba(245,158,11,0.2)]">
                  <span className="text-3xl font-display font-bold text-primary">{step.num}</span>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">{step.title}</h4>
                <p className="text-muted-foreground font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Wat kost een verbouwing gemiddeld?",
      a: "De kosten van een verbouwing hangen sterk af van de omvang en complexiteit van het project. Wij stellen altijd eerst een gratis en vrijblijvende offerte op, zodat u precies weet waar u aan toe bent. Neem contact op voor een persoonlijk gesprek."
    },
    {
      q: "Hoe lang duurt een gemiddeld project?",
      a: "Dit verschilt per type werk. Een eenvoudige klus zoals het plaatsen van een draagbalk is vaak binnen een dag klaar, terwijl een complete verbouwing meerdere weken in beslag kan nemen. We geven altijd vooraf een realistische planning."
    },
    {
      q: "Werken jullie ook in de avonden of weekenden?",
      a: "In overleg is dit mogelijk. We begrijpen dat veel klanten overdag werken en proberen altijd een oplossing te vinden die bij uw agenda past."
    },
    {
      q: "Bieden jullie garantie op het werk?",
      a: "Ja, wij staan achter ons werk en bieden garantie op de uitgevoerde werkzaamheden. De exacte garantievoorwaarden bespreken we bij de offerte."
    },
    {
      q: "In welk gebied zijn jullie actief?",
      a: "Wij zijn voornamelijk actief in Venlo en de directe omgeving, waaronder Blerick, Tegelen, Horst en omliggende gemeenten in Noord-Limburg."
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-primary font-medium tracking-wider uppercase mb-3 flex items-center justify-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span>
              Veelgestelde Vragen
              <span className="w-8 h-[1px] bg-primary"></span>
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">
              Hebt u vragen?
            </h3>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-card border rounded-xl overflow-hidden transition-colors duration-300 ${openIndex === i ? "border-primary/50" : "border-white/10"}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-lg font-medium text-foreground pr-4">{faq.q}</span>
                <ChevronRight
                  size={20}
                  className={`text-primary shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-90" : ""}`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === i ? "max-h-48 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <p className="px-6 pb-5 text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const items = [
    { text: "Google Reviews", icon: Star, suffix: "⭐⭐⭐⭐⭐" },
    { text: "10+ Jaar Ervaring", icon: BadgeCheck },
    { text: "Ingeschreven KvK", icon: FileText },
    { text: "Gratis Offerte", icon: FileText },
    { text: "Lokaal Bedrijf Venlo", icon: MapPin }
  ];

  return (
    <div className="bg-white/5 py-8 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <item.icon className="text-primary" size={24} />
              <span className="text-foreground font-medium whitespace-nowrap">
                {item.text} {item.suffix && <span className="ml-1 tracking-widest">{item.suffix}</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FloatingCallButton = () => {
  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className="absolute inset-0 rounded-full animate-pulse-ring pointer-events-none" />
      <a 
        href="tel:0618282410" 
        className="relative flex items-center bg-primary text-primary-foreground rounded-full h-14 w-14 hover:w-[200px] shadow-xl hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-all duration-300 group overflow-hidden"
      >
        <div className="flex items-center justify-center h-14 w-14 shrink-0">
          <Phone size={24} className="relative z-10" />
        </div>
        <span className="font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10 pr-6">
          06 18282410
        </span>
      </a>
    </div>
  );
};

// ==========================================
// MAIN PAGE
// ==========================================
export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <ServicesSection />
        <TrustBar />
        <ProjectsSection />
        <ReviewsSection />
        <FAQSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
}
