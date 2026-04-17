import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Language, translations } from './translations';
import { AccordionItem } from './components/AccordionItem';
import { ServiceAccordionItem } from './components/ServiceAccordionItem';
import { 
  MapPin, MessageCircle, Phone, Instagram, Star, Navigation, Globe,
  Eye, Sparkles, Palette, Wind, Smile, Footprints, Hand, Flower2, MessageSquare,
  Syringe, Droplets, Dna, Activity, Zap, Share2
} from 'lucide-react';
import { motion } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

function App() {
  const [lang, setLang] = useState<Language>('BR');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [openServiceIndex, setOpenServiceIndex] = useState<number | null>(null);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 3000 })]);

  const t = translations[lang];

  const portfolioImages = [
    "https://linkbioinsta.com/wp-content/uploads/2026/04/1_Danielli-Pereira_DP-Aesthetics_Danbury-CT_Antes-e-Depois.png",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/2_Danielli-Pereira_DP-Aesthetics_Danbury-CT_Antes-e-Depois.png",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/3_Danielli-Pereira_DP-Aesthetics_Danbury-CT_Antes-e-Depois.png",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/4_Danielli-Pereira_DP-Aesthetics_Danbury-CT_Antes-e-Depois-scaled.jpeg",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/5_Danielli-Pereira_DP-Aesthetics_Danbury-CT_Antes-e-Depois-scaled.jpeg",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/6_Danielli-Pereira_DP-Aesthetics_Danbury-CT_Antes-e-Depois-scaled.jpeg",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/7_Danielli-Pereira_DP-Aesthetics_Danbury-CT_Antes-e-Depois.png",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/1_Danielli-Pereira_DP-Aesthetics_Danbury-CT.jpeg",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/2_Danielli-Pereira_DP-Aesthetics_Danbury-CT.jpeg",
    "https://linkbioinsta.com/wp-content/uploads/2026/04/3_Danielli-Pereira_DP-Aesthetics_Danbury-CT.jpeg"
  ];

  const handleFaqClick = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleServiceClick = (index: number) => {
    setOpenServiceIndex(openServiceIndex === index ? null : index);
  };

  const whatsappNumber = "12039456437";
  const smsNumber = "12039456437";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t.whatsappMessage)}`;
  const smsLink = `sms:${smsNumber}`;
  const googleMapsLink = "https://maps.app.goo.gl/rA6MAwtB9GbEgmi79";
  const instagramLink = "https://www.instagram.com/daniellifpp?igsh=ZzFzODgwbHozemhv";

  // Using a placeholder for Google Reviews since the user didn't provide one
  const googleReviewLink = "https://g.page/r/CSMgJSZos3meEBM/review"; 

  const serviceIcons = [
    Syringe,    // Botox full face
    Droplets,   // Botox para sudorese
    Sparkles,   // Preenchimento full face
    Smile,      // Preenchimento labial
    Dna,        // Bioestimuladores de colágeno
    Activity,   // Microagulhamento com peeling químico
    Zap         // Fios de PDO
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
      
      {/* Language Switcher */}
      <div className="fixed top-4 right-4 z-50 flex items-center bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-full shadow-sm border border-gray-100">
        {(['US', 'BR', 'ES'] as Language[]).map((l, index, array) => (
          <React.Fragment key={l}>
            <button
              onClick={() => setLang(l)}
              className={`w-5 h-3.5 flex items-center justify-center transition-all duration-300 ${
                lang === l ? 'opacity-100 grayscale-0 scale-110' : 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0'
              }`}
              title={l === 'BR' ? 'Português' : l === 'US' ? 'English' : 'Español'}
            >
              <img 
                src={`https://flagcdn.com/${l === 'US' ? 'us' : l === 'BR' ? 'br' : 'es'}.svg`}
                alt={l}
                className="w-full h-full object-cover rounded-[1px]"
              />
            </button>
            {index < array.length - 1 && (
              <div className="w-px h-2.5 bg-gray-300 mx-1.5"></div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce-subtle"
        aria-label="WhatsApp"
      >
        <MessageCircle size={32} fill="currentColor" className="text-white" />
      </a>

      {/* Section 1: Hero */}
      <header className="relative h-[85vh] w-full overflow-hidden rounded-b-[3rem] shadow-xl z-0">
        <div className="absolute inset-0">
          <img 
            src="https://linkbioinsta.com/wp-content/uploads/2026/04/Danielli-Pereira_DP-Aesthetics_Danbury-CT-scaled.jpeg" 
            alt="Priscila Morais Beauty" 
            className="w-full h-full object-cover object-[44%_0]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>
        <div className="absolute bottom-16 left-0 w-full text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-6xl mb-2 drop-shadow-md"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-light tracking-widest uppercase mb-2 text-[#F6F4F0] drop-shadow-sm"
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm opacity-90 flex items-center justify-center gap-2"
          >
            {t.hero.location}
          </motion.p>
        </div>
      </header>

      {/* Section 2: CTA Buttons */}
      <section className="px-6 flex flex-col gap-4 max-w-md mx-auto relative z-10 -mt-8 mb-12">
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 bg-[#546C55] text-white py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 font-medium text-lg border border-[#546C55]/30"
        >
          <MessageCircle size={22} />
          {t.cta.whatsapp}
        </a>
        <a 
          href={smsLink}
          className="flex items-center justify-center gap-3 bg-white text-gray-800 py-4 px-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 font-medium text-lg border border-gray-100"
        >
          <MessageSquare size={22} />
          {t.cta.sms}
        </a>
        <a 
          href="tel:+12039456437"
          className="flex items-center justify-center gap-3 bg-white text-gray-800 py-4 px-6 rounded-2xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 font-medium text-lg border border-gray-100"
        >
          <Phone size={22} />
          {t.cta.call}
        </a>
      </section>

      {/* Logo */}
      <div className="flex justify-center py-6">
        <img 
          src="https://linkbioinsta.com/wp-content/uploads/2026/04/DP-Aesthetics_Danbury.jpeg" 
          alt="Logo Danielli Pereira" 
          className="h-32 w-32 object-cover rounded-full"
        />
      </div>

      {/* Section 3: About Me */}
      <section className="py-12 px-6 max-w-2xl mx-auto text-center bg-[#A6A195] text-[#F6F4F0] rounded-3xl mb-8">
        <h2 className="font-serif text-3xl mb-6">{t.about.title}</h2>
        <p className="text-[#F6F4F0] leading-relaxed text-lg">
          {t.about.text}
        </p>
      </section>

      {/* Section 4: Services */}
      <section className="py-20 px-4 relative bg-[#F6F4F0]">
        {/* Decorative background blobs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-96 h-96 bg-[#FBEEE6] rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -z-10"
        />

        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl mb-4 text-center"
          >
            <span className="relative inline-block">
              {t.services.title}
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-black/10"></span>
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-center mb-12 max-w-2xl mx-auto"
          >
            {t.services.subtitle}
          </motion.p>
          
          <div className="flex flex-col gap-4 max-w-3xl mx-auto">
            {t.services.items.map((item, index) => {
              const Icon = serviceIcons[index] || Sparkles;
              return (
                <ServiceAccordionItem
                  key={index}
                  title={item.title}
                  description={item.description}
                  isOpen={openServiceIndex === index}
                  onClick={() => handleServiceClick(index)}
                  icon={Icon}
                />
              );
            })}
          </div>
        </div>
      </section>


      {/* Section 5: Portfolio */}
      <section className="py-12 px-4 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl mb-8 text-center">{t.portfolio.title}</h2>
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex">
            {portfolioImages.map((src, index) => (
              <div key={index} className="embla__slide flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] px-2">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-md">
                  <img 
                    src={src}
                    alt={`Portfolio ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col gap-4 max-w-md mx-auto mt-8">
          <a 
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl shadow-sm hover:opacity-90 transition-opacity font-medium"
          >
            <Instagram size={20} />
            {t.portfolio.instagramBtn}
          </a>
          <a 
            href={googleReviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#546C55] text-white py-3 px-6 rounded-xl shadow-sm hover:bg-[#455a46] transition-colors font-medium"
          >
            <Star size={20} className="text-yellow-400 fill-yellow-400" />
            {t.portfolio.googleBtn}
          </a>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section className="py-12 px-6 max-w-2xl mx-auto bg-[#F6F4F0] rounded-3xl mb-12">
        <h2 className="font-serif text-3xl mb-8 text-center">{t.faq.title}</h2>
        <div className="bg-gray-50 rounded-2xl shadow-sm p-6 border border-gray-100">
          {t.faq.items.map((item, index) => (
            <AccordionItem
              key={index}
              question={item.q}
              answer={item.a}
              isOpen={openFaqIndex === index}
              onClick={() => handleFaqClick(index)}
            />
          ))}
        </div>
      </section>

      {/* Section 7: Hours */}
      <section className="py-12 px-6 text-center bg-[#F6F4F0] border-y border-gray-100">
        <h2 className="font-serif text-3xl mb-4">{t.hours.title}</h2>
        <p className="text-xl text-gray-700 whitespace-pre-line">{t.hours.text}</p>
      </section>

      {/* Section 8: Location */}
      <section className="py-12 px-4 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl mb-8 text-center">{t.location.title}</h2>
        <div className="bg-gray-50 p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="relative w-full h-64 bg-gray-200 rounded-xl overflow-hidden mb-6 group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5410.645805911113!2d-73.45403906217896!3d41.39391468544992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7ff72db33c233%3A0x9e79b36826252023!2sDP%20Aesthetics!5e0!3m2!1sen!2sus!4v1775577010692!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
              className="absolute inset-0"
            ></iframe>
            <a 
              href={googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center"
              aria-label={t.location.button}
            >
              <span className="sr-only">{t.location.button}</span>
            </a>
          </div>
          
          <div className="text-center">
            <p className="text-gray-600 mb-4">{t.location.address}</p>
            <a 
              href={googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#546C55] text-white py-3 px-8 rounded-xl shadow-sm hover:bg-[#455a46] transition-colors font-medium"
            >
              <Navigation size={20} />
              {t.location.button}
            </a>
          </div>
        </div>
      </section>

      {/* Section: Share */}
      <section className="py-12 px-6 text-center bg-white">
        <h2 className="font-serif text-3xl mb-8">{t.share.title}</h2>
        <div className="flex flex-col items-center gap-6">
          <QRCodeCanvas value="https://danielli-pereira-dp-aesthetics.vercel.app" size={200} />
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'Danielli Pereira - DP Aesthetics',
                  url: 'https://danielli-pereira-dp-aesthetics.vercel.app'
                });
              } else {
                navigator.clipboard.writeText('https://danielli-pereira-dp-aesthetics.vercel.app');
                // alert('Link copiado!'); // Removed alert as requested in instructions
              }
            }}
            className="flex items-center justify-center gap-3 bg-[#546C55] text-white py-3 px-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 font-medium"
          >
            <Share2 size={20} />
            {t.share.button}
          </button>
        </div>
      </section>

      {/* Section 9: Footer */}
      <footer className="bg-[#F6F4F0] pt-12 pb-8 px-6 text-center text-[#546C55]">
        <img 
          src="https://linkbioinsta.com/wp-content/uploads/2026/04/DP-Aesthetics_Danbury.jpeg" 
          alt="Logo Danielli Pereira" 
          className="h-36 w-36 mx-auto mb-6 object-cover rounded-full"
        />
        <h1 className="font-serif text-3xl mb-1 drop-shadow-sm text-[#546C55]">{t.footer.title}</h1>
        <p className="text-lg mb-6 drop-shadow-sm text-[#546C55]">{t.footer.subtitle}</p>
        <p className="mb-2 text-[#546C55]">{t.footer.address}</p>
        <p className="mb-6 text-[#546C55]">{t.footer.contact}: {t.footer.phone}</p>
        
        <div className="flex flex-col gap-2 text-sm text-[#546C55]">
          <p className="text-[#546C55] font-medium">{t.footer.payment}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
