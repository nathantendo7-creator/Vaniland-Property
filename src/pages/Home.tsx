import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero';
import ListingGrid from '../components/ListingGrid';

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
      <ListingGrid listings={featuredListings} title="Available properties" subtitle="" />
      <section className="bg-[#E9E8E0]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-16 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="vaniland-eyebrow text-gold mb-3">Vaniland Property Consultants</p>
            <h2 className="text-3xl md:text-5xl leading-tight font-semibold text-deep-navy max-w-2xl">Property sales, rentals and management in Kampala.</h2>
          </div>
          <div className="flex flex-wrap gap-5 items-center shrink-0">
            <Link to="/listings" className="text-[10px] font-bold uppercase tracking-[.16em] border-b border-gold pb-2 text-deep-navy">Browse all properties</Link>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-deep-navy text-white px-6 py-4 text-[10px] font-bold uppercase tracking-[.16em] hover:bg-gold transition-colors">Contact Vaniland <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
