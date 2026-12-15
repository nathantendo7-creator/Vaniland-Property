import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';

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
    <section className="relative min-h-[540px] h-[68svh] max-h-[760px] flex items-end overflow-hidden bg-deep-navy">
      <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=88" alt="Contemporary residence framed by mature landscaping" className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#182019]/75 via-[#182019]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#182019]/65 via-transparent to-[#182019]/5" />
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-10 md:pb-14 pt-28">
        <div className="max-w-4xl">
          <p className="vaniland-eyebrow text-[#D1B989] mb-5">Vaniland Property Consultants · Kampala</p>
          <h1 className="text-white text-[clamp(3rem,7vw,6.6rem)] leading-[.94] font-semibold max-w-4xl">Find your next place.</h1>
          <div className="mt-8 max-w-[720px] bg-[#F7F6F1] shadow-[0_20px_60px_rgba(0,0,0,.2)]">
            <div className="flex border-b border-[#202820]/10">
              {(['buy', 'rent', 'sell'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3.5 text-[10px] font-bold uppercase tracking-[.18em] transition-colors ${activeTab === tab ? 'bg-[#202820] text-[#D4BD94]' : 'text-[#6E716A] hover:text-[#202820]'}`}>
                  {tab === 'sell' ? 'List a property' : tab}
                </button>
              ))}
            </div>
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row">
              <label className="flex-1 flex items-center gap-3 px-5 py-3.5 min-w-0">
                <Search size={18} className="text-[#A68A5B] shrink-0" />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Location or property type" className="w-full bg-transparent outline-none text-[#202820] placeholder:text-[#99998F] text-sm" />
              </label>
              <button type="submit" className="bg-[#A68A5B] hover:bg-[#202820] text-white px-8 py-4 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[.18em] transition-colors">
                {activeTab === 'sell' ? 'Get in touch' : 'Search properties'} <ArrowUpRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
