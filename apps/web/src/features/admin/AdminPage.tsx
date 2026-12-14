import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

export default function AdminPage() {
  return (
    <section className="space-y-5">
      <RetroCard
        variant="primary"
        badge={
          <>
            <span className="font-pixel cq-pixel-box-sm bg-[var(--cq-primary)] px-2 py-0.5 text-[9px] text-[var(--cq-primary-fg)]">
              /admin • MODERATOR ONLY
            </span>
            <span className="font-pixel cq-badge-xp px-2 py-0.5 text-[9px]">QUEUE: 2 PENDING</span>
          </>
        }
      >
        <h2 className="font-pixel text-base leading-relaxed text-[var(--cq-text)] sm:text-xl">
          Moderator Console
        </h2>
        <p className="mt-2 text-sm text-[var(--cq-text-muted)]">
          Review community location submissions, verify campus updates, and manage quests.
        </p>
      </RetroCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <RetroCard as="article" title="PENDING SPOTS">
          <p className="text-xs text-[var(--cq-text-muted)]">
            Moderation queue module mounts here for verifying new student pins.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <RetroButton variant="success" size="sm">
              Approve
            </RetroButton>
            <RetroButton variant="error" size="sm">
              Reject
            </RetroButton>
          </div>
        </RetroCard>

        <RetroCard as="article" title="QUEST MANAGER">
          <p className="text-xs text-[var(--cq-text-muted)]">
            Create and schedule weekly campus challenges and XP multipliers.
          </p>
          <div className="mt-3">
            <RetroButton variant="primary" size="sm">
              New Quest
            </RetroButton>
          </div>
        </RetroCard>
      </div>
    </section>
  );
}
