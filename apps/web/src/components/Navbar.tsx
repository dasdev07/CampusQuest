export type TabId = 'explore' | 'map' | 'eats' | 'profile' | 'admin';
export type UserRole = 'student' | 'moderator';
export type ThemeMode = 'day' | 'night';

export interface NavItem {
  id: TabId;
  label: string;
  path: `/${TabId}`;
  moderatorOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'explore', label: 'Explore', path: '/explore' },
  { id: 'map', label: 'Map', path: '/map' },
  { id: 'eats', label: 'Eats', path: '/eats' },
  { id: 'profile', label: 'Profile', path: '/profile' },
  { id: 'admin', label: 'Admin', path: '/admin', moderatorOnly: true },
];

interface NavbarProps {
  appName: string;
  activeTab: TabId;
  role: UserRole;
  theme?: ThemeMode;
  onNavigate: (path: `/${TabId}`) => void;
  onRoleChange: (role: UserRole) => void;
  onThemeToggle?: () => void;
}

function TabIcon({ id }: { id: TabId }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (id) {
    case 'explore':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
    case 'map':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M12 21s-6-5.6-6-10a6 6 0 1 1 12 0c0 4.4-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    case 'eats':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M4 3v7a4 4 0 0 0 4 4v7" />
          <path d="M8 3v7" />
          <path d="M16 3v18" />
          <path d="M20 3v6a4 4 0 0 1-4 4" />
        </svg>
      );
    case 'profile':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'admin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M12 3 5 6v6c0 5 3.2 8.4 7 9 3.8-.6 7-4 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.5-3.8" />
        </svg>
      );
  }
}

export default function Navbar({
  appName,
  activeTab,
  role,
  theme = 'day',
  onNavigate,
  onRoleChange,
  onThemeToggle,
}: NavbarProps) {
  const visibleItems = NAV_ITEMS.filter((item) => !item.moderatorOnly || role === 'moderator');

  return (
    <>
      <header className="sticky top-0 z-30 border-b-[3px] border-[var(--cq-border)] bg-[var(--cq-surface)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-1.5 px-2.5 py-2.5 sm:gap-3 sm:px-6">
          <a
            href="/explore"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/explore');
            }}
            className="flex min-w-0 items-center gap-2 text-[var(--cq-text)] no-underline hover:no-underline"
          >
            <span className="cq-pixel-box-sm font-pixel flex h-7 w-7 shrink-0 items-center justify-center bg-[var(--cq-gold-xp)] text-[9px] text-[#1b1926] sm:h-8 sm:w-8 sm:text-[10px]">
              CQ
            </span>
            <h1 className="font-pixel truncate text-[9px] leading-snug sm:text-xs">{appName}</h1>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 md:flex">
            {visibleItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`font-pixel inline-flex items-center gap-1.5 border-2 px-2.5 py-1.5 text-[10px] no-underline transition-colors hover:no-underline ${
                    isActive
                      ? 'cq-pixel-box-sm border-[var(--cq-border)] bg-[var(--cq-primary)] text-[var(--cq-primary-fg)]'
                      : 'border-transparent text-[var(--cq-text-muted)] hover:border-[var(--cq-border-subtle)] hover:bg-[var(--cq-surface-alt)] hover:text-[var(--cq-text)]'
                  }`}
                >
                  <TabIcon id={item.id} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            {onThemeToggle ? (
              <button
                type="button"
                onClick={onThemeToggle}
                aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} theme`}
                title={`Current theme: ${theme === 'day' ? 'Day' : 'Night'}`}
                className="cq-pixel-box-sm font-pixel inline-flex shrink-0 items-center gap-1 whitespace-nowrap bg-[var(--cq-surface-alt)] px-1.5 py-1 text-[8px] text-[var(--cq-text)] transition-colors hover:bg-[var(--cq-gold-bg)] hover:text-[var(--cq-gold-fg)] sm:px-2 sm:text-[9px]"
              >
                <span aria-hidden="true">{theme === 'day' ? '☀' : '☾'}</span>
                <span>{theme === 'day' ? 'Day' : 'Night'}</span>
              </button>
            ) : null}

            <div
              className="cq-pixel-box-sm flex shrink-0 items-center bg-[var(--cq-surface-alt)] p-0.5"
              role="group"
              aria-label="Active role preview"
            >
              <button
                type="button"
                onClick={() => onRoleChange('student')}
                className={`font-pixel px-1.5 py-1 text-[8px] transition-colors sm:px-2 sm:text-[9px] ${
                  role === 'student'
                    ? 'bg-[var(--cq-surface)] text-[var(--cq-text)]'
                    : 'text-[var(--cq-text-muted)] hover:text-[var(--cq-text)]'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => onRoleChange('moderator')}
                className={`font-pixel px-1.5 py-1 text-[8px] transition-colors sm:px-2 sm:text-[9px] ${
                  role === 'moderator'
                    ? 'bg-[var(--cq-primary)] text-[var(--cq-primary-fg)]'
                    : 'text-[var(--cq-text-muted)] hover:text-[var(--cq-text)]'
                }`}
              >
                Mod
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t-[3px] border-[var(--cq-border)] bg-[var(--cq-surface)] md:hidden"
      >
        <div
          className={`mx-auto grid max-w-md ${
            visibleItems.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          }`}
        >
          {visibleItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                className={`font-pixel flex min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-[8px] no-underline transition-colors hover:no-underline ${
                  isActive
                    ? 'bg-[var(--cq-primary-soft)] text-[var(--cq-primary)]'
                    : 'text-[var(--cq-text-muted)] hover:text-[var(--cq-text)]'
                }`}
              >
                <TabIcon id={item.id} />
                <span className="max-w-full truncate">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
