import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  MapPin, 
  Phone,
  ArrowRight,
  Star,
  Award,
  PackageCheck
} from 'lucide-react';

// Product Interface
interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
  link: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Vaso Cerâmico Minimalista",
    price: "R$ 124,90",
    category: "Decor",
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_766874-MLA93945563985_102025-F.webp.png",
    link: "https://www.mercadolivre.com.br/vaso-em-cermica-bege-mart-p-145cm-liso/p/MLB58623836?pdp_filters=item_id%3AMLB6695772858&from=gshop&matt_tool=79722229&matt_word=&matt_source=google&matt_campaign_id=22090193708&matt_ad_group_id=194474619114&matt_match_type=&matt_network=g&matt_device=c&matt_creative=792355615140&matt_keyword=&matt_ad_position=&matt_ad_type=pla&matt_merchant_id=735128761&matt_product_id=MLB58623836-product&matt_product_partition_id=2454527962014&matt_target_id=pla-2454527962014&cq_src=google_ads&cq_cmp=22090193708&cq_net=g&cq_plt=gp&cq_med=pla&gad_source=1&gad_campaignid=22090193708&gbraid=0AAAAAD93qcBFbkG8Znvpwtt4cp6bksjdm&gclid=Cj0KCQjw8PDPBhCeARIsAOJwmWU9ufAL70YANEyAugAJhRbJL33DY8WseeOrdME2_MMLihVHpTtWwS8aAl82EALw_wcB"
  },
  {
    id: 2,
    name: "Luminária de Mesa Golden",
    price: "R$ 289,00",
    category: "Iluminação",
    image: "input_file_1.png",
    link: "https://www.mercadolivre.com.br"
  },
  {
    id: 3,
    name: "Conjunto de Almofadas Veludo",
    price: "R$ 156,00",
    category: "Têxteis",
    image: "input_file_2.png",
    link: "https://www.mercadolivre.com.br"
  },
  {
    id: 4,
    name: "Espelho Orgânico Zen",
    price: "R$ 442,00",
    category: "Espelhos",
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_781555-MLA105975199659_012026-F.webp.png",
    link: "https://www.mercadolivre.com.br/espelho-orgnico-grande-c-led-70x50cm-quarto-sala-hall-luxo-moldura-quente-3000k/p/MLB36743309?pdp_filters=item_id:MLB3690080523#is_advertising=true&item_id=MLB3690080523&position=0&type=brand-ads&ad_placement=SEARCH_BADS_TOP_DESKTOP&tracking_id=37f36884-d6fe-4350-8451-75286a27137e"
  },
  {
    id: 5,
    name: "Quadro Abstrato 'Terra'",
    price: "R$ 198,00",
    category: "Arte",
    image: "input_file_4.png",
    link: "https://www.mercadolivre.com.br"
  },
  {
    id: 6,
    name: "Bandeja em Mármore Branco",
    price: "R$ 215,90",
    category: "Acessórios",
    image: "input_file_5.png",
    link: "https://www.mercadolivre.com.br"
  }
];

const categories = ["Todos", "Decor", "Iluminação", "Têxteis", "Arte", "Acessórios"];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = activeCategory === "Todos" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen selection:bg-brand-sage selection:text-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-12 flex justify-between items-center ${
          scrolled ? "bg-white/60 backdrop-blur-xl border-b border-brand-border py-4" : "bg-transparent"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-sage rounded-full hidden sm:block"></div>
          <span className="text-2xl font-bold tracking-tighter text-brand-sage font-sans">TUDOLENA</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <a 
            href="#início"
            className="text-[11px] uppercase tracking-widest font-bold transition-colors"
            style={{ color: scrolled ? undefined : '#f1efef' }}
          >
            Início
          </a>
          <a 
            href="#coleção"
            className="text-[11px] uppercase tracking-widest font-bold transition-colors"
            style={{ color: scrolled ? undefined : '#f5eeee' }}
          >
            Coleção
          </a>
          <a 
            href="#sobre"
            className="text-[11px] uppercase tracking-widest font-bold transition-colors"
            style={{ color: scrolled ? undefined : '#f9f6f6' }}
          >
            Sobre
          </a>
          <a 
            href="#contato"
            className="text-[11px] uppercase tracking-widest font-bold transition-colors"
            style={{ color: scrolled ? undefined : '#f4f1f1' }}
          >
            Contato
          </a>
          <a 
            href="https://www.mercadolivre.com.br"
            target="_blank"
            className="px-6 py-2.5 rounded-full border border-brand-sage text-xs font-bold uppercase tracking-widest hover:bg-brand-sage hover:text-white transition-all duration-300"
            style={{ color: scrolled ? undefined : '#f4f5f4', borderColor: scrolled ? undefined : '#f4f5f4' }}
          >
            Loja Oficial
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-cream flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {["Início", "Coleção", "Sobre", "Contato"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-4xl font-serif hover:text-brand-sage"
              >
                {item}
              </a>
            ))}
            <a 
              href="https://www.mercadolivre.com.br"
              className="mt-8 bg-brand-sage text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest"
            >
              Mercado Livre
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="h-screen relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Interior"
            className="w-full h-full object-cover opacity-90 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/20 via-transparent to-brand-cream"></div>
        </div>

        <div className="relative z-10 px-8 max-w-6xl w-full">
          <div className="border-l-4 border-brand-sage pl-8 md:pl-12 text-left">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="uppercase tracking-[0.4em] text-[10px] font-bold mb-6"
              style={{ color: '#ffffff' }}
            >
              Curadoria de alto padrão
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-8xl font-light leading-tight tracking-tight mb-8"
              style={{ color: '#eae4e4' }}
            >
              Decoração com <br />
              <span className="italic font-serif" style={{ color: '#eef2ef' }}>alma e propósito.</span>
            </motion.h1>
            <motion.p
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5 }}
               className="text-lg max-w-lg mb-10 leading-relaxed"
               style={{ color: '#000000', fontWeight: 'bold' }}
            >
              Explore nossa seleção exclusiva de peças artesanais e design contemporâneo para transformar seus espaços.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col md:flex-row items-center justify-start gap-4"
            >
              <a 
                href="#coleção"
                className="group flex items-center gap-3 bg-brand-sage text-white px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Explorar Coleção
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <div className="w-[1px] h-12 bg-brand-sage"></div>
          <span className="text-[9px] uppercase tracking-widest vertical-text">Scroll</span>
        </motion.div>
      </section>

      {/* Trust Badges */}
      <section className="py-24 bg-white border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="p-5 bg-brand-cream rounded-full">
              <PackageCheck size={32} className="text-brand-sage" />
            </div>
            <h3 className="uppercase text-[11px] tracking-[0.2em] font-bold text-brand-ink">Curadoria Exclusiva</h3>
            <p className="text-sm text-brand-muted font-light max-w-[250px] leading-relaxed">Peças selecionadas a dedo para transformar seu ambiente.</p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <div className="p-5 bg-brand-cream rounded-full">
              <Award size={32} className="text-brand-sage" />
            </div>
            <h3 className="uppercase text-[11px] tracking-[0.2em] font-bold text-brand-ink">Qualidade Premium</h3>
            <p className="text-sm text-brand-muted font-light max-w-[250px] leading-relaxed">Materiais nobres e acabamento impecável em cada item.</p>
          </div>
          <div className="flex flex-col items-center gap-6">
            <div className="p-5 bg-brand-cream rounded-full">
              <ShoppingBag size={32} className="text-brand-sage" />
            </div>
            <h3 className="uppercase text-[11px] tracking-[0.2em] font-bold text-brand-ink">Venda Direta</h3>
            <p className="text-sm text-brand-muted font-light max-w-[250px] leading-relaxed">Segurança e rapidez através da nossa loja no Mercado Livre.</p>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="coleção" className="py-32 px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-sage mb-4 block">Catálogo Completo</span>
            <h2 className="text-5xl md:text-6xl font-light text-brand-ink leading-none">Transforme <br /><span className="italic font-serif text-brand-sage">seus espaços.</span></h2>
          </div>

          <div className="flex flex-wrap gap-4 overflow-x-auto pb-4 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-8 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? "bg-brand-sage text-white" 
                    : "bg-white border border-brand-border text-brand-muted hover:border-brand-sage"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((product, idx) => (
            <motion.div 
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2rem] p-6 shadow-sm border border-brand-border flex flex-col group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6 bg-brand-cream">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-brand-sage">
                  {product.category}
                </div>
              </div>
              <div className="flex flex-col gap-4 flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-medium tracking-tight text-brand-ink group-hover:text-brand-sage transition-colors">{product.name}</h3>
                  <span className="text-lg font-bold text-brand-sage">{product.price}</span>
                </div>
                <p className="text-sm text-brand-muted italic font-light">Peça única com acabamento exclusivo Tudolena.</p>
                <div className="mt-auto">
                  <a 
                    href={product.link}
                    target="_blank"
                    className="w-full bg-brand-ml-yellow text-brand-ink py-4 rounded-xl text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 font-black shadow-sm group-hover:shadow-md transition-all active:scale-[0.98]"
                  >
                    <ShoppingBag size={14} />
                    COMPRAR NO MERCADO LIVRE
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Banner */}
      <section className="py-20 border-y border-brand-border">
        <div className="relative h-[600px] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000"
            alt="Feature Interior"
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-sage/70 backdrop-blur-[1px] flex items-center justify-center text-center p-8">
            <div className="max-w-2xl text-brand-cream">
              <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-[0.9] text-brand-cream">Transforme o seu Lar em um Refúgio.</h2>
              <p className="text-xs md:text-sm font-bold tracking-[0.3em] mb-10 opacity-80 leading-relaxed uppercase">Design contemporâneo que une estética e funcionalidade.</p>
              <a 
                href="https://www.mercadolivre.com.br"
                className="inline-block border-2 border-brand-cream px-10 py-5 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-cream hover:text-brand-sage transition-all duration-300"
              >
                Explorar Tudo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-32 px-12 bg-white border-b border-brand-border overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="relative z-10 aspect-[4/5] rounded-[3rem] overflow-hidden border-8 border-brand-cream shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1616137422495-1e902b721746?auto=format&fit=crop&q=80&w=1000"
                alt="About Us"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 border-2 border-brand-sage/10 rounded-full animate-spin-slow"></div>
          </div>

          <div className="flex flex-col gap-10 text-left">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-sage font-bold">Nossa História</span>
            <h2 className="text-5xl md:text-7xl font-light leading-snug tracking-tight text-brand-ink">Design com <br /><span className="italic font-serif text-brand-sage">alma e propósito.</span></h2>
            <p className="text-lg font-light leading-relaxed text-brand-muted">
              A Tudolena nasceu da paixão por curadoria e design de interiores. Acreditamos que cada peça deve contar uma história e transformar sua casa em um refúgio de paz.
            </p>
            <div className="flex gap-16 mt-4">
              <div>
                <span className="text-4xl font-serif text-brand-sage block mb-1">5k+</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">Clientes Felizes</span>
              </div>
              <div>
                <span className="text-4xl font-serif text-brand-sage block mb-1">10+</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">Anos de Curadoria</span>
              </div>
            </div>
            <a 
              href="#coleção"
              className="inline-flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-brand-sage hover:gap-6 transition-all border-b-2 border-brand-sage pb-2 w-max"
            >
              Conheça nossas peças <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-white py-24 px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20 text-center md:text-left border-b border-brand-border pb-20">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-8 justify-center md:justify-start">
                  <div className="w-6 h-6 bg-brand-sage rounded-full"></div>
                  <span className="text-3xl font-bold tracking-tighter text-brand-sage font-sans uppercase">TUDOLENA</span>
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand-muted font-bold leading-relaxed">Sua casa, sua identidade. Curadoria de alto padrão com facilidade digital.</p>
            </div>
            
            <div>
              <h4 className="uppercase text-[11px] font-bold tracking-[0.3em] mb-10 border-b border-brand-sage pb-4 inline-block text-brand-sage">Navegação</h4>
              <ul className="flex flex-col gap-5 text-xs text-brand-muted font-bold tracking-widest">
                <li><a href="#inicio" className="hover:text-brand-sage transition-colors">INÍCIO</a></li>
                <li><a href="#coleção" className="hover:text-brand-sage transition-colors">COLEÇÃO</a></li>
                <li><a href="#sobre" className="hover:text-brand-sage transition-colors">SOBRE NÓS</a></li>
                <li><a href="https://www.mercadolivre.com.br" className="hover:text-brand-sage transition-colors">MERCADO LIVRE</a></li>
              </ul>
            </div>

            <div>
              <h4 className="uppercase text-[11px] font-bold tracking-[0.3em] mb-10 border-b border-brand-sage pb-4 inline-block text-brand-sage">Contato</h4>
              <ul className="flex flex-col gap-5 text-xs text-brand-muted font-bold tracking-widest">
                <li className="flex items-center justify-center md:justify-start gap-4 uppercase"><MapPin size={16} /> SÃO PAULO, BRASIL</li>
                <li className="flex items-center justify-center md:justify-start gap-4 uppercase"><Phone size={16} /> (11) 99999-9999</li>
                <li className="flex items-center justify-center md:justify-start gap-4 uppercase tracking-[0.1em]">CONTATO@TUDOLENA.COM</li>
              </ul>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <h4 className="uppercase text-[11px] font-bold tracking-[0.3em] mb-10 border-b border-brand-sage pb-4 inline-block text-brand-sage">Social</h4>
              <div className="flex gap-4">
                <a href="#" className="p-4 border border-brand-border rounded-full hover:bg-brand-sage hover:text-white transition-all text-brand-sage"><Instagram size={20} /></a>
                <a href="#" className="p-4 border border-brand-border rounded-full hover:bg-brand-sage hover:text-white transition-all text-brand-sage"><Facebook size={20} /></a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-[0.3em] text-brand-muted gap-6">
            <p>&copy; 2026 TUDOLENA DECORAÇÕES. TODOS OS DIREITOS RESERVADOS.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-brand-sage">PRIVACIDADE</a>
              <a href="#" className="hover:text-brand-sage">TERMOS</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
