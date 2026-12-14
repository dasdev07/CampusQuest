import type { TabId } from '../../components/Navbar';
import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

interface ExplorePageProps {
  onNavigate?: (path: `/${TabId}`) => void;
}

export default function ExplorePage({ onNavigate }: ExplorePageProps) {
  return (
    <section className="space-y-5">
      <RetroCard
        variant="primary"
        badge={
          <>
            <span className="font-pixel cq-pixel-box-sm bg-[var(--cq-primary-soft)] px-2 py-0.5 text-[9px] text-[var(--cq-primary)]">
              /explore
            </span>
            <span className="font-pixel cq-badge-xp px-2 py-0.5 text-[9px]">+150 XP SEASON 1</span>
            <span className="font-pixel cq-badge-open px-2 py-0.5 text-[9px]">CAMPUS LIVE</span>
          </>
        }
      >
        <h2 className="font-pixel text-base leading-relaxed text-[var(--cq-text)] sm:text-xl">
          Explore Jhalwa &amp; IIITA
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--cq-text-muted)]">
          Discover campus quests, hidden study corners, and verified local guides across IIIT
          Allahabad and Jhalwa.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <RetroButton variant="primary" size="sm" onClick={() => onNavigate?.('/map')}>
            Open Campus Map
          </RetroButton>
          <RetroButton variant="warning" size="sm" onClick={() => onNavigate?.('/eats')}>
            Browse 3 AM Eats
          </RetroButton>
        </div>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: 'Campus Landmarks',
            xp: '+25 XP',
            desc: 'CC3, Library, SAC, and academic blocks mapped in 8-bit.',
          },
          {
            title: 'Active Quests',
            xp: '+50 XP',
            desc: 'Weekly scavenger challenges for freshers & seniors.',
          },
          {
            title: 'Student Tips',
            xp: '+15 XP',
            desc: 'Shortcut routes, Wi-Fi zones, and hostel essentials.',
          },
        ].map((card) => (
          <RetroCard
            key={card.title}
            as="article"
            badge={<span className="font-pixel cq-badge-xp px-2 py-0.5 text-[9px]">{card.xp}</span>}
          >
            <h3 className="font-pixel text-xs leading-snug text-[var(--cq-text)]">{card.title}</h3>
            <p className="mt-2 text-xs text-[var(--cq-text-muted)]">{card.desc}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
