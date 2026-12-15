import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, ChevronDown } from 'lucide-react';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'buy' | 'rent' | 'sell'>('buy');
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmedQuery = query.trim();
    if (activeTab === 'sell') navigate('/sell');
    else navigate(`${activeTab === 'rent' ? '/rent' : '/buy'}${trimmedQuery ? `?q=${encodeURIComponent(trimmedQuery)}` : ''}`);
  };

  return (
    <section className="relative min-h-[720px] h-[calc(100svh-80px)] max-h-[920px] flex items-end overflow-hidden bg-deep-navy">
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=88"
        alt="Contemporary residence framed by mature landscaping"
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#182019]/90 via-[#182019]/55 to-[#182019]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#182019]/75 via-transparent to-[#182019]/10" />
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-14 md:pb-20 pt-28">
        <div className="max-w-4xl">
          <p className="vaniland-eyebrow text-[#D1B989] mb-7">Vaniland Property Consultants · Kampala, Uganda</p>
          <h1 className="text-white text-[clamp(3.4rem,8vw,7.8rem)] leading-[.91] font-medium max-w-4xl">
            Find a place<br />
            <span className="font-serif-luxury italic text-[#D4BD94] font-normal">to belong.</span>
          </h1>
          <p className="mt-8 max-w-xl text-white/78 text-base md:text-lg leading-8">
            Thoughtful property guidance for the places you live, work and invest. Explore homes, land and commercial spaces across Kampala and beyond.
          </p>
          <div className="mt-10 max-w-[760px] bg-[#F7F6F1] shadow-[0_24px_80px_rgba(0,0,0,.22)]">
            <div className="flex border-b border-[#202820]/10">
              {(['buy', 'rent', 'sell'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-7 py-4 text-[10px] font-bold uppercase tracking-[.2em] transition-colors ${activeTab === tab ? 'bg-[#202820] text-[#D4BD94]' : 'text-[#6E716A] hover:text-[#202820]'}`}>
                  {tab === 'sell' ? 'List a property' : tab === 'buy' ? 'Buy' : 'Rent'}
                </button>
              ))}
            </div>
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row">
              <label className="flex-1 flex items-center gap-3 px-6 py-4 min-w-0">
                <Search size={18} className="text-[#A68A5B] shrink-0" />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Neighbourhood, property type or location" className="w-full bg-transparent outline-none text-[#202820] placeholder:text-[#99998F] text-sm" />
              </label>
              <button type="submit" className="bg-[#A68A5B] hover:bg-[#202820] text-white px-9 py-5 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] transition-colors">
                {activeTab === 'sell' ? 'Get in touch' : 'Explore properties'} <ArrowUpRight size={16} />
              </button>
            </form>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-white/70">
            <span className="vaniland-eyebrow text-[#D4BD94]">Explore</span>
            <button onClick={() => navigate('/buy')} className="text-xs hover:text-white transition-colors">Homes for sale</button>
            <button onClick={() => navigate('/rent')} className="text-xs hover:text-white transition-colors">Homes for rent</button>
            <button onClick={() => navigate('/showroom')} className="text-xs hover:text-white transition-colors">Featured properties</button>
          </div>
        </div>
      </div>
      <div className="hidden xl:block absolute right-14 bottom-16 z-10 text-right text-white/65">
        <p className="vaniland-eyebrow text-[#D4BD94]">A considered approach</p>
        <p className="font-serif-luxury text-2xl mt-2">Property. People. Possibility.</p>
      </div>
    </section>
  );
}
