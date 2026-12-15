import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { to: '/buy', label: 'Buy' },
    { to: '/rent', label: 'Rent' },
    { to: '/sell', label: 'Sell' },
    { to: '/showroom', label: 'Collection' },
    { to: '/contact', label: 'Contact' },
  ];
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `text-[10px] uppercase tracking-[.18em] font-bold transition-colors ${isActive ? 'text-gold' : 'text-white/65 hover:text-white'}`;

  return (
    <nav className="bg-deep-navy text-white sticky top-0 z-[100] h-20 flex items-center border-b border-white/10">
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14">
        <div className="flex justify-between items-center">
          <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 group">
            <span className="w-9 h-9 border border-[#C7AD7C]/70 flex items-center justify-center font-serif-luxury text-2xl text-[#D4BD94]">V</span>
            <span className="flex flex-col">
              <span className="font-semibold text-[17px] tracking-[.2em] leading-none">VANILAND</span>
              <span className="text-[8px] tracking-[.25em] uppercase text-white/45 mt-1.5">Property Consultants</span>
            </span>
          </Link>
          <div className="hidden lg:flex items-center gap-9">
            {links.map(link => <NavLink key={link.to} to={link.to} className={navClass}>{link.label}</NavLink>)}
          </div>
          <div className="hidden lg:flex items-center gap-6">
            <a href="https://wa.me/256758589258" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-[.16em] font-bold text-white/65 hover:text-[#D4BD94] transition-colors">+256 758 589 258</a>
            <Link to="/contact" className="bg-[#C7AD7C] text-deep-navy px-5 py-3 text-[10px] font-bold uppercase tracking-[.16em] hover:bg-white transition-colors flex items-center gap-2">Enquire <ArrowUpRight size={14} /></Link>
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white p-2" aria-label={isOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={isOpen}>
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-deep-navy border-t border-white/10 border-b border-white/15 shadow-2xl px-6 py-8">
          <div className="flex flex-col gap-6">
            {links.map(link => <NavLink key={link.to} to={link.to} onClick={() => setIsOpen(false)} className={({isActive}) => `text-xs uppercase tracking-[.2em] font-bold ${isActive ? 'text-[#D4BD94]' : 'text-white/75'}`}>{link.label}</NavLink>)}
            <a href="https://wa.me/256758589258" target="_blank" rel="noopener noreferrer" className="pt-5 border-t border-white/10 text-[#D4BD94] text-xs uppercase tracking-[.18em] font-bold">Chat on WhatsApp · +256 758 589 258</a>
          </div>
        </div>
      )}
    </nav>
  );
}
