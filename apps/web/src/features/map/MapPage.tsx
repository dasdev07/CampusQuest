import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function MapPage() {
  return (
    <section className="space-y-5">
      <RetroCard
        variant="success"
        badge={
          <>
            <span className="font-pixel cq-badge-open px-2 py-0.5 text-[9px]">/map • ONLINE</span>
            <span className="font-pixel cq-badge-xp px-2 py-0.5 text-[9px]">+30 XP PER PIN</span>
          </>
        }
      >
        <h2 className="font-pixel text-base leading-relaxed text-[var(--cq-text)] sm:text-xl">
          Interactive Campus Map
        </h2>
        <p className="mt-2 text-sm text-[var(--cq-text-muted)]">
          Pin-drop navigation for IIIT Allahabad hostels, gates, ATMs, and Jhalwa spots.
        </p>
      </RetroCard>

      <RetroCard title="MAP VIEWPORT" className="bg-[var(--cq-surface-alt)]" elevated={false}>
        <div className="flex min-h-48 flex-col items-center justify-center border-2 border-dashed border-[var(--cq-border-subtle)] bg-[var(--cq-surface)] p-5 text-center">
          <p className="font-pixel text-xs text-[var(--cq-text)]">Map Canvas Ready</p>
          <p className="mt-2 max-w-md text-xs text-[var(--cq-text-muted)]">
            Week 2 Leaflet pins, walking routes, and live IST open/closed filters will mount here.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <RetroButton variant="success" size="sm">
              Open Now
            </RetroButton>
            <RetroButton variant="default" size="sm">
              Under Rs. 150
            </RetroButton>
          </div>
        </div>
      </RetroCard>
    </section>
  );
}
