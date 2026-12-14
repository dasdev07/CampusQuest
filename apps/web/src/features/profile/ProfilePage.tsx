import type { ThemeMode, UserRole } from '../../components/Navbar';
import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

interface ProfilePageProps {
  role: UserRole;
  theme?: ThemeMode;
  onThemeToggle?: () => void;
}

export default function ProfilePage({ role, theme = 'day', onThemeToggle }: ProfilePageProps) {
  return (
    <section className="space-y-5">
      <RetroCard
        variant="gold"
        badge={
          <>
            <span className="font-pixel cq-pixel-box-sm bg-[var(--cq-primary-soft)] px-2 py-0.5 text-[9px] text-[var(--cq-primary)]">
              /profile
            </span>
            <span className="font-pixel cq-badge-xp px-2 py-0.5 text-[9px]">LVL 1 • 120 XP</span>
          </>
        }
      >
        <h2 className="font-pixel text-base leading-relaxed text-[var(--cq-text)] sm:text-xl">
          Explorer Profile
        </h2>
        <p className="mt-2 text-sm text-[var(--cq-text-muted)]">
          Track earned XP, discovered campus pins, and saved food spots.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="cq-pixel-box-sm inline-flex items-center gap-2 bg-[var(--cq-surface-alt)] px-3 py-1.5 text-xs">
            <span className="text-[var(--cq-text-muted)]">Active Role:</span>
            <span className="font-pixel text-[10px] uppercase text-[var(--cq-primary)]">
              {role}
            </span>
          </div>

          {onThemeToggle ? (
            <RetroButton variant="default" size="sm" onClick={onThemeToggle}>
              Switch to {theme === 'day' ? 'Night' : 'Day'} Palette
            </RetroButton>
          ) : null}
        </div>
      </RetroCard>
    </section>
  );
}
