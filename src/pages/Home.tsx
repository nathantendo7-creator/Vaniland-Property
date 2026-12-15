import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, KeyRound, MapPinned, BriefcaseBusiness } from 'lucide-react';
import Hero from '../components/Hero';
import ListingGrid from '../components/ListingGrid';

const services = [
  { icon: KeyRound, number: '01', title: 'Property sales & rentals', copy: 'Find a home, secure a rental or bring the right buyer and property together.', href: '/buy' },
  { icon: MapPinned, number: '02', title: 'Land & investment', copy: 'Explore land and property opportunities with practical local guidance.', href: '/buy' },
  { icon: Building2, number: '03', title: 'Property management', copy: 'Support for owners who need their property cared for and professionally managed.', href: '/expertise/property-management' },
  { icon: BriefcaseBusiness, number: '04', title: 'Commercial spaces', copy: 'Office and business spaces for organisations ready for their next move.', href: '/rent' },
];

export default function Home() {
  const [featuredListings, setFeaturedListings] = useState([]);

  useEffect(() => {
    fetch('/api/search?status=for-rent')
      .then(res => res.json())
      .then(data => setFeaturedListings(Array.isArray(data) ? data.slice(0, 6) : []))
      .catch(err => console.error('Failed to fetch listings:', err));
  }, []);

  return (
    <div className="min-h-screen bg-warm-white">
      <Hero />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 md:py-28">
        <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-12 lg:gap-24 items-start">
          <div>
            <p className="vaniland-eyebrow text-gold mb-5">More than a property search</p>
            <h2 className="text-4xl md:text-6xl leading-[1.04] font-medium text-deep-navy">A better way to<br /><span className="font-serif-luxury italic text-gold">move forward.</span></h2>
          </div>
          <div className="pt-1 lg:pt-3">
            <p className="text-lg md:text-xl leading-8 text-deep-navy/75 max-w-2xl">The right property decision starts with understanding what matters to you. Vaniland Property Consultants brings property search, sales, rentals and management together under one roof.</p>
            <Link to="/contact" className="vaniland-link text-deep-navy mt-8">Speak with our team <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="vaniland-rule mt-16 mb-8" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {services.map(({ icon: Icon, number, title, copy, href }) => (
            <Link key={number} to={href} className="group border-t border-deep-navy/15 pt-6 hover:border-gold transition-colors">
              <div className="flex justify-between items-center mb-8">
                <span className="vaniland-eyebrow text-gold">{number}</span>
                <Icon size={22} strokeWidth={1.4} className="text-deep-navy/55 group-hover:text-gold transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-deep-navy mb-3">{title}</h3>
              <p className="text-sm leading-7 text-deep-navy/60 min-h-[84px]">{copy}</p>
              <span className="vaniland-link text-deep-navy mt-5">Discover <ArrowUpRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#E9E8E0] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div>
              <p className="vaniland-eyebrow text-gold mb-4">The property collection</p>
              <h2 className="text-4xl md:text-6xl text-deep-navy leading-tight">Places worth<br /><span className="font-serif-luxury italic text-gold">coming home to.</span></h2>
            </div>
            <Link to="/listings" className="vaniland-link text-deep-navy border-b border-gold pb-3 self-start">View all properties <ArrowUpRight size={16} /></Link>
          </div>
          <ListingGrid listings={featuredListings} title="Featured Rentals" subtitle="A selection of homes and spaces available through Vaniland." />
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep-navy text-white">
        <div className="absolute inset-y-0 right-0 w-full md:w-1/2 opacity-25">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" alt="" className="h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-navy via-deep-navy/45 to-transparent" />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 md:py-28">
          <p className="vaniland-eyebrow text-[#D4BD94] mb-5">Your next move starts here</p>
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-7xl leading-[1.02]">Let’s find the<br /><span className="font-serif-luxury italic text-[#D4BD94]">right place.</span></h2>
            <p className="mt-7 max-w-xl text-white/65 leading-8">Tell us what you’re looking for. Our team is ready to help you take the next step.</p>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link to="/contact" className="inline-flex items-center gap-3 bg-[#D4BD94] text-deep-navy px-7 py-4 text-[10px] font-bold uppercase tracking-[.2em] hover:bg-white transition-colors">Start a conversation <ArrowUpRight size={16} /></Link>
              <a href="https://wa.me/256758589258" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border border-white/30 text-white px-7 py-4 text-[10px] font-bold uppercase tracking-[.2em] hover:border-[#D4BD94] hover:text-[#D4BD94] transition-colors">WhatsApp Vaniland</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
