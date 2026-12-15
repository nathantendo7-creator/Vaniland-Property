import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#171E18] text-white pt-16 md:pt-24 pb-8">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid lg:grid-cols-[1.1fr_1fr_1fr] gap-14 pb-16">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="w-10 h-10 border border-[#C7AD7C]/70 flex items-center justify-center font-serif-luxury text-2xl text-[#D4BD94]">V</span>
              <span><span className="block text-lg tracking-[.2em] font-semibold">VANILAND</span><span className="block text-[8px] uppercase tracking-[.25em] text-white/45 mt-1">Property Consultants</span></span>
            </Link>
            <p className="font-serif-luxury text-2xl text-white/65 leading-snug max-w-sm mt-8">A considered approach to property, place and possibility.</p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="vaniland-eyebrow text-[#D4BD94] mb-6">Explore</h4>
              <ul className="space-y-4 text-sm text-white/55">
                <li><Link to="/buy" className="hover:text-white transition-colors">Buy property</Link></li>
                <li><Link to="/rent" className="hover:text-white transition-colors">Rent property</Link></li>
                <li><Link to="/sell" className="hover:text-white transition-colors">List with us</Link></li>
                <li><Link to="/showroom" className="hover:text-white transition-colors">Property collection</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="vaniland-eyebrow text-[#D4BD94] mb-6">Our expertise</h4>
              <ul className="space-y-4 text-sm text-white/55">
                <li><Link to="/expertise/property-management" className="hover:text-white transition-colors">Property management</Link></li>
                <li><Link to="/expertise/land-valuation" className="hover:text-white transition-colors">Land & investment</Link></li>
                <li><Link to="/expertise/corporate-leasing" className="hover:text-white transition-colors">Commercial spaces</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">General enquiries</Link></li>
              </ul>
            </div>
          </div>
          <div>
            <h4 className="vaniland-eyebrow text-[#D4BD94] mb-6">Talk to Vaniland</h4>
            <a href="tel:+256758589258" className="block text-2xl font-serif-luxury hover:text-[#D4BD94] transition-colors">+256 758 589 258</a>
            <a href="mailto:info@VanilandProperty.com" className="block text-sm text-white/55 mt-3 hover:text-white transition-colors">info@VanilandProperty.com</a>
            <p className="text-sm text-white/45 mt-5">Kampala, Uganda</p>
            <a href="https://wa.me/256758589258" target="_blank" rel="noopener noreferrer" className="vaniland-link text-[#D4BD94] mt-8">Message us <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row gap-4 justify-between text-[10px] uppercase tracking-[.16em] text-white/35">
          <p>© {new Date().getFullYear()} Vaniland Property Consultants. All rights reserved.</p>
          <div className="flex gap-7"><Link to="/privacy" className="hover:text-white">Privacy</Link><Link to="/terms" className="hover:text-white">Terms</Link></div>
        </div>
      </div>
    </footer>
  );
}
