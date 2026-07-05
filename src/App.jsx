import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [locationView, setLocationView] = useState('photo');
  
  // State untuk Modal & Galeri Foto Kamar
  const [activeCabin, setActiveCabin] = useState(null);
  const [currentCabinImgIdx, setCurrentCabinImgIdx] = useState(0);
  const [activeModalTab, setActiveModalTab] = useState('overview'); // 'overview' | 'amenities'

  const heroImages = [
    "/assets/DSC_6965.JPG", 
    "/assets/DSC_7042.JPG", 
    "/assets/DSC_6952.JPG", 
    "/assets/DSC_7090.JPG", 
  ];

  const cabinsData = [
    {
      id: 'batukaru',
      title: 'Batukaru Valley & Peak Suite',
      size: '30 SQM',
      images: [ 
        '/assets/DSC_6994.JPG', 
        '/assets/DSC_6985.JPG', 
        '/assets/DSC_6975.JPG', 
        '/assets/DSC_6912.JPG', 
        '/assets/DSC_7004.JPG',
      ],
      shortDesc: 'Self-contained luxury and privacy across the stunning agricultural ridges and the silent peak of Mount Batukaru...',
      longDesc: 'Thoughtfully designed to provide an expansive view of Mount Batukaru\'s iconic peak. This suite blends raw natural views with refined architectural comfort, letting you witness the morning mist rolling across Penebel\'s terraced horizons right from your pillow.',
      features: ['King Size Bed', 'Private Bathroom with Hot Water', 'Mini Kitchenette with Cooking Utensils', 'Cutlery & Glassware Included', 'Private Balcony & Terrace Area', 'Rice Field & Mountain View'],
      amenities: ['Air Conditioning', 'Television', 'Mini Bar & Refrigerator', 'Electric Kettle', 'Complimentary Water Gallon', 'Premium Bathroom Amenities', 'Safety Deposit Box', 'Wardrobe Cabinet']
    },
    {
      id: 'palm',
      title: 'Palm Valley Suite',
      size: '30 SQM',
      images: [
        '/assets/DSC_6952.JPG', 
        '/assets/DSC_7123.JPG',
        '/assets/DSC_7118.JPG',
        '/assets/DSC_7140.JPG',
        '/assets/DSC_7153.JPG', 
      ],
      shortDesc: 'Immersed fully within thousands of serene local Balinese palms and deep wilderness, offering ultimate modern isolation...',
      longDesc: 'A secluded sanctuary tailored for ultimate privacy and peaceful isolation. Enveloped completely by a sea of towering palm trees and raw jungle sounds, it serves as the ultimate modern nest to unplug from the world and ground your inner self.',
      features: ['King Size Bed', 'Private Bathroom with Hot Water', 'Mini Kitchenette with Cooking Utensils', 'Cutlery & Glassware Included', 'Private Balcony & Terrace Area', 'Tranquil Palm Valley View'],
      amenities: ['Air Conditioning', 'Television', 'Mini Bar & Refrigerator', 'Electric Kettle', 'Complimentary Water Gallon', 'Premium Bathroom Amenities', 'Safety Deposit Box', 'Wardrobe Cabinet']
    }
  ];

  const handleOpenModal = (cabin) => {
    setActiveCabin(cabin);
    setCurrentCabinImgIdx(0);
    setActiveModalTab('overview');
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 80) setIsScrolled(true);
      else setIsScrolled(false);

      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setNavVisible(false);
      } else {
        setNavVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-poppins text-stone-900 antialiased scroll-smooth selection:bg-stone-900 selection:text-white">
      
      {/* ==================== ULTRA-MINIMALIST NAVBAR ==================== */}
      <nav className={`fixed w-full flex items-center justify-between px-6 md:px-16 z-40 transition-all duration-500 ease-in-out ${
        navVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled 
          ? 'bg-[#FDFBF7]/70 backdrop-blur-xl py-4 text-stone-900 shadow-[0_1px_0_0_rgba(28,25,23,0.05)]' 
          : 'bg-transparent py-10 text-white'
      }`}>
        
        {/* LOGO & BRAND SECTION */}
        <div className="flex items-center gap-3 cursor-pointer hover:opacity-70 transition duration-300">
          <img 
            src="/assets/logo.png" 
            alt="Root & Rise Logo" 
            className="h-8 md:h-9 w-auto object-contain" 
          />
          <span className="text-xl font-bold tracking-[-0.03em] uppercase hidden sm:block">
            Root & Rise
          </span>
        </div>

        <div className="flex gap-8 text-xs uppercase tracking-[0.2em] font-medium items-center">
          <a href="#about" className="hover:opacity-50 hover:tracking-[0.25em] transition-all duration-500 ease-out">About</a>
          <a href="#cabins" className="hover:opacity-50 hover:tracking-[0.25em] transition-all duration-500 ease-out">Our Cabins</a>
          <a href="#location" className="hover:opacity-50 hover:tracking-[0.25em] transition-all duration-500 ease-out">Location</a>
          <a href="#book" className={`px-6 py-2.5 rounded-full transition-all duration-500 text-[11px] font-semibold tracking-[0.15em] uppercase active:scale-95 ${
            isScrolled 
              ? 'bg-stone-900 text-white hover:bg-stone-800 hover:scale-105 shadow-sm' 
              : 'bg-white/10 text-white border border-white/20 hover:scale-105 hover:bg-white hover:text-stone-900 backdrop-blur-md'
          }`}>
            Book Now
          </a>
        </div>
      </nav>

      {/* ==================== CINEMATIC HERO SECTION ==================== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-950">
        {heroImages.map((image, index) => (
          <div 
            key={index} 
            className={`absolute inset-0 transition-all duration-[3000ms] ease-out ${
              index === currentHeroIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-110 z-0'
            }`}
          >
            <img src={image} alt={`Bali Nature View ${index + 1}`} className="w-full h-full object-cover filter brightness-[0.85]" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/10 z-20" /> 
        <div className="relative text-center text-white px-6 z-30 max-w-4xl space-y-4">
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md inline-block">Penebel · Tabanan · Bali</span>
          <h1 className="text-5xl md:text-8xl font-light tracking-[-0.02em] leading-tight">Return to <span className="font-serif italic">Nature</span></h1>
          <p className="text-sm md:text-base font-light tracking-[0.05em] max-w-md mx-auto opacity-80">Peaceful retreat nestled among lush rice fields with Mount Batukaru views.</p>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {heroImages.map((_, index) => (
            <button key={index} className={`h-[2px] transition-all duration-500 ease-out ${index === currentHeroIndex ? 'w-10 bg-white' : 'w-3 bg-white/35'}`} />
          ))}
        </div>
      </section>

      {/* ==================== ABOUT PHILOSOPHY ==================== */}
      <section id="about" className="py-36 px-6 max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-xs uppercase tracking-[0.3em] text-amber-800 font-semibold">The Philosophy</h2>
        <h3 className="text-3xl md:text-5xl font-light text-stone-900 tracking-[-0.01em] leading-tight">Grounded in Nature,<br /><span className="font-serif italic text-stone-700">Grown in Heritage.</span></h3>
        <p className="text-stone-500 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">Root & Rise is a modern sustainable sanctuary beautifully mimicking traditional Balinese heritage.</p>
      </section>

      {/* ==================== WIDESCREEN VIDEO SHOWCASE ==================== */}
      <section className="w-full h-[75vh] px-0 m-0 overflow-hidden relative bg-stone-950 shadow-inner">
        <video className="w-full h-full object-cover filter brightness-[0.85] contrast-[102%]" autoPlay loop muted playsInline src="/assets/root-and-rise-full.mp4" poster="/assets/DSC_6952.JPG" />
        <div className="absolute bottom-8 left-6 md:left-16 bg-white/10 backdrop-blur-md text white text-[10px] uppercase tracking-[0.25em] px-4 py-2 rounded-sm border border-white/10">Cinematic Resort Showcase</div>
      </section>

      {/* ==================== ALILA HORIZONTAL ROW CARDS ==================== */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["DSC_6965.JPG", "DSC_7042.JPG", "DSC_7090.JPG"].map((img, idx) => (
            <div key={idx} className="relative h-44 overflow-hidden shadow-sm group cursor-pointer rounded-sm">
              <img src={`/assets/${img}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-[1500ms] ease-out brightness-[0.75]" alt="Row Card" />
              <div className="absolute inset-0 flex items-center justify-center text-white bg-black/10 group-hover:bg-black/0 transition duration-700">
                <h4 className="text-xs font-semibold uppercase tracking-[0.3em] group-hover:tracking-[0.35em] transition-all duration-500">{idx === 0 ? "The Valley Views" : idx === 1 ? "The Misty Mountain" : "The Pristine Path"}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== OUR CABINS SECTION ==================== */}
      <section id="cabins" className="py-28 px-6 bg-[#FDFBF7] border-t border-stone-200/40">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3 pb-8">
            <h2 className="text-xs uppercase tracking-[0.3em] text-amber-800 font-semibold">The Sanctuary</h2>
            <h3 className="text-3xl md:text-4xl font-normal tracking-tight text-stone-900">Our Cabins</h3>
            <p className="text-stone-500 text-sm md:text-base font-light leading-relaxed">
              Select from a comprehensive choice of spaces, including valley view suites and private cabins. Each of the elegant accommodation options at our Bali resort in Penebel is a private retreat with its own unique character.
            </p>
          </div>

          <div className="space-y-16">
            {cabinsData.map((cabin, idx) => {
              const isBatukaru = idx === 0;
              return (
                <div 
                  key={cabin.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-0 overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.02)] border border-stone-200/50 bg-white rounded-lg group"
                >
                  <div className={`md:col-span-7 h-[300px] md:h-[420px] overflow-hidden relative ${
                    isBatukaru ? 'md:order-1' : 'md:order-2'
                  }`}>
                    <img 
                      src={cabin.images[0]} 
                      className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105 filter brightness-[0.95]" 
                      alt={cabin.title} 
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-700" />
                  </div>

                  <div className={`md:col-span-5 bg-white flex flex-col justify-between relative min-h-[340px] md:min-h-full ${
                    isBatukaru ? 'md:order-2' : 'md:order-1'
                  }`}>
                    <div className="w-full h-10 bg-gradient-to-r from-[#59524e]/5 via-[#4A4441]/15 to-[#59524e]/5 border-b border-stone-100 flex items-center justify-center opacity-80">
                      <div className="w-full h-full opacity-10 bg-[radial-gradient(#4A4441_1px,transparent_1px)] [background-size:12px_12px]" />
                    </div>

                    <div className="p-6 md:p-10 flex flex-col items-center text-center space-y-3 my-auto">
                      <h3 className="text-2xl font-normal tracking-tight text-amber-800">
                        {cabin.id === 'batukaru' ? "Batukaru Valley" : "Palm Valley"}
                      </h3>
                      <p className="text-xs text-stone-500 font-light leading-relaxed pt-1">
                        {cabin.shortDesc}
                      </p>
                    </div>

                    <div className={`w-full border-t border-stone-200/60 flex items-center justify-between relative bg-stone-50/50 ${
                      isBatukaru ? 'pl-6 flex-row-reverse' : 'pr-6'
                    }`}>
                      <div className="flex items-center gap-0">
                        <button 
                          onClick={() => handleOpenModal(cabin)}
                          className="bg-[#4A4441] text-[#FDFBF7] text-[10px] uppercase tracking-[0.2em] font-medium py-3 px-6 hover:bg-stone-900 transition-all duration-300 shadow-sm"
                        >
                          Explore
                        </button>
                        <button 
                          onClick={() => handleOpenModal(cabin)}
                          className="bg-[#D1C2A5] text-stone-800 flex items-center justify-center h-[38px] w-[38px] hover:bg-[#c2b294] transition-all duration-300 border-l border-stone-900/10"
                        >
                          <Icon icon="ph:arrow-up-right-thin" className="text-lg font-bold transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                        </button>
                      </div>
                      <span className="text-[10px] font-mono text-stone-400 font-semibold tracking-wider">
                        {cabin.size} AVAILABLE
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== THE LOCATION ==================== */}
      <section id="location" className="py-32 px-6 bg-white border-t border-stone-200/30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.3em] text-amber-800 font-semibold">The Location</h2>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight text-stone-900">Desa Kutuh Kaja, Penebel</h3>
              <p className="text-stone-500 text-sm font-light">Perfect location combining complete isolation with scenic connectivity.</p>
            </div>
            <div className="space-y-3 font-light text-sm text-stone-600 border-l border-stone-300 pl-6">
              <div className="flex justify-between border-b border-stone-100 pb-2 hover:bg-stone-50 transition duration-300 px-2 rounded-sm"><span>Beji Goa Riang & Waterfall</span> <span className="font-mono text-xs text-stone-400">5 Mins Walk</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2 hover:bg-stone-50 transition duration-300 px-2 rounded-sm"><span>Kirana Garden & Resto</span> <span className="font-mono text-xs text-stone-400">3 Mins Drive</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2 hover:bg-stone-50 transition duration-300 px-2 rounded-sm"><span>Jatiluwih Rice Terrace</span> <span className="font-mono text-xs text-stone-400">30 Mins Drive</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2 hover:bg-stone-50 transition duration-300 px-2 rounded-sm"><span>Nuanu Creative City</span> <span className="font-mono text-xs text-stone-400">30 Mins Drive</span></div>
              <div className="flex justify-between pb-2 hover:bg-stone-50 transition duration-300 px-2 rounded-sm"><span>Ngurah Rai International Airport</span> <span className="font-mono text-xs text-stone-400">2 Hours Drive</span></div>
            </div>
          </div>
          <div className="relative h-[430px] rounded-2xl overflow-hidden shadow-sm border border-stone-200/40 bg-stone-50 group">
            {locationView === 'photo' ? (
              <img src="/assets/DSC_6838.JPG" className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" alt="Scenic road" />
            ) : (
              <iframe src="https://maps.google.com/maps?q=Root%20%26%20Rise%20Cabins%20Penebel%20Bali&t=&z=14&ie=UTF8&iwloc=&output=embed" className="w-full h-full border-0 grayscale-[20%] contrast-[105%] invert-[2%]" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Root & Rise Location Map" />
            )}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#FDFBF7]/90 backdrop-blur-md p-1.5 rounded-full shadow-md flex gap-1 z-20 border border-stone-200/30">
              <button onClick={() => setLocationView('photo')} className={`px-5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all duration-300 ${locationView === 'photo' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-500 hover:text-stone-900'}`}>Photo</button>
              <button onClick={() => setLocationView('map')} className={`px-5 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all duration-300 ${locationView === 'map' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-500 hover:text-stone-900'}`}>Live Map</button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== EXPERIENCES ==================== */}
      <section className="py-32 px-6 max-w-5xl mx-auto text-center space-y-16">
        <div className="space-y-2">
          <h2 className="text-xs uppercase tracking-[0.3em] text-amber-800 font-semibold">Expeiences</h2>
          <h3 className="text-3xl font-light tracking-tight text-stone-900">On-Request Guest Services</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 text-center">
          <div className="space-y-2 group cursor-pointer"><Icon icon="ph:flower-lotus-thin" className="text-4xl text-stone-500 mx-auto group-hover:scale-110 group-hover:text-amber-800 transition duration-500" /><h4 className="text-xs font-semibold uppercase tracking-widest text-stone-800">SPA Treatment</h4></div>
          <div className="space-y-2 group cursor-pointer"><Icon icon="ph:bicycle-thin" className="text-4xl text-stone-500 mx-auto group-hover:scale-110 group-hover:text-amber-800 transition duration-500" /><h4 className="text-xs font-semibold uppercase tracking-widest text-stone-800">Bicycle Rental</h4></div>
          <div className="space-y-2 group cursor-pointer"><Icon icon="ph:compass-thin" className="text-4xl text-stone-500 mx-auto group-hover:scale-110 group-hover:text-amber-800 transition duration-500" /><h4 className="text-xs font-semibold uppercase tracking-widest text-stone-800">Trekking Walks</h4></div>
          <div className="space-y-2 group cursor-pointer"><Icon icon="ph:car-thin" className="text-4xl text-stone-500 mx-auto group-hover:scale-110 group-hover:text-amber-800 transition duration-500" /><h4 className="text-xs font-semibold uppercase tracking-widest text-stone-800">Airport Transfer</h4></div>
        </div>
      </section>

      {/* ==================== MOMENTS FROM PARADISE ==================== */}
      <section className="py-24 bg-[#FDFBF7] border-t border-stone-200/50 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h3 className="text-xs uppercase tracking-[0.3em] text-stone-400 font-semibold">Moments From Paradise</h3>
          <a href="https://instagram.com" className="text-2xl font-light text-stone-800 hover:text-amber-800 transition tracking-tight block group">@rootandrise.bali <Icon icon="ph:arrow-up-right-thin" className="inline text-base ml-1 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition duration-300" /></a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-7xl mx-auto">
          {["DSC_6826.JPG", "DSC_6923.JPG", "DSC_6819.JPG", "DSC_6929.JPG", "DSC_6944.JPG"].map((img, i) => (
            <div key={i} className="h-64 rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.02)] group cursor-pointer">
              <img src={`/assets/${img}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Grid view" />
            </div>
          ))}
        </div>
      </section>

      {/* ==================== BOOKING SECTION ==================== */}
      <section id="book" className="py-32 px-6 bg-[#FDFBF7] border-t border-stone-200/30">
        <div className="max-w-xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-light text-stone-900 tracking-[-0.01em]">Begin Your Journey</h2>
          <p className="text-stone-500 text-sm max-w-xs mx-auto font-light">Check-In: 2 PM · Check-Out: 12 PM. Contact us via WhatsApp for direct reservations.</p>
          <a href="https://wa.me/628113854004" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-stone-900 text-white px-10 py-4 rounded-full font-medium shadow-md hover:bg-stone-800 hover:scale-[1.02] active:scale-98 transition duration-300 text-xs uppercase tracking-[0.2em] w-full justify-center">
            <Icon icon="ic:baseline-whatsapp" className="text-lg text-emerald-400 animate-pulse" />Book via WhatsApp
          </a>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="py-12 text-center text-stone-400 uppercase text-[10px] tracking-[0.3em] border-t border-stone-200/50 bg-[#FDFBF7]">
        © 2026 Root & Rise Cabins Bali · Grounded in Nature, Grown in Heritage
      </footer>

      {/* ==================== INTERACTIVE MODAL POPUP ==================== */}
      <div 
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md transition-all duration-500 ${
          activeCabin ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={() => setActiveCabin(null)}
      >
        <div 
          className={`bg-[#FDFBF7] max-w-4xl w-full max-h-[85vh] overflow-hidden rounded-2xl shadow-2xl border border-stone-200/50 flex flex-col md:flex-row relative transition-all duration-500 transform ${
            activeCabin ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'
          }`} 
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => setActiveCabin(null)} className="absolute top-5 right-5 z-30 text-stone-400 hover:text-stone-900 p-2 rounded-full bg-[#FDFBF7]/80 backdrop-blur-sm transition border border-stone-200/20 active:scale-95">
            <Icon icon="ph:x-thin" className="text-xl" />
          </button>
          
          <div className="md:w-1/2 h-72 md:h-auto relative bg-stone-900 overflow-hidden group/modalimg">
            {activeCabin?.images.map((img, idx) => (
              <img 
                key={idx}
                src={img} 
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                  idx === currentCabinImgIdx ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'
                }`} 
                alt={`${activeCabin.title} view ${idx + 1}`} 
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 z-20" />
            <div className="absolute top-6 left-6 bg-stone-950/70 backdrop-blur-md text-[#FDFBF7] text-[9px] tracking-[0.2em] px-4 py-2 rounded-md font-mono uppercase z-20 border border-white/10">
              {activeCabin?.size} · One-Bedroom
            </div>

            {activeCabin?.images.length > 1 && (
              <>
                <button 
                  onClick={() => setCurrentCabinImgIdx((prev) => (prev === 0 ? activeCabin.images.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/90 text-white hover:text-stone-900 p-2 rounded-full backdrop-blur-sm transition opacity-0 group-hover/modalimg:opacity-100 duration-300"
                >
                  <Icon icon="ph:caret-left-thin" className="text-lg" />
                </button>
                <button 
                  onClick={() => setCurrentCabinImgIdx((prev) => (prev === activeCabin.images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/90 text-white hover:text-stone-900 p-2 rounded-full backdrop-blur-sm transition opacity-0 group-hover/modalimg:opacity-100 duration-300"
                >
                  <Icon icon="ph:caret-right-thin" className="text-lg" />
                </button>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                  {activeCabin?.images.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setCurrentCabinImgIdx(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentCabinImgIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/40'}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          
          <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-between overflow-y-auto bg-[#FDFBF7]">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-light text-stone-900 tracking-tight">{activeCabin?.title}</h3>
              </div>

              <div className="flex border-b border-stone-200 text-xs font-medium tracking-widest uppercase">
                <button 
                  onClick={() => setActiveModalTab('overview')} 
                  className={`pb-3 pr-6 transition duration-300 relative ${activeModalTab === 'overview' ? 'text-amber-800 font-semibold' : 'text-stone-400 hover:text-stone-900'}`}
                >
                  The Suite
                  {activeModalTab === 'overview' && <div className="absolute bottom-0 left-0 right-6 h-[2px] bg-amber-800" />}
                </button>
                <button 
                  onClick={() => setActiveModalTab('amenities')} 
                  className={`pb-3 px-6 transition duration-300 relative ${activeModalTab === 'amenities' ? 'text-amber-800 font-semibold' : 'text-stone-400 hover:text-stone-900'}`}
                >
                  Amenities
                  {activeModalTab === 'amenities' && <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-amber-800" />}
                </button>
              </div>

              {activeModalTab === 'overview' && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="text-stone-600 text-xs font-light leading-relaxed">
                    {activeCabin?.longDesc}
                  </p>
                  <div className="bg-stone-50 border border-stone-200/50 rounded-lg p-4 space-y-2">
                    <span className="text-[10px] font-semibold text-stone-400 tracking-wider uppercase block">Highlight Features</span>
                    <div className="flex flex-wrap gap-2">
                      {activeCabin?.features.slice(0, 3).map((feat, i) => (
                        <span key={i} className="text-[10px] bg-stone-200/40 text-stone-700 px-2.5 py-1 rounded-sm font-light">
                          · {feat}
                        </span>
                      ))}
                      <span onClick={() => setActiveModalTab('amenities')} className="text-[10px] text-amber-800 font-medium underline cursor-pointer hover:opacity-80">
                        View all
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeModalTab === 'amenities' && (
                <div className="grid grid-cols-2 gap-6 items-start text-left animate-fadeIn max-h-[32vh] overflow-y-auto pr-2">
                  <div className="space-y-3">
                    <h5 className="text-[10px] uppercase tracking-[0.15em] text-amber-800 font-semibold flex items-center gap-1.5"><Icon icon="ph:house-line-thin" className="text-sm" /> Structural</h5>
                    <ul className="text-[11px] font-light text-stone-600 space-y-2 pl-0.5">
                      {activeCabin?.features.map((feat, i) => <li key={i} className="flex items-start gap-1.5"><span className="text-stone-300 pt-0.5">·</span> {feat}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h5 className="text-[10px] uppercase tracking-[0.15em] text-amber-800 font-semibold flex items-center gap-1.5"><Icon icon="ph:armchair-thin" className="text-sm" /> Comfort</h5>
                    <ul className="text-[11px] font-light text-stone-600 space-y-2 pl-0.5">
                      {activeCabin?.amenities.map((amen, i) => <li key={i} className="flex items-start gap-1.5"><span className="text-stone-300 pt-0.5">·</span> {amen}</li>)}
                    </ul>
                  </div>
                </div>
              )}
            </div>
            
            <div className="pt-4 border-t border-stone-200 flex justify-between items-center text-stone-400 text-[10px] tracking-wider uppercase font-mono mt-6">
              <span>Check-In: 2:00 PM</span>
              <a href="#book" onClick={() => setActiveCabin(null)} className="text-stone-900 font-sans font-semibold underline hover:text-amber-800 transition tracking-normal normal-case text-xs">Inquire via Chat →</a>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}