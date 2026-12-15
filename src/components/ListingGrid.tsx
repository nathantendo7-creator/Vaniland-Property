import ListingCard from './ListingCard';

interface ListingGridProps {
  listings: any[];
  title?: string;
  subtitle?: string;
}

export default function ListingGrid({ listings, title = "Available properties", subtitle = "" }: ListingGridProps) {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#F4F2EC] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="mb-8 md:mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="vaniland-eyebrow text-gold mb-2">Explore Vaniland</p>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-[-.04em] text-deep-navy">{title}</h2>
            {subtitle && <p className="mt-2 text-sm text-deep-navy/60">{subtitle}</p>}
          </div>
          <a href="/listings" className="hidden sm:inline-flex text-[10px] font-bold uppercase tracking-[.16em] border-b border-gold pb-2 text-deep-navy whitespace-nowrap">View all</a>
        </div>

        {listings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-start">
            {listings.map((listing, index) => (
              <div key={listing.code} className={index % 3 === 0 ? 'md:col-span-7' : index % 3 === 1 ? 'md:col-span-5 md:mt-14' : 'md:col-span-6'}>
                <ListingCard listing={listing} />
              </div>
            ))}
          </div>
        ) : (
          <div className="border-t border-deep-navy/15 py-10 text-sm text-deep-navy/60">New properties are being added. Contact Vaniland for current availability.</div>
        )}
      </div>
    </section>
  );
}
