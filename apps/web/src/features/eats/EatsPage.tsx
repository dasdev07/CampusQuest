import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function EatsPage() {
  const spots = [
    {
      name: 'Night Canteen',
      status: 'OPEN • UNTIL 3:30 AM',
      isOpen: true,
      xp: '+20 XP',
      desc: 'Hot Maggi, double-egg roll, and kulhad chai right inside campus.',
    },
    {
      name: 'Jhalwa Food Lane',
      status: 'CLOSED • OPENS 8:00 AM',
      isOpen: false,
      xp: '+25 XP',
      desc: 'Budget paratha plates, samosas, and cold coffee 5 mins from Main Gate.',
    },
  ];

  return (
    <section className="space-y-5">
      <RetroCard
        variant="warning"
        badge={
          <>
            <span className="font-pixel cq-badge-xp px-2 py-0.5 text-[9px]">/eats • Rs. 150</span>
            <span className="font-pixel cq-badge-open px-2 py-0.5 text-[9px]">IST LIVE STATUS</span>
          </>
        }
      >
        <h2 className="font-pixel text-base leading-relaxed text-[var(--cq-text)] sm:text-xl">
          Campus &amp; Jhalwa Eats
        </h2>
        <p className="mt-2 text-sm text-[var(--cq-text-muted)]">
          Canteens, late-night maggi points, and budget-friendly spots rated by students.
        </p>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {spots.map((spot) => (
          <RetroCard
            key={spot.name}
            as="article"
            variant={spot.isOpen ? 'success' : 'error'}
            badge={
              <>
                <span
                  className={`font-pixel px-2 py-0.5 text-[8px] ${
                    spot.isOpen ? 'cq-badge-open' : 'cq-badge-closed'
                  }`}
                >
                  {spot.status}
                </span>
                <span className="font-pixel cq-badge-xp px-2 py-0.5 text-[8px]">{spot.xp}</span>
              </>
            }
          >
            <h3 className="font-pixel text-xs leading-snug text-[var(--cq-text)]">{spot.name}</h3>
            <p className="mt-2 text-xs text-[var(--cq-text-muted)]">{spot.desc}</p>
            <div className="mt-3">
              <RetroButton variant={spot.isOpen ? 'success' : 'default'} size="sm">
                View Menu &amp; Pin
              </RetroButton>
            </div>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
